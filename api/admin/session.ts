import { getKvStore, type KeyValueStore } from '../_lib/kv.js';
import { getRecoveryCodesRemaining, requireAdminSession } from '../_lib/auth.js';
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

  const recoveryCodesRemaining = await getRecoveryCodesRemaining(kv);
  sendJson(res, 200, {
    authenticated: true,
    recoveryCodesRemaining,
  });
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  try {
    await handleSession(req, res, getKvStore());
  } catch {
    sendJson(res, 500, { error: 'Unable to check session.' });
  }
}
