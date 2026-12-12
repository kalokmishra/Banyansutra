#!/usr/bin/env node
/**
 * BanyanSutra Admin Credential Rotation Script (run locally by the owner).
 * Generates a new password hash and/or TOTP secret with simple readline prompts.
 * Writes NOTHING to disk; update Vercel Sensitive env vars manually and redeploy.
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
  return `${picked.join('-')}-${crypto.randomInt(10, 99)}`;
}

async function safeAsk(rl, prompt) {
  try {
    return (await rl.question(prompt)).trim();
  } catch {
    return '';
  }
}

async function main() {
  const rl = readline.createInterface({ input, output });

  try {
    console.log('\n=== BanyanSutra Admin Credential Rotation ===\n');

    const choice = await safeAsk(
      rl,
      'Rotate: (1) Password only, (2) Authenticator secret only, or (3) Both? [1/2/3]: '
    );

    if (choice !== '1' && choice !== '2' && choice !== '3') {
      console.log('Cancelled. Choose 1, 2, or 3.');
      process.exit(0);
    }

    if (choice === '1' || choice === '3') {
      let password = '';
      while (true) {
        const entered = await safeAsk(
          rl,
          '\nNew admin password (min 10 chars, or press Enter to auto-generate): '
        );
        if (!entered) {
          password = generatePassword();
          console.log(`\n  Generated password (save this now):  ${password}`);
          break;
        }
        if (entered.length < 10) {
          console.log('  Please use at least 10 characters (or press Enter to auto-generate).');
          continue;
        }
        password = entered;
        break;
      }
      const newHash = await hashScrypt(password);
      console.log(`\nADMIN_PASSPHRASE_HASH=${newHash}`);
    }

    if (choice === '2' || choice === '3') {
      const secretBytes = crypto.randomBytes(20);
      const nextSecret = new OTPAuth.Secret({
        buffer: secretBytes.buffer.slice(secretBytes.byteOffset, secretBytes.byteOffset + secretBytes.byteLength),
      });
      const nextTotp = new OTPAuth.TOTP({
        issuer: 'BanyanSutra',
        label: 'Admin',
        algorithm: 'SHA1',
        digits: 6,
        period: 30,
        secret: nextSecret,
      });

      console.log('\nScan this new QR code in your authenticator app:\n');
      qrcode.generate(nextTotp.toString(), { small: true });
      console.log(`Or enter this setup key manually:  ${nextSecret.base32}`);
      console.log(`\nADMIN_TOTP_SECRET=${nextSecret.base32}`);

      while (true) {
        const code = await safeAsk(
          rl,
          '\nTest a 6-digit code from the new entry (or press Enter to skip): '
        );
        if (!code) break;
        if (nextTotp.validate({ token: code, window: 1 }) !== null) {
          console.log('  New authenticator code verified!');
          break;
        }
        console.log('  Code did not match. Try again or press Enter to skip.');
      }
    }

    console.log('\nUpdate the changed Sensitive variable(s) in Vercel, redeploy, and click "Sign out all sessions" in /admin.\n');
  } finally {
    rl.close();
  }
}

main().catch((err) => {
  console.error('Rotation failed:', err.message);
  process.exit(1);
});
