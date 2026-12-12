import crypto from 'node:crypto';
import type { KeyValueStore } from './kv.js';
import {
  SESSION_COOKIE_NAME,
  buildSessionCookieHeader,
  deriveSessionSecret,
  signSessionToken,
  verifyPassphrase,
  verifySessionToken,
  verifyTotp,
} from './crypto.js';
import {
  getClientIp,
  getHeader,
  parseCookies,
  sendJson,
  type ApiRequest,
  type ApiResponse,
} from './http.js';

export const IP_MAX_FAILURES = 5;
export const IP_WINDOW_SECONDS = 15 * 60;
export const IP_LOCK_SECONDS = 15 * 60;

export const GLOBAL_MAX_FAILURES = 50;
export const GLOBAL_WINDOW_SECONDS = 60 * 60;
export const GLOBAL_LOCK_SECONDS = 15 * 60;

export const SESSION_ABSOLUTE_SECONDS = 8 * 60 * 60; // 8 hours
export const SESSION_IDLE_SECONDS = 60 * 60; // 60 minutes

export const AUDIT_RETENTION_DAYS = 90;

export const KEYS = {
  ipFail: (ip: string) => `banyansutra:rl:ip:fail:${ip}`,
  ipLock: (ip: string) => `banyansutra:rl:ip:lock:${ip}`,
  globalFail: 'banyansutra:rl:global:fail',
  globalLock: 'banyansutra:rl:global:lock',
  totpLastCounter: 'banyansutra:totp:last_counter',
  recoveryHashes: 'banyansutra:recovery_hashes',
  recoveryUsed: 'banyansutra:recovery_used',
  session: (id: string) => `banyansutra:session:${id}`,
  sessionIndex: 'banyansutra:sessions',
  auditLog: 'banyansutra:audit_log',
};

export interface SessionRecord {
  id: string;
  createdAt: number;
  lastActivityAt: number;
  expiresAt: number;
  ip: string;
}

export interface AuditLogEntry {
  timestamp: string;
  action: string;
  factor: 'passcode' | 'passphrase+totp' | 'passphrase+recovery' | 'session' | 'session+totp' | 'none';
  ip: string;
  detail?: string;
}

export function resolveAdminSessionSecret(explicitSecret?: string): string {
  if (explicitSecret && explicitSecret.trim()) return explicitSecret.trim();
  if (process.env.ADMIN_SESSION_SECRET?.trim()) return process.env.ADMIN_SESSION_SECRET.trim();
  const fallbackSource =
    process.env.ADMIN_PASSCODE?.trim() || process.env.ADMIN_PASSPHRASE_HASH?.trim() || '';
  return deriveSessionSecret(fallbackSource);
}

export async function isRateLimited(kv: KeyValueStore, ip: string): Promise<boolean> {
  const [globalLocked, ipLocked] = await Promise.all([
    kv.get<string>(KEYS.globalLock),
    kv.get<string>(KEYS.ipLock(ip)),
  ]);
  return Boolean(globalLocked || ipLocked);
}

export async function recordLoginFailure(kv: KeyValueStore, ip: string): Promise<void> {
  const [ipCount, globalCount] = await Promise.all([
    kv.incr(KEYS.ipFail(ip), IP_WINDOW_SECONDS),
    kv.incr(KEYS.globalFail, GLOBAL_WINDOW_SECONDS),
  ]);

  const ops: Promise<void>[] = [];
  if (ipCount >= IP_MAX_FAILURES) {
    ops.push(kv.set(KEYS.ipLock(ip), '1', IP_LOCK_SECONDS));
  }
  if (globalCount >= GLOBAL_MAX_FAILURES) {
    ops.push(kv.set(KEYS.globalLock, '1', GLOBAL_LOCK_SECONDS));
  }
  if (ops.length > 0) {
    await Promise.all(ops);
  }
}

export async function consumeTotpCode(
  kv: KeyValueStore,
  totpCode: string,
  secretBase32: string,
  nowMs: number = Date.now()
): Promise<boolean> {
  const matchedCounter = verifyTotp(totpCode, secretBase32, nowMs, 1);
  if (matchedCounter === null) return false;
  return kv.compareAndSetMax(KEYS.totpLastCounter, matchedCounter);
}

export async function getRecoveryCodesRemaining(kv: KeyValueStore): Promise<number> {
  const [hashesRaw, used] = await Promise.all([
    kv.get<string[] | string>(KEYS.recoveryHashes),
    kv.smembers(KEYS.recoveryUsed),
  ]);
  const hashes: string[] = Array.isArray(hashesRaw)
    ? hashesRaw
    : typeof hashesRaw === 'string'
      ? (JSON.parse(hashesRaw) as string[])
      : [];
  const usedSet = new Set(used);
  return hashes.filter((h) => !usedSet.has(h)).length;
}

export function normalizeRecoveryCode(code: string): string {
  return code.trim().toUpperCase();
}

export async function verifyAndConsumeRecoveryCode(
  kv: KeyValueStore,
  rawCode: string
): Promise<{ ok: boolean; remaining: number }> {
  const normalized = normalizeRecoveryCode(rawCode);
  const [hashesRaw, used] = await Promise.all([
    kv.get<string[] | string>(KEYS.recoveryHashes),
    kv.smembers(KEYS.recoveryUsed),
  ]);

  const hashes: string[] = Array.isArray(hashesRaw)
    ? hashesRaw
    : typeof hashesRaw === 'string'
      ? (JSON.parse(hashesRaw) as string[])
      : [];

  const usedSet = new Set(used);
  let matchedHash: string | null = null;

  for (const hash of hashes) {
    if (usedSet.has(hash)) continue;
    const isMatch = await verifyPassphrase(normalized, hash);
    if (isMatch && !matchedHash) {
      matchedHash = hash;
    }
  }

  if (!matchedHash) {
    return { ok: false, remaining: hashes.filter((h) => !usedSet.has(h)).length };
  }

  // Atomically mark used; sadd returns 1 only for the first caller
  const added = await kv.sadd(KEYS.recoveryUsed, matchedHash);
  if (added !== 1) {
    return { ok: false, remaining: hashes.filter((h) => !usedSet.has(h)).length };
  }

  usedSet.add(matchedHash);
  return { ok: true, remaining: hashes.filter((h) => !usedSet.has(h)).length };
}

