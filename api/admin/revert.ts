import { z } from 'zod';
import { getKvStore, type KeyValueStore } from '../_lib/kv.js';
import {
  appendAuditLog,
  consumeTotpCode,
  requireAdminSession,
  requireWriteCsrfHeader,
} from '../_lib/auth.js';
import { revertToPublishedVersion } from '../_lib/contentStore.js';
import { readJsonBody, sendJson, type ApiRequest, type ApiResponse } from '../_lib/http.js';

const revertBodySchema = z.object({
  versionId: z.string().trim().min(1).max(80),
  totp: z.string().trim().regex(/^\d{6}$/, 'Enter a current 6-digit authenticator code.'),
});

export async function handleRevert(
  req: ApiRequest,
  res: ApiResponse,
  kv: KeyValueStore,
  opts?: { sessionSecret?: string; totpSecret?: string; deployHookUrl?: string }
): Promise<void> {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }
  if (!requireWriteCsrfHeader(req, res)) return;
  const auth = await requireAdminSession(req, res, kv, opts?.sessionSecret);
  if (!auth) return;

  const rawBody = await readJsonBody(req);
  const parsed = revertBodySchema.safeParse(rawBody ?? {});
  if (!parsed.success) {
    sendJson(res, 400, { error: 'Version ID and a current 6-digit authenticator code are required.' });
    return;
  }

  const totpSecret = opts?.totpSecret ?? process.env.ADMIN_TOTP_SECRET ?? '';
  const totpOk = await consumeTotpCode(kv, parsed.data.totp, totpSecret);
  if (!totpOk) {
    sendJson(res, 403, { error: 'Authenticator code was not accepted.' });
    return;
  }

  const deployHookUrl = opts?.deployHookUrl ?? process.env.VERCEL_DEPLOY_HOOK_URL;
  const result = await revertToPublishedVersion(kv, parsed.data.versionId, deployHookUrl);
  if (!result.ok) {
    sendJson(res, 404, { error: result.error ?? 'Could not revert version.' });
    return;
  }

  await appendAuditLog(kv, {
    action: 'revert',
    factor: 'session+totp',
    ip: auth.ip,
    detail: `reverted to ${parsed.data.versionId}`,
  });

  sendJson(res, 200, {
    ok: true,
    version: result.version,
    deployTriggered: result.deployTriggered,
  });
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  try {
    await handleRevert(req, res, getKvStore());
  } catch {
    sendJson(res, 500, { error: 'Revert failed.' });
  }
}
