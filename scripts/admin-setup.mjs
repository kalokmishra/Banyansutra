#!/usr/bin/env node
/**
 * BanyanSutra Admin Setup Script (run locally once by the owner).
 * Generates ADMIN_PASSPHRASE_HASH, ADMIN_TOTP_SECRET, and ADMIN_SESSION_SECRET.
 * Pass --recovery if you also want 10 single-use backup codes for KV.
 * Writes NOTHING to disk.
 */
import crypto from 'node:crypto';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { promisify } from 'node:util';
import * as OTPAuth from 'otpauth';
import qrcode from 'qrcode-terminal';

const scryptAsync = promisify(crypto.scrypt);

const SCRYPT_N = 131072; // 2^17
const SCRYPT_R = 8;
const SCRYPT_P = 1;
const SCRYPT_KEYLEN = 64;
const SCRYPT_MAXMEM = 256 * 1024 * 1024;

const WORDS = [
  'amber', 'banyan', 'breeze', 'canyon', 'cedar', 'citrus', 'clover', 'coral',
  'cypress', 'dawn', 'ember', 'fern', 'forest', 'garden', 'ginger', 'harbor',
  'horizon', 'indigo', 'island', 'jasmine', 'juniper', 'lantern', 'laurel', 'lotus',
  'mango', 'meadow', 'monsoon', 'morning', 'orchard', 'pebble', 'pepper', 'river',
  'saffron', 'sandal', 'silver', 'spruce', 'summit', 'terrace', 'timber', 'veranda',
  'willow', 'zephyr', 'acorn', 'almond', 'bamboo', 'blossom', 'canopy', 'cardamom',
  'cascade', 'cloud', 'copper', 'creek', 'field', 'glade', 'granite', 'grove',
  'hearth', 'jasmine', 'maple', 'marigold', 'mist', 'olive', 'palm', 'pine',
];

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

function generatePassword() {
  const picked = [];
  for (let i = 0; i < 4; i += 1) {
    picked.push(WORDS[crypto.randomInt(0, WORDS.length)]);
  }
  const digits = crypto.randomInt(10, 99);
  return `${picked.join('-')}-${digits}`;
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

async function safeAsk(rl, prompt) {
  try {
    return (await rl.question(prompt)).trim();
  } catch {
    return '';
  }
}

async function main() {
  const withRecovery = process.argv.includes('--recovery');
  const rl = readline.createInterface({ input, output });

  try {
    console.log('\n=== BanyanSutra Admin Setup ===\n');

    // 1. Password (press Enter to auto-generate, or type any 10+ char password)
    let password = '';
    while (true) {
      const entered = await safeAsk(
        rl,
        'Admin password (min 10 chars, or press Enter to auto-generate one): '
      );

      if (!entered) {
        password = generatePassword();
        console.log(`\n  Generated password (save this now):  ${password}\n`);
        break;
      }
      if (entered.length < 10) {
        console.log('  Please use at least 10 characters (or press Enter to auto-generate one).\n');
        continue;
      }
      password = entered;
      break;
    }

    console.log('Hashing password...');
    const passphraseHash = await hashScrypt(password);

    // 2. Generate TOTP secret (20 random bytes -> base32)
    const secretBytes = crypto.randomBytes(20);
    const secret = new OTPAuth.Secret({
      buffer: secretBytes.buffer.slice(secretBytes.byteOffset, secretBytes.byteOffset + secretBytes.byteLength),
    });
    const totp = new OTPAuth.TOTP({
      issuer: 'BanyanSutra',
      label: 'Admin',
      algorithm: 'SHA1',
      digits: 6,
      period: 30,
      secret,
    });
    const totpUri = totp.toString();

    console.log('\nScan this QR code in Google Authenticator, Apple Passwords, 1Password, or Authy:\n');
    qrcode.generate(totpUri, { small: true });
    console.log(`Or enter this setup key manually in your app:  ${secret.base32}\n`);

    // 3. Optional quick check of the 6-digit code
    while (true) {
      const code = await safeAsk(
        rl,
        'Test a 6-digit code from your app now (or press Enter to skip): '
      );
      if (!code) break;
      if (totp.validate({ token: code, window: 1 }) !== null) {
        console.log('  Authenticator code verified!\n');
        break;
      }
      console.log('  Code did not match. Wait for the next code and try again, or press Enter to skip.');
    }

    // 4. Generate 64-byte session signing secret
    const sessionSecret = crypto.randomBytes(64).toString('base64');

    // 5. Print clean copy-paste summary for Vercel
    console.log('\n==============================================================');
    console.log('Copy these 3 Sensitive Environment Variables into Vercel');
    console.log('(Vercel -> Project -> Settings -> Environment Variables):');
    console.log('==============================================================\n');
    console.log(`ADMIN_PASSPHRASE_HASH=${passphraseHash}\n`);
    console.log(`ADMIN_TOTP_SECRET=${secret.base32}\n`);
    console.log(`ADMIN_SESSION_SECRET=${sessionSecret}\n`);

    if (withRecovery) {
      const recoveryCodes = Array.from({ length: 10 }, () => generateRecoveryCode());
      console.log('Optional single-use recovery codes (save in your password manager):');
      for (const code of recoveryCodes) {
        console.log(`  ${code}`);
      }
      console.log('\nComputing recovery hashes for KV key "banyansutra:recovery_hashes"...');
      const recoveryHashes = [];
      for (const code of recoveryCodes) {
        recoveryHashes.push(await hashScrypt(code));
      }
      console.log('\nKV KEY: banyansutra:recovery_hashes');
      console.log(JSON.stringify(recoveryHashes));
      console.log('');
    } else {
      console.log('Tip: Recovery codes are optional (run with --recovery if you want them).');
      console.log('If you ever lose your phone, you can re-run this script and update Vercel.');
    }

    console.log('\nDone. Nothing was written to disk.\n');
  } finally {
    rl.close();
  }
}

main().catch((err) => {
  console.error('Setup failed:', err.message);
  process.exit(1);
});
