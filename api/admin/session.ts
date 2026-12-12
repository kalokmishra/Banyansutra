import { getKvStore, isKvConfigured, type KeyValueStore } from '../_lib/kv.js';
import { requireAdminSession } from '../_lib/auth.js';
import { sendJson, type ApiRequest, type ApiResponse } from '../_lib/http.js';

export async function handleSession(
  req: ApiRequest,
  res: ApiResponse,
  kv: KeyValueStore,
  sessionSecret?: string
): Promise<void> {
  if (req.method !== 'GET') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }
  const auth = await requireAdminSession(req, res, kv, sessionSecret);
  if (!auth) return;

  sendJson(res, 200, { authenticated: true });
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  try {
    if (!isKvConfigured()) {
      sendJson(res, 401, { authenticated: false });
      return;
    }
    await handleSession(req, res, getKvStore());
  } catch {
    sendJson(res, 401, { authenticated: false });
  }
}
