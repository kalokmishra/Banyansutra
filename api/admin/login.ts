import { z } from 'zod';
import { getKvStore, KvConfigError, type KeyValueStore } from '../_lib/kv.js';
import { verifyPassphrase, verifyPlainPasscode } from '../_lib/crypto.js';
import {
  appendAuditLog,
  createSession,
  isRateLimited,
  recordLoginFailure,
  resolveAdminSessionSecret,
} from '../_lib/auth.js';
import {
  getClientIp,
  readJsonBody,
  sendJson,
  type ApiRequest,
  type ApiResponse,
} from '../_lib/http.js';

const loginBodySchema = z.object({
  passcode: z.string().max(512).optional(),
  passphrase: z.string().max(512).optional(),
});

export interface LoginDeps {
  kv: KeyValueStore;
  passcode?: string;
  passphraseHash?: string;
  sessionSecret?: string;
  nowMs?: () => number;
}

const GENERIC_ERROR = 'Incorrect passcode.';

export async function handleLogin(
  req: ApiRequest,
  res: ApiResponse,
  deps: LoginDeps
): Promise<void> {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }

  const configuredPasscode = (deps.passcode ?? '').trim();
  const configuredHash = (deps.passphraseHash ?? '').trim();

  if (!configuredPasscode && !configuredHash) {
    sendJson(res, 503, {
      error: 'ADMIN_PASSCODE is not set in Vercel Environment Variables yet. Add it and redeploy.',
    });
    return;
  }

  const now = deps.nowMs ? deps.nowMs() : Date.now();
  const ip = getClientIp(req);

  // Rate limit checked BEFORE any credential check
  if (await isRateLimited(deps.kv, ip)) {
    await appendAuditLog(deps.kv, { action: 'login_blocked', factor: 'none', ip }, now);
    sendJson(res, 429, { error: 'Too many attempts. Please wait 15 minutes and try again.' });
    return;
  }

  const rawBody = await readJsonBody(req);
  const parsed = loginBodySchema.safeParse(rawBody ?? {});
  const candidate = parsed.success
    ? (parsed.data.passcode ?? parsed.data.passphrase ?? '').trim()
    : '';

  let passcodeOk = false;
  if (configuredPasscode) {
    passcodeOk = verifyPlainPasscode(candidate, configuredPasscode);
  } else if (configuredHash) {
    passcodeOk = await verifyPassphrase(candidate, configuredHash);
  }

  const sessionSecret = resolveAdminSessionSecret(deps.sessionSecret);

  if (!passcodeOk || !sessionSecret) {
    await recordLoginFailure(deps.kv, ip);
    await appendAuditLog(deps.kv, { action: 'login_failed', factor: 'none', ip }, now);
    sendJson(res, 401, { error: GENERIC_ERROR });
    return;
  }

  const { cookieHeader } = await createSession(deps.kv, ip, sessionSecret, now);

  await appendAuditLog(
    deps.kv,
    { action: 'login_success', factor: 'passcode', ip },
    now
  );

  sendJson(res, 200, { ok: true }, { 'Set-Cookie': cookieHeader });
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  try {
    const configuredPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    const configuredHash = (process.env.ADMIN_PASSPHRASE_HASH || '').trim();
    if (!configuredPasscode && !configuredHash) {
      sendJson(res, 503, {
        error: 'ADMIN_PASSCODE is not set in Vercel Environment Variables yet. Add it and redeploy.',
      });
      return;
    }

    const kv = getKvStore();
    await handleLogin(req, res, {
      kv,
      passcode: configuredPasscode,
      passphraseHash: configuredHash,
      sessionSecret: resolveAdminSessionSecret(),
    });
  } catch (err) {
    if (err instanceof KvConfigError) {
      sendJson(res, 503, { error: err.message });
      return;
    }
    console.error('[api/admin/login] Error:', err instanceof Error ? err.message : err);
    sendJson(res, 500, {
      error:
        'Could not reach Redis/KV storage. Verify KV_REST_API_URL & KV_REST_API_TOKEN (or UPSTASH_REDIS_REST_URL & UPSTASH_REDIS_REST_TOKEN) in Vercel and redeploy.',
    });
  }
}
