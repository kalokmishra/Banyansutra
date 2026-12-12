import { z } from 'zod';
import { getKvStore, type KeyValueStore } from '../_lib/kv.js';
import {
  appendAuditLog,
  consumeTotpCode,
  requireAdminSession,
  requireWriteCsrfHeader,
} from '../_lib/auth.js';
import { publishCurrentDraft } from '../_lib/contentStore.js';
import { readJsonBody, sendJson, type ApiRequest, type ApiResponse } from '../_lib/http.js';

const publishBodySchema = z.object({
  totp: z.string().trim().regex(/^\d{6}$/, 'Enter a current 6-digit authenticator code.'),
});

export async function handlePublish(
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
  const parsed = publishBodySchema.safeParse(rawBody ?? {});
  if (!parsed.success) {
    sendJson(res, 400, { error: 'Enter a current 6-digit authenticator code to publish.' });
    return;
  }

  const totpSecret = opts?.totpSecret ?? process.env.ADMIN_TOTP_SECRET ?? '';
  const totpOk = await consumeTotpCode(kv, parsed.data.totp, totpSecret);
  if (!totpOk) {
    sendJson(res, 403, { error: 'Authenticator code was not accepted.' });
    return;
  }

  const deployHookUrl = opts?.deployHookUrl ?? process.env.VERCEL_DEPLOY_HOOK_URL;
  const result = await publishCurrentDraft(kv, deployHookUrl);
  if (!result.ok) {
    sendJson(res, 400, {
      error: 'Draft is not ready to publish.',
      details: result.errors ?? [],
    });
    return;
  }

  await appendAuditLog(kv, {
    action: 'publish',
    factor: 'session+totp',
    ip: auth.ip,
    detail: result.version?.versionId,
  });

  sendJson(res, 200, {
    ok: true,
    version: result.version,
    deployTriggered: result.deployTriggered,
  });
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  try {
    await handlePublish(req, res, getKvStore());
  } catch {
    sendJson(res, 500, { error: 'Publish failed.' });
  }
}
