import { z } from 'zod';
import { getKvStore, type KeyValueStore } from '../_lib/kv.js';
import {
  appendAuditLog,
  requireAdminSession,
  requireWriteCsrfHeader,
} from '../_lib/auth.js';
import { revertToPublishedVersion } from '../_lib/contentStore.js';
import { readJsonBody, sendJson, type ApiRequest, type ApiResponse } from '../_lib/http.js';

const revertBodySchema = z.object({
  versionId: z.string().trim().min(1).max(80),
});

export async function handleRevert(
  req: ApiRequest,
  res: ApiResponse,
  kv: KeyValueStore,
  opts?: { sessionSecret?: string; deployHookUrl?: string }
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
    sendJson(res, 400, { error: 'Version ID is required.' });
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
    factor: 'session',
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
