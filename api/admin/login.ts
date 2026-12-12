import { z } from 'zod';
import { getKvStore, type KeyValueStore } from '../_lib/kv.js';
import { verifyPassphrase } from '../_lib/crypto.js';
import {
  appendAuditLog,
  consumeTotpCode,
  createSession,
  getRecoveryCodesRemaining,
  isRateLimited,
  recordLoginFailure,
  verifyAndConsumeRecoveryCode,
} from '../_lib/auth.js';
import {
  getClientIp,
  readJsonBody,
  sendJson,
  type ApiRequest,
  type ApiResponse,
} from '../_lib/http.js';

const loginBodySchema = z.object({
  passphrase: z.string().max(512).optional().default(''),
  totp: z.string().max(16).optional(),
  recoveryCode: z.string().max(64).optional(),
});

export interface LoginDeps {
  kv: KeyValueStore;
  passphraseHash: string;
  totpSecret: string;
  sessionSecret: string;
  nowMs?: () => number;
}

const GENERIC_ERROR = 'Sign-in failed.';

export async function handleLogin(
  req: ApiRequest,
  res: ApiResponse,
  deps: LoginDeps
): Promise<void> {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }

  const now = deps.nowMs ? deps.nowMs() : Date.now();
  const ip = getClientIp(req);

  // Rate limit checked BEFORE any credential check
  if (await isRateLimited(deps.kv, ip)) {
    await appendAuditLog(deps.kv, { action: 'login_blocked', factor: 'none', ip }, now);
    sendJson(res, 429, { error: GENERIC_ERROR });
    return;
  }

  const rawBody = await readJsonBody(req);
  const parsed = loginBodySchema.safeParse(rawBody ?? {});
  const passphrase = parsed.success ? parsed.data.passphrase : '';
  const totp = parsed.success ? parsed.data.totp?.trim() : undefined;
  const recoveryCode = parsed.success ? parsed.data.recoveryCode?.trim() : undefined;

  // Always execute scrypt so timing does not reveal which check failed
  const passphraseOk = await verifyPassphrase(passphrase, deps.passphraseHash);

  let secondFactorOk = false;
  let factorUsed: 'passphrase+totp' | 'passphrase+recovery' = 'passphrase+totp';

  if (passphraseOk && deps.sessionSecret) {
    if (totp) {
      secondFactorOk = await consumeTotpCode(deps.kv, totp, deps.totpSecret, now);
      factorUsed = 'passphrase+totp';
    } else if (recoveryCode) {
      const result = await verifyAndConsumeRecoveryCode(deps.kv, recoveryCode);
      secondFactorOk = result.ok;
      factorUsed = 'passphrase+recovery';
    }
  }

  if (!passphraseOk || !secondFactorOk) {
    await recordLoginFailure(deps.kv, ip);
    await appendAuditLog(deps.kv, { action: 'login_failed', factor: 'none', ip }, now);
    sendJson(res, 401, { error: GENERIC_ERROR });
    return;
  }

  const { cookieHeader } = await createSession(deps.kv, ip, deps.sessionSecret, now);
  const recoveryCodesRemaining = await getRecoveryCodesRemaining(deps.kv);

  await appendAuditLog(
    deps.kv,
    { action: 'login_success', factor: factorUsed, ip },
    now
  );

  sendJson(
    res,
    200,
    { ok: true, recoveryCodesRemaining },
    { 'Set-Cookie': cookieHeader }
  );
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  try {
    const kv = getKvStore();
    await handleLogin(req, res, {
      kv,
      passphraseHash: process.env.ADMIN_PASSPHRASE_HASH || '',
      totpSecret: process.env.ADMIN_TOTP_SECRET || '',
      sessionSecret: process.env.ADMIN_SESSION_SECRET || '',
    });
  } catch {
    sendJson(res, 500, { error: GENERIC_ERROR });
  }
}
