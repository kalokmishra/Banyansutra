import crypto from 'node:crypto';
import { promisify } from 'node:util';

const scryptAsync = promisify(crypto.scrypt) as (
  password: crypto.BinaryLike,
  salt: crypto.BinaryLike,
  keylen: number,
  options: crypto.ScryptOptions
) => Promise<Buffer>;

export const DEFAULT_SCRYPT_N = 131072; // 2^17
export const DEFAULT_SCRYPT_R = 8;
export const DEFAULT_SCRYPT_P = 1;
export const DEFAULT_SCRYPT_KEYLEN = 64;
const SCRYPT_MAXMEM = 256 * 1024 * 1024; // 256 MB

export interface ScryptParams {
  N?: number;
  r?: number;
  p?: number;
  keylen?: number;
}

export async function hashPassphrase(
  passphrase: string,
  params: ScryptParams = {}
): Promise<string> {
  const N = params.N ?? DEFAULT_SCRYPT_N;
  const r = params.r ?? DEFAULT_SCRYPT_R;
  const p = params.p ?? DEFAULT_SCRYPT_P;
  const keylen = params.keylen ?? DEFAULT_SCRYPT_KEYLEN;
  const salt = crypto.randomBytes(16);
  const derived = await scryptAsync(passphrase, salt, keylen, {
    N,
    r,
    p,
    maxmem: SCRYPT_MAXMEM,
  });
  return `scrypt$${N}$${r}$${p}$${salt.toString('base64')}$${derived.toString('base64')}`;
}

const DUMMY_SALT = Buffer.from('0123456789abcdef0123456789abcdef', 'hex');
const DUMMY_HASH = Buffer.alloc(DEFAULT_SCRYPT_KEYLEN, 0);

/**
 * Verifies a passphrase against `scrypt$N$r$p$saltBase64$hashBase64`.
 * Always executes scrypt even for empty or malformed inputs so timing does not leak failure cause.
 */
export async function verifyPassphrase(
  passphrase: string,
  storedHash: string | undefined | null
): Promise<boolean> {
  const candidate = typeof passphrase === 'string' ? passphrase : '';
  const parts = typeof storedHash === 'string' ? storedHash.split('$') : [];

  let validFormat = parts.length === 6 && parts[0] === 'scrypt';
  let N = DEFAULT_SCRYPT_N;
  let r = DEFAULT_SCRYPT_R;
  let p = DEFAULT_SCRYPT_P;
  let salt: Buffer = DUMMY_SALT;
  let expected: Buffer = DUMMY_HASH;

  if (validFormat) {
    const parsedN = Number(parts[1]);
    const parsedR = Number(parts[2]);
    const parsedP = Number(parts[3]);
    const parsedSalt = Buffer.from(parts[4], 'base64');
    const parsedHash = Buffer.from(parts[5], 'base64');

    const isPowerOfTwo = parsedN >= 1024 && parsedN <= 1048576 && (parsedN & (parsedN - 1)) === 0;
    if (
      isPowerOfTwo &&
      Number.isInteger(parsedR) &&
      parsedR >= 1 &&
      parsedR <= 32 &&
      Number.isInteger(parsedP) &&
      parsedP >= 1 &&
      parsedP <= 16 &&
      parsedSalt.length >= 8 &&
      parsedHash.length >= 16
    ) {
      N = parsedN;
      r = parsedR;
      p = parsedP;
      salt = parsedSalt;
      expected = parsedHash;
    } else {
      validFormat = false;
    }
  }

  const derived = await scryptAsync(candidate, salt, expected.length, {
    N,
    r,
    p,
    maxmem: SCRYPT_MAXMEM,
  });

  if (derived.length !== expected.length) {
    return false;
  }

  const matched = crypto.timingSafeEqual(derived, expected);
  return validFormat && candidate.length > 0 && matched;
}

/**
 * Timing-safe comparison for a server-configured ADMIN_PASSCODE environment secret.
 * Hashes both sides with SHA-256 before timingSafeEqual so passcode length never leaks.
 */
