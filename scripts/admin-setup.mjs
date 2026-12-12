#!/usr/bin/env node
/**
 * BanyanSutra Admin Setup Script (run locally by the owner).
 * Generates scrypt passphrase hash, TOTP secret + QR code, 10 single-use recovery codes,
 * and a 64-byte session signing secret. Writes NOTHING to disk.
 */
import crypto from 'node:crypto';
import readline from 'node:readline';
import { promisify } from 'node:util';
import * as OTPAuth from 'otpauth';
import qrcode from 'qrcode-terminal';

const scryptAsync = promisify(crypto.scrypt);

const SCRYPT_N = 131072; // 2^17
const SCRYPT_R = 8;
const SCRYPT_P = 1;
const SCRYPT_KEYLEN = 64;
const SCRYPT_MAXMEM = 256 * 1024 * 1024;

const COMMON_PASSPHRASES = new Set([
  'correct horse battery staple',
  'my secret admin passphrase',
  'this is my secret password',
  'let me in right now please',
  'password one two three four',
  'banyansutra bengaluru admin login',
  'banyansutra admin secret passphrase',
  'the quick brown fox jumps',
  'one two three four five six',
  'admin password for my website',
]);

async function hashScrypt(secret) {
  const salt = crypto.randomBytes(16);
  const derived = await scryptAsync(secret, salt, SCRYPT_KEYLEN, {
    N: SCRYPT_N,
    r: SCRYPT_R,
    p: SCRYPT_P,
    maxmem: SCRYPT_MAXMEM,
  });
  return `scrypt$${SCRYPT_N}$${SCRYPT_R}$${SCRYPT_P}$${salt.toString('base64')}$${derived.toString('base64')}`;
}

function promptVisible(question) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

function promptHidden(question) {
  return new Promise((resolve) => {
    const stdin = process.stdin;
    const stdout = process.stdout;

    if (!stdin.isTTY) {
      promptVisible(question).then(resolve);
      return;
    }

    stdout.write(question);
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding('utf8');

    let value = '';
    const onData = (ch) => {
      if (ch === '\r' || ch === '\n' || ch === '\u0004') {
        stdin.setRawMode(false);
        stdin.pause();
        stdin.removeListener('data', onData);
        stdout.write('\n');
        resolve(value);
      } else if (ch === '\u0003') {
        stdin.setRawMode(false);
        stdout.write('\nCancelled.\n');
        process.exit(1);
      } else if (ch === '\u007f' || ch === '\b') {
        value = value.slice(0, -1);
      } else {
        value += ch;
      }
    };
    stdin.on('data', onData);
  });
}

function validatePassphraseStrength(passphrase) {
  if (passphrase.length < 20) {
    return 'Passphrase must be at least 20 characters long.';
  }
  const words = passphrase.trim().split(/\s+/).filter(Boolean);
  if (words.length < 4) {
    return 'Passphrase must contain at least four words.';
  }
  const normalized = words.join(' ').toLowerCase();
  if (COMMON_PASSPHRASES.has(normalized)) {
    return 'That passphrase is too common. Choose four or more unrelated words.';
  }
  return null;
}

function generateRecoveryCode() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = crypto.randomBytes(16);
  let raw = '';
  for (let i = 0; i < 16; i += 1) {
    raw += alphabet[bytes[i] % alphabet.length];
  }
  return `${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8, 12)}-${raw.slice(12, 16)}`;
}

async function main() {
  console.log('\n=== BanyanSutra Admin Two-Factor Setup ===');
  console.log('Nothing is written to disk. Store generated secrets only in your password manager and Vercel Sensitive env vars.\n');

  // 1. Prompt passphrase twice (hidden)
  let passphrase = '';
  while (true) {
    const first = await promptHidden('Enter admin passphrase (min 20 chars, 4+ words): ');
    const err = validatePassphraseStrength(first);
    if (err) {
      console.log(`  Rejected: ${err}\n`);
      continue;
    }
    const second = await promptHidden('Confirm admin passphrase: ');
    if (first !== second) {
      console.log('  Rejected: Passphrases did not match. Try again.\n');
      continue;
    }
    passphrase = first;
    break;
  }

  console.log('\nHashing passphrase with scrypt (N=2^17)...');
  const passphraseHash = await hashScrypt(passphrase);
  console.log(`\nADMIN_PASSPHRASE_HASH=${passphraseHash}\n`);

  // 2. Generate TOTP secret (20 random bytes -> base32)
  const secretBytes = crypto.randomBytes(20);
  const secret = new OTPAuth.Secret({ buffer: secretBytes.buffer.slice(secretBytes.byteOffset, secretBytes.byteOffset + secretBytes.byteLength) });
  const totp = new OTPAuth.TOTP({
    issuer: 'BanyanSutra',
    label: 'Admin',
    algorithm: 'SHA1',
    digits: 6,
    period: 30,
    secret,
  });

  const totpUri = totp.toString();
  console.log(`ADMIN_TOTP_SECRET=${secret.base32}`);
  console.log(`OTPAUTH_URI=${totpUri}\n`);
  console.log('Scan this QR code in your authenticator app:\n');
  qrcode.generate(totpUri, { small: true });

  // 3. Require valid current 6-digit code before continuing
  while (true) {
    const code = await promptVisible('\nEnter the current 6-digit code from your authenticator app to confirm enrolment: ');
    const delta = totp.validate({ token: code, window: 1 });
    if (delta !== null) {
      console.log('  Authenticator confirmed.\n');
      break;
    }
    console.log('  Code did not validate. Wait for a fresh code and try again.');
  }

  // 4. Generate 10 recovery codes & scrypt hashes
  const recoveryCodes = Array.from({ length: 10 }, () => generateRecoveryCode());
  console.log('Store these in your password manager now. They will not be shown again.\n');
  for (const code of recoveryCodes) {
    console.log(`  ${code}`);
  }

  console.log('\nComputing scrypt hashes for recovery codes (store under KV key "banyansutra:recovery_hashes")...');
  const recoveryHashes = [];
  for (const code of recoveryCodes) {
    recoveryHashes.push(await hashScrypt(code));
  }
  console.log('\nKV KEY: banyansutra:recovery_hashes');
  console.log(JSON.stringify(recoveryHashes));

  // 5. Generate 64-byte session secret
  const sessionSecret = crypto.randomBytes(64).toString('base64');
  console.log(`\nADMIN_SESSION_SECRET=${sessionSecret}\n`);

  // 6. Print Vercel variable summary
  console.log('=== Create these Sensitive Environment Variables in Vercel ===');
  console.log('1. ADMIN_PASSPHRASE_HASH   (printed above)');
  console.log('2. ADMIN_TOTP_SECRET       (printed above)');
  console.log('3. ADMIN_SESSION_SECRET    (printed above)');
  console.log('4. VERCEL_DEPLOY_HOOK_URL  (Vercel Project -> Settings -> Git -> Deploy Hooks)');
  console.log('5. KV_REST_API_URL & KV_REST_API_TOKEN (or UPSTASH_REDIS_REST_URL & UPSTASH_REDIS_REST_TOKEN)');
  console.log('6. BLOB_READ_WRITE_TOKEN   (Vercel Storage -> Blob)');
  console.log('\nAlso load the JSON array printed above into your KV store under key: banyansutra:recovery_hashes');
  console.log('No files were written to disk.\n');
}

main().catch((err) => {
  console.error('Setup failed:', err.message);
  process.exit(1);
});
