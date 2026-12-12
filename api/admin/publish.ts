import { getKvStore, type KeyValueStore } from '../_lib/kv.js';
import {
  appendAuditLog,
  requireAdminSession,
  requireWriteCsrfHeader,
} from '../_lib/auth.js';
import { publishCurrentDraft } from '../_lib/contentStore.js';
import { sendJson, type ApiRequest, type ApiResponse } from '../_lib/http.js';

export async function handlePublish(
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
    factor: 'session',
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