export function verifyPlainPasscode(
  candidate: string | undefined | null,
  expected: string | undefined | null
): boolean {
  const rawCandidate = typeof candidate === 'string' ? candidate : '';
  const rawExpected = typeof expected === 'string' ? expected : '';
  const candidateDigest = crypto.createHash('sha256').update(rawCandidate, 'utf8').digest();
  const expectedDigest = crypto.createHash('sha256').update(rawExpected, 'utf8').digest();
  const matched = crypto.timingSafeEqual(candidateDigest, expectedDigest);
  return rawExpected.length > 0 && rawCandidate.length > 0 && matched;
}

/**
 * Derives a deterministic 256-bit HMAC session signing key from a server secret when
 * ADMIN_SESSION_SECRET is not set separately.
 */
export function deriveSessionSecret(sourceSecret: string | undefined | null): string {
  const clean = typeof sourceSecret === 'string' ? sourceSecret.trim() : '';
  if (!clean) return '';
  return crypto
    .createHmac('sha256', 'banyansutra-admin-session-key-v1')
    .update(clean, 'utf8')
    .digest('base64');
}

const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

export function base32Decode(input: string): Buffer {
  const cleaned = input.toUpperCase().replace(/[\s=-]+/g, '');
  let bits = 0;
  let value = 0;
  const bytes: number[] = [];

  for (const ch of cleaned) {
    const idx = BASE32_ALPHABET.indexOf(ch);
    if (idx === -1) {
      throw new Error('Invalid base32 character');
    }
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      bits -= 8;
      bytes.push((value >>> bits) & 0xff);
    }
  }
  return Buffer.from(bytes);
}

export function base32Encode(buffer: Buffer): string {
  let bits = 0;
  let value = 0;
  let output = '';
  for (const byte of buffer) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      bits -= 5;
      output += BASE32_ALPHABET[(value >>> bits) & 31];
    }
  }
  if (bits > 0) {
    output += BASE32_ALPHABET[(value << (5 - bits)) & 31];
  }
  return output;
}

export function generateTotpCode(secretBase32: string, counter: number): string {
  const key = base32Decode(secretBase32);
  const counterBuf = Buffer.alloc(8);
  const high = Math.floor(counter / 0x100000000);
  const low = counter >>> 0;
  counterBuf.writeUInt32BE(high, 0);
  counterBuf.writeUInt32BE(low, 4);

  const hmac = crypto.createHmac('sha1', key).update(counterBuf).digest();
  const offset = hmac[hmac.length - 1] & 0x0f;
  const binary =
    ((hmac[offset] & 0x7f) << 24) |
    ((hmac[offset + 1] & 0xff) << 16) |
    ((hmac[offset + 2] & 0xff) << 8) |
    (hmac[offset + 3] & 0xff);

  return String(binary % 1_000_000).padStart(6, '0');
}

/**
 * Verifies a 6-digit RFC 6238 TOTP code within ±windowSteps (default ±1 step of 30s).
 * Returns the matched integer counter step on success, or null on failure.
 */
export function verifyTotp(
  code: string,
  secretBase32: string,
  nowMs: number = Date.now(),
  windowSteps = 1
): number | null {
  if (typeof code !== 'string' || !/^\d{6}$/.test(code.trim())) {
    return null;
  }
  if (!secretBase32) return null;

  const trimmed = code.trim();
  const currentCounter = Math.floor(nowMs / 1000 / 30);
  let matchedCounter: number | null = null;

  for (let delta = -windowSteps; delta <= windowSteps; delta += 1) {
    const candidateCounter = currentCounter + delta;
    if (candidateCounter < 0) continue;
    const expected = generateTotpCode(secretBase32, candidateCounter);
    const a = Buffer.from(trimmed, 'utf8');
    const b = Buffer.from(expected, 'utf8');
    if (a.length === b.length && crypto.timingSafeEqual(a, b)) {
      matchedCounter = candidateCounter;
    }
  }
  return matchedCounter;
}

export const SESSION_COOKIE_NAME = 'banyansutra_admin';

export function signSessionToken(sessionId: string, secretBase64: string): string {
  const key = Buffer.from(secretBase64, 'base64');
  const sig = crypto.createHmac('sha256', key).update(sessionId).digest('base64url');
  return `${sessionId}.${sig}`;
}