export async function createSession(
  kv: KeyValueStore,
  ip: string,
  sessionSecret: string,
  nowMs: number = Date.now()
): Promise<{ session: SessionRecord; cookieHeader: string }> {
  const id = crypto.randomBytes(32).toString('base64url');
  const session: SessionRecord = {
    id,
    createdAt: nowMs,
    lastActivityAt: nowMs,
    expiresAt: nowMs + SESSION_ABSOLUTE_SECONDS * 1000,
    ip,
  };

  await Promise.all([
    kv.set(KEYS.session(id), session, SESSION_ABSOLUTE_SECONDS),
    kv.sadd(KEYS.sessionIndex, id),
  ]);

  const signed = signSessionToken(id, sessionSecret);
  const cookieHeader = buildSessionCookieHeader(signed, SESSION_ABSOLUTE_SECONDS);
  return { session, cookieHeader };
}

export async function validateSessionFromToken(
  kv: KeyValueStore,
  token: string | undefined | null,
  sessionSecret: string,
  nowMs: number = Date.now()
): Promise<SessionRecord | null> {
  const sessionId = verifySessionToken(token, sessionSecret);
  if (!sessionId) return null;

  const session = await kv.get<SessionRecord>(KEYS.session(sessionId));
  if (!session || session.id !== sessionId) return null;

  // Enforce 8-hour absolute expiry and 60-minute idle timeout
  if (nowMs >= session.expiresAt) {
    await destroySession(kv, sessionId);
    return null;
  }
  if (nowMs - session.lastActivityAt >= SESSION_IDLE_SECONDS * 1000) {
    await destroySession(kv, sessionId);
    return null;
  }

  const remainingSeconds = Math.max(1, Math.ceil((session.expiresAt - nowMs) / 1000));
  const updated: SessionRecord = { ...session, lastActivityAt: nowMs };
  await kv.set(KEYS.session(sessionId), updated, remainingSeconds);
  return updated;
}

export async function destroySession(kv: KeyValueStore, sessionId: string): Promise<void> {
  await Promise.all([
    kv.del(KEYS.session(sessionId)),
    kv.srem(KEYS.sessionIndex, sessionId),
  ]);
}

export async function destroyAllSessions(kv: KeyValueStore): Promise<void> {
  const ids = await kv.smembers(KEYS.sessionIndex);
  await Promise.all(ids.map((id) => kv.del(KEYS.session(id))));
  await kv.del(KEYS.sessionIndex);
}

export async function appendAuditLog(
  kv: KeyValueStore,
  entry: Omit<AuditLogEntry, 'timestamp'>,
  nowMs: number = Date.now()
): Promise<void> {
  const cutoffMs = nowMs - AUDIT_RETENTION_DAYS * 24 * 60 * 60 * 1000;
  const existing = (await kv.get<AuditLogEntry[]>(KEYS.auditLog)) ?? [];
  const pruned = existing.filter((item) => {
    const ts = Date.parse(item.timestamp);
    return !Number.isNaN(ts) && ts >= cutoffMs;
  });

  const next: AuditLogEntry[] = [
    {
      timestamp: new Date(nowMs).toISOString(),
      ...entry,
    },
    ...pruned,
  ].slice(0, 500);

  await kv.set(KEYS.auditLog, next);
}

export async function getAuditLog(
  kv: KeyValueStore,
  limit = 100,
  nowMs: number = Date.now()
): Promise<AuditLogEntry[]> {
  const cutoffMs = nowMs - AUDIT_RETENTION_DAYS * 24 * 60 * 60 * 1000;
  const existing = (await kv.get<AuditLogEntry[]>(KEYS.auditLog)) ?? [];
  return existing
    .filter((item) => {
      const ts = Date.parse(item.timestamp);
      return !Number.isNaN(ts) && ts >= cutoffMs;
    })
    .slice(0, limit);
}

export function requireWriteCsrfHeader(req: ApiRequest, res: ApiResponse): boolean {
  const header = getHeader(req, 'x-requested-with');
  if (header !== 'admin') {
    sendJson(res, 403, { error: 'Missing required X-Requested-With header.' });
    return false;
  }
  return true;
}

export async function requireAdminSession(
  req: ApiRequest,
  res: ApiResponse,
  kv: KeyValueStore,
  sessionSecret?: string
): Promise<{ session: SessionRecord; ip: string } | null> {
  const ip = getClientIp(req);
  const resolvedSecret = resolveAdminSessionSecret(sessionSecret);
  if (!resolvedSecret) {
    sendJson(res, 401, { error: 'Unauthorized.' });
    return null;
  }

  const cookies = parseCookies(getHeader(req, 'cookie'));
  const token = cookies[SESSION_COOKIE_NAME];
  const session = await validateSessionFromToken(kv, token, resolvedSecret);

  if (!session) {
    sendJson(res, 401, { error: 'Unauthorized.' });
    return null;
  }
  return { session, ip };
}
