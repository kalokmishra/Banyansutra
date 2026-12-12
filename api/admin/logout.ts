import { getKvStore, type KeyValueStore } from '../_lib/kv.js';
import { buildClearCookieHeader } from '../_lib/crypto.js';
import {
  appendAuditLog,
  destroySession,
  requireAdminSession,
  requireWriteCsrfHeader,
} from '../_lib/auth.js';
import { sendJson, type ApiRequest, type ApiResponse } from '../_lib/http.js';

export async function handleLogout(
  req: ApiRequest,
  res: ApiResponse,
  kv: KeyValueStore,
  sessionSecret?: string
): Promise<void> {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }
  if (!requireWriteCsrfHeader(req, res)) return;
  const auth = await requireAdminSession(req, res, kv, sessionSecret);
  if (!auth) return;

  await destroySession(kv, auth.session.id);
  await appendAuditLog(kv, {
    action: 'logout',
    factor: 'session',
    ip: auth.ip,
  });

  sendJson(res, 200, { ok: true }, { 'Set-Cookie': buildClearCookieHeader() });
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  try {
    await handleLogout(req, res, getKvStore());
  } catch {
    sendJson(res, 500, { error: 'Logout failed.' });
  }
}