export function verifySessionToken(
  token: string | undefined | null,
  secretBase64: string
): string | null {
  if (!token || !secretBase64) return null;
  const dot = token.indexOf('.');
  if (dot <= 0 || dot === token.length - 1) return null;

  const sessionId = token.slice(0, dot);
  const providedSig = token.slice(dot + 1);
  const expectedToken = signSessionToken(sessionId, secretBase64);
  const expectedSig = expectedToken.slice(expectedToken.indexOf('.') + 1);

  const a = Buffer.from(providedSig, 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }
  return sessionId;
}

export function buildSessionCookieHeader(
  signedToken: string,
  maxAgeSeconds = 8 * 60 * 60
): string {
  return `${SESSION_COOKIE_NAME}=${encodeURIComponent(signedToken)}; HttpOnly; Secure; SameSite=Strict; Path=/api/admin; Max-Age=${maxAgeSeconds}`;
}

export function buildClearCookieHeader(): string {
  return `${SESSION_COOKIE_NAME}=; HttpOnly; Secure; SameSite=Strict; Path=/api/admin; Max-Age=0`;
}

export interface InspectedImage {
  mime: 'image/jpeg' | 'image/png' | 'image/webp';
  ext: 'jpg' | 'png' | 'webp';
  width: number;
  height: number;
}

/**
 * Validates image magic bytes and parses pixel dimensions from binary headers
 * without external native dependencies.
 */
export function inspectImageBuffer(buf: Buffer): InspectedImage | null {
  if (buf.length < 16) return null;

  // PNG: 89 50 4E 47 0D 0A 1A 0A, IHDR at bytes 16..23
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    if (buf.length < 24) return null;
    const width = buf.readUInt32BE(16);
    const height = buf.readUInt32BE(20);
    if (width <= 0 || height <= 0) return null;
    return { mime: 'image/png', ext: 'png', width, height };
  }

  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    let offset = 2;
    while (offset + 8 < buf.length) {
      if (buf[offset] !== 0xff) {
        offset += 1;
        continue;
      }
      const marker = buf[offset + 1];
      if (marker === 0xd8 || marker === 0xd9) {
        offset += 2;
        continue;
      }
      const length = buf.readUInt16BE(offset + 2);
      if (length < 2) return null;
      const isSof =
        (marker >= 0xc0 && marker <= 0xc3) ||
        (marker >= 0xc5 && marker <= 0xc7) ||
        (marker >= 0xc9 && marker <= 0xcb) ||
        (marker >= 0xcd && marker <= 0xcf);
      if (isSof && offset + 9 < buf.length) {
        const height = buf.readUInt16BE(offset + 5);
        const width = buf.readUInt16BE(offset + 7);
        if (width <= 0 || height <= 0) return null;
        return { mime: 'image/jpeg', ext: 'jpg', width, height };
      }
      offset += 2 + length;
    }
    return null;
  }

  // WebP: RIFF .... WEBP
  if (
    buf.toString('ascii', 0, 4) === 'RIFF' &&
    buf.toString('ascii', 8, 12) === 'WEBP' &&
    buf.length >= 30
  ) {
    const chunkType = buf.toString('ascii', 12, 16);
    if (chunkType === 'VP8X') {
      const width = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
      const height = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
      return { mime: 'image/webp', ext: 'webp', width, height };
    }
    if (chunkType === 'VP8 ' && buf.length >= 30) {
      const width = buf.readUInt16LE(26) & 0x3fff;
      const height = buf.readUInt16LE(28) & 0x3fff;
      if (width > 0 && height > 0) {
        return { mime: 'image/webp', ext: 'webp', width, height };
      }
    }
    if (chunkType === 'VP8L' && buf.length >= 25) {
      const bits = buf.readUInt32LE(21);
      const width = (bits & 0x3fff) + 1;
      const height = ((bits >>> 14) & 0x3fff) + 1;
      return { mime: 'image/webp', ext: 'webp', width, height };
    }
  }

  return null;
}
