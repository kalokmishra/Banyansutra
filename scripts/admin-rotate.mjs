#!/usr/bin/env node
/**
 * BanyanSutra Admin Credential Rotation Script (run locally by the owner).
 * Verifies a current TOTP code before generating a new passphrase hash and/or TOTP secret.
 * Writes NOTHING to disk; owner updates Vercel Sensitive env vars manually and redeploys.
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

async function main() {
  console.log('\n=== BanyanSutra Admin Credential Rotation ===\n');

  const currentSecretRaw = await promptHidden('Enter current ADMIN_TOTP_SECRET (base32): ');
  const currentCode = await promptVisible('Enter a current 6-digit code from your authenticator app: ');

  let currentTotp;
  try {
    currentTotp = new OTPAuth.TOTP({
      issuer: 'BanyanSutra',
      label: 'Admin',
      algorithm: 'SHA1',
      digits: 6,
      period: 30,
      secret: OTPAuth.Secret.fromBase32(currentSecretRaw.trim().toUpperCase()),
    });
  } catch {
    console.error('Invalid base32 TOTP secret. Rotation cancelled.');
    process.exit(1);
  }

  if (currentTotp.validate({ token: currentCode, window: 1 }) === null) {
    console.error('Current TOTP code did not validate. Rotation cancelled.');
    process.exit(1);
  }

  console.log('\nCurrent TOTP verified.');
  const choice = await promptVisible(
    'Rotate: (1) Passphrase only, (2) TOTP secret only, or (3) Both? [1/2/3]: '
  );

  if (choice === '1' || choice === '3') {
    while (true) {
      const first = await promptHidden('\nEnter NEW passphrase (min 20 chars, 4+ words): ');
      const words = first.trim().split(/\s+/).filter(Boolean);
      if (first.length < 20 || words.length < 4 || COMMON_PASSPHRASES.has(words.join(' ').toLowerCase())) {
        console.log('  Rejected: Use at least 20 characters and 4+ uncommon words.');
        continue;
      }
      const second = await promptHidden('Confirm NEW passphrase: ');
      if (first !== second) {
        console.log('  Rejected: Passphrases did not match.');
        continue;
      }
      const newHash = await hashScrypt(first);
      console.log(`\nNEW ADMIN_PASSPHRASE_HASH=${newHash}`);
      break;
    }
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
    console.log(`\nNEW ADMIN_TOTP_SECRET=${nextSecret.base32}`);
    console.log(`OTPAUTH_URI=${nextTotp.toString()}\n`);
    qrcode.generate(nextTotp.toString(), { small: true });

    while (true) {
      const verifyNext = await promptVisible('\nEnter a 6-digit code from the NEW authenticator entry to confirm: ');
      if (nextTotp.validate({ token: verifyNext, window: 1 }) !== null) {
        console.log('  New authenticator confirmed.');
        break;
      }
      console.log('  Code did not validate. Try again.');
    }
  }

  console.log('\nUpdate the new Sensitive variable(s) manually in Vercel Project Settings, then redeploy.');
  console.log('Consider also clicking "Sign out all sessions" in /admin after redeployment.\n');
}

main().catch((err) => {
  console.error('Rotation failed:', err.message);
  process.exit(1);
});
