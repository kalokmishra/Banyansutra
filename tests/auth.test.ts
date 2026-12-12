import crypto from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { MemoryKvStore } from '../api/_lib/kv';
import {
  deriveSessionSecret,
  hashPassphrase,
  signSessionToken,
  verifyPassphrase,
  verifyPlainPasscode,
} from '../api/_lib/crypto';
import {
  createSession,
  isRateLimited,
  recordLoginFailure,
  validateSessionFromToken,
} from '../api/_lib/auth';
import { handleLogin } from '../api/admin/login';
import { handleContent } from '../api/admin/content';
import { handleSession } from '../api/admin/session';
import type { ApiRequest, ApiResponse } from '../api/_lib/http';

// Lower scrypt N strictly for fast unit test execution
const TEST_SCRYPT = { N: 16384, r: 8, p: 1 };

function makeMockReqRes(opts: {
  method: string;
  body?: unknown;
  headers?: Record<string, string>;
  ip?: string;
}) {
  const headers: Record<string, string> = {};
  for (const [k, v] of Object.entries(opts.headers ?? {})) {
    headers[k.toLowerCase()] = v;
  }
  if (opts.ip) {
    headers['x-forwarded-for'] = opts.ip;
  }

  const req = {
    method: opts.method,
    headers,
    body: opts.body,
    socket: { remoteAddress: opts.ip || '127.0.0.1' },
  } as unknown as ApiRequest;

  const responseHeaders: Record<string, string | string[]> = {};
  let rawBody = '';
  const res = {
    statusCode: 200,
    setHeader(name: string, value: string | string[]) {
      responseHeaders[name.toLowerCase()] = value;
    },
    end(chunk?: string) {
      if (chunk) rawBody += chunk;
    },
  } as unknown as ApiResponse;

  return {
    req,
    res,
    getStatus: () => res.statusCode,
    getHeaders: () => responseHeaders,
    getJson: () => (rawBody ? JSON.parse(rawBody) : null),
  };
}

describe('Passcode verification and scrypt fallback', () => {
  it('verifies exact ADMIN_PASSCODE with timing-safe comparison and rejects wrong or empty inputs', () => {
    expect(verifyPlainPasscode('banyan-desk-2026', 'banyan-desk-2026')).toBe(true);
    expect(verifyPlainPasscode('banyan-desk-2025', 'banyan-desk-2026')).toBe(false);
    expect(verifyPlainPasscode('', 'banyan-desk-2026')).toBe(false);
    expect(verifyPlainPasscode('anything', '')).toBe(false);
  });

  it('still verifies scrypt hashes when ADMIN_PASSPHRASE_HASH fallback is used', async () => {
    const secret = 'cedar lantern river monsoon bengaluru';
    const hash = await hashPassphrase(secret, TEST_SCRYPT);

    expect(hash.startsWith('scrypt$16384$8$1$')).toBe(true);
    expect(await verifyPassphrase(secret, hash)).toBe(true);
    expect(await verifyPassphrase('wrong value', hash)).toBe(false);
    expect(await verifyPassphrase('', hash)).toBe(false);
  });
});

describe('Rate limiting', () => {
  it('blocks the 6th failed attempt from one IP and triggers global lock at 50', async () => {
    const kv = new MemoryKvStore();
    const ip = '203.0.113.10';

    for (let i = 1; i <= 5; i += 1) {
      expect(await isRateLimited(kv, ip)).toBe(false);
      await recordLoginFailure(kv, ip);
    }
    expect(await isRateLimited(kv, ip)).toBe(true);

    const kvGlobal = new MemoryKvStore();
    for (let i = 1; i <= 50; i += 1) {
      await recordLoginFailure(kvGlobal, `198.51.100.${i}`);
    }
    expect(await isRateLimited(kvGlobal, '198.51.100.250')).toBe(true);
  });
});

describe('Session tokens (expiry, idle timeout, tampering)', () => {
  it('validates active session and rejects expired, idle-timed-out, and tampered tokens', async () => {
    let clock = 1_750_000_000_000;
    const kv = new MemoryKvStore(() => clock);
    const sessionSecret = deriveSessionSecret('my-admin-passcode-2026');

    const { session } = await createSession(kv, '203.0.113.5', sessionSecret, clock);
    const validToken = signSessionToken(session.id, sessionSecret);

    // Valid at +10 min
    clock += 10 * 60 * 1000;
    expect(await validateSessionFromToken(kv, validToken, sessionSecret, clock)).not.toBeNull();

    // Tampered signature rejected
    expect(
      await validateSessionFromToken(kv, `${session.id}.tamperedSignature`, sessionSecret, clock)
    ).toBeNull();

    // Idle timeout after 61 minutes of inactivity
    clock += 61 * 60 * 1000;
    expect(await validateSessionFromToken(kv, validToken, sessionSecret, clock)).toBeNull();

    // Absolute 8-hour expiry even with frequent activity
    const startClock = 1_800_000_000_000;
    clock = startClock;
    const { session: s2 } = await createSession(kv, '203.0.113.5', sessionSecret, clock);
    const token2 = signSessionToken(s2.id, sessionSecret);
    for (let h = 1; h <= 7; h += 1) {
      clock = startClock + h * 55 * 60 * 1000;
      expect(await validateSessionFromToken(kv, token2, sessionSecret, clock)).not.toBeNull();
    }
    clock = startClock + 8 * 60 * 60 * 1000 + 1000;
    expect(await validateSessionFromToken(kv, token2, sessionSecret, clock)).toBeNull();
  });
});

describe('Admin API security headers, cookie flags, and passcode login', () => {
  it('returns 401 for unauthenticated calls, rejects wrong passcode, and sets secure cookie flags on passcode login', async () => {
    const kv = new MemoryKvStore();
    const passcode = 'banyan-secret-passcode-99';
    const sessionSecret = deriveSessionSecret(passcode);

    // Unauthenticated requests return 401
    const unauthSession = makeMockReqRes({ method: 'GET' });
    await handleSession(unauthSession.req, unauthSession.res, kv, sessionSecret);
    expect(unauthSession.getStatus()).toBe(401);

    const unauthContent = makeMockReqRes({ method: 'GET' });
    await handleContent(unauthContent.req, unauthContent.res, kv, { sessionSecret });
    expect(unauthContent.getStatus()).toBe(401);

    // Wrong passcode returns 401
    const badLogin = makeMockReqRes({
      method: 'POST',
      ip: '203.0.113.99',
      body: { passcode: 'wrong-code' },
    });
    await handleLogin(badLogin.req, badLogin.res, { kv, passcode, sessionSecret });
    expect(badLogin.getStatus()).toBe(401);

    // Correct passcode emits HttpOnly, Secure, SameSite=Strict, Path=/api/admin
    const nowMs = 1_750_000_000_000;
    const goodLogin = makeMockReqRes({
      method: 'POST',
      ip: '203.0.113.99',
      body: { passcode },
    });
    await handleLogin(goodLogin.req, goodLogin.res, {
      kv,
      passcode,
      sessionSecret,
      nowMs: () => nowMs,
    });

    expect(goodLogin.getStatus()).toBe(200);
    const setCookie = String(goodLogin.getHeaders()['set-cookie'] ?? '');
    expect(setCookie).toContain('HttpOnly');
    expect(setCookie).toContain('Secure');
    expect(setCookie).toContain('SameSite=Strict');
    expect(setCookie).toContain('Path=/api/admin');
  });
});
