import crypto from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { MemoryKvStore } from '../api/_lib/kv';
import {
  base32Encode,
  generateTotpCode,
  hashPassphrase,
  signSessionToken,
  verifyPassphrase,
  verifyTotp,
} from '../api/_lib/crypto';
import {
  KEYS,
  consumeTotpCode,
  createSession,
  isRateLimited,
  recordLoginFailure,
  validateSessionFromToken,
  verifyAndConsumeRecoveryCode,
} from '../api/_lib/auth';
import { handleLogin } from '../api/admin/login';
import { handleContent } from '../api/admin/content';
import { handleSession } from '../api/admin/session';
import type { ApiRequest, ApiResponse } from '../api/_lib/http';

// Lower scrypt N strictly for fast unit test execution; production uses N=2^17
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

describe('scrypt passphrase hashing and verification', () => {
  it('verifies correct passphrase and rejects wrong, empty, and very long inputs', async () => {
    const secret = 'cedar lantern river monsoon bengaluru';
    const hash = await hashPassphrase(secret, TEST_SCRYPT);

    expect(hash.startsWith('scrypt$16384$8$1$')).toBe(true);
    expect(await verifyPassphrase(secret, hash)).toBe(true);
    expect(await verifyPassphrase('wrong passphrase value here', hash)).toBe(false);
    expect(await verifyPassphrase('', hash)).toBe(false);
    expect(await verifyPassphrase('x'.repeat(2048), hash)).toBe(false);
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
    // 6th attempt from same IP is blocked
    expect(await isRateLimited(kv, ip)).toBe(true);

    // Other IP is still allowed until global hits 50
    const kvGlobal = new MemoryKvStore();
    for (let i = 1; i <= 50; i += 1) {
      await recordLoginFailure(kvGlobal, `198.51.100.${i}`);
    }
    expect(await isRateLimited(kvGlobal, '198.51.100.250')).toBe(true);
  });
});

describe('TOTP verification and replay protection', () => {
  const secret = base32Encode(crypto.randomBytes(20));
  const nowMs = 1_750_000_000_000;
  const currentStep = Math.floor(nowMs / 1000 / 30);

  it('accepts current code, rejects code two steps away, and rejects replayed code', async () => {
    const currentCode = generateTotpCode(secret, currentStep);
    const twoStepsAway = generateTotpCode(secret, currentStep + 2);

    expect(verifyTotp(currentCode, secret, nowMs)).toBe(currentStep);
    expect(verifyTotp(twoStepsAway, secret, nowMs)).toBeNull();

    const kv = new MemoryKvStore();
    expect(await consumeTotpCode(kv, currentCode, secret, nowMs)).toBe(true);
    // Replay of the exact same code must be rejected
    expect(await consumeTotpCode(kv, currentCode, secret, nowMs)).toBe(false);
  });
});

describe('Single-use recovery codes', () => {
  it('accepts a recovery code once and rejects reuse', async () => {
    const kv = new MemoryKvStore();
    const code1 = 'ABCD-EFGH-JKLM-NPQR';
    const code2 = 'WXYZ-2345-6789-ABCD';
    const hashes = [
      await hashPassphrase(code1, TEST_SCRYPT),
      await hashPassphrase(code2, TEST_SCRYPT),
    ];
    await kv.set(KEYS.recoveryHashes, hashes);

    const first = await verifyAndConsumeRecoveryCode(kv, code1);
    expect(first).toEqual({ ok: true, remaining: 1 });

    const second = await verifyAndConsumeRecoveryCode(kv, code1);
    expect(second).toEqual({ ok: false, remaining: 1 });
  });
});

describe('Session tokens (expiry, idle timeout, tampering)', () => {
  it('validates active session and rejects expired, idle-timed-out, and tampered tokens', async () => {
    let clock = 1_750_000_000_000;
    const kv = new MemoryKvStore(() => clock);
    const sessionSecret = crypto.randomBytes(64).toString('base64');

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

describe('Admin API security headers, cookie flags, and auth guards', () => {
  it('returns 401 for unauthenticated /api/admin/* calls and sets secure cookie flags on login', async () => {
    const kv = new MemoryKvStore();
    const sessionSecret = crypto.randomBytes(64).toString('base64');
    const totpSecret = base32Encode(crypto.randomBytes(20));
    const passphrase = 'mango banyan veranda morning light';
    const passphraseHash = await hashPassphrase(passphrase, TEST_SCRYPT);

    // Unauthenticated requests return 401
    const unauthSession = makeMockReqRes({ method: 'GET' });
    await handleSession(unauthSession.req, unauthSession.res, kv, sessionSecret);
    expect(unauthSession.getStatus()).toBe(401);

    const unauthContent = makeMockReqRes({ method: 'GET' });
    await handleContent(unauthContent.req, unauthContent.res, kv, { sessionSecret, totpSecret });
    expect(unauthContent.getStatus()).toBe(401);

    // Successful login emits HttpOnly, Secure, SameSite=Strict, Path=/api/admin
    const nowMs = 1_750_000_000_000;
    const totpCode = generateTotpCode(totpSecret, Math.floor(nowMs / 1000 / 30));
    const loginCall = makeMockReqRes({
      method: 'POST',
      ip: '203.0.113.99',
      body: { passphrase, totp: totpCode },
    });
    await handleLogin(loginCall.req, loginCall.res, {
      kv,
      passphraseHash,
      totpSecret,
      sessionSecret,
      nowMs: () => nowMs,
    });

    expect(loginCall.getStatus()).toBe(200);
    const setCookie = String(loginCall.getHeaders()['set-cookie'] ?? '');
    expect(setCookie).toContain('HttpOnly');
    expect(setCookie).toContain('Secure');
    expect(setCookie).toContain('SameSite=Strict');
    expect(setCookie).toContain('Path=/api/admin');
  });
});
