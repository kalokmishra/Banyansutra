# BanyanSutra — Patient Concierge Desk, Bengaluru

Single-page React + TypeScript + Vite web application with a two-factor admin dashboard (`/admin`) backed by Vercel Serverless Functions (`/api/admin/*`), Vercel KV (or Upstash Redis), and Vercel Blob.

---

## 1. Local Setup

```bash
npm install
npm run dev      # Start Vite dev server on port 3000
npm run lint     # TypeScript type-check (tsc --noEmit)
npm test         # Run Vitest unit & security test suite
npm run build    # Fetch published content -> build client & SSR -> prerender dist/index.html
```

To test `/api/admin/*` routes locally alongside Vite, run `vercel dev` with your local environment variables pulled via `vercel env pull` (never commit `.env` files).

---

## 2. Environment Variables & Where to Get Each Value

Create all of these in **Vercel Project Settings -> Environment Variables** and mark every one as **Sensitive**. Never prefix any of them with `VITE_`, and never commit real values to Git.

| Variable | Where to get it |
|---|---|
| `ADMIN_PASSPHRASE_HASH` | Output of `node scripts/admin-setup.mjs` (scrypt hash, `N=2^17`) |
| `ADMIN_TOTP_SECRET` | Output of `node scripts/admin-setup.mjs` (base32, 20 random bytes) |
| `ADMIN_SESSION_SECRET` | Output of `node scripts/admin-setup.mjs` (64 random bytes, base64) |
| `VERCEL_DEPLOY_HOOK_URL` | Vercel Project -> **Settings -> Git -> Deploy Hooks** (see Section 8) |
| `KV_REST_API_URL` & `KV_REST_API_TOKEN` | Vercel Storage -> **KV** (or set `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN` from Upstash Redis) |
| `BLOB_READ_WRITE_TOKEN` | Vercel Storage -> **Blob** |

Also load the recovery-code hash JSON array printed by `admin-setup.mjs` into your KV / Upstash Redis store under key:

```text
banyansutra:recovery_hashes
```

---

## 3. Running the Admin Setup Script

Run locally on your own machine (nothing is written to disk):

```bash
node scripts/admin-setup.mjs
```

1. Enter a passphrase of at least 20 characters and 4+ uncommon words twice (input is hidden).
2. Scan the terminal QR code with your authenticator app (1Password, Apple Passwords, Google Authenticator, or Authy).
3. Enter a live 6-digit code from the app to confirm enrolment before the script continues.
4. Save the 10 single-use recovery codes (`XXXX-XXXX-XXXX-XXXX`) in your password manager immediately—they are printed once.
5. Copy `ADMIN_PASSPHRASE_HASH`, `ADMIN_TOTP_SECRET`, and `ADMIN_SESSION_SECRET` into Vercel as Sensitive environment variables, and save the recovery-hash JSON array into KV (`banyansutra:recovery_hashes`).

---

## 4. Owner Pre-Launch Checklist

- [ ] Run `node scripts/admin-setup.mjs` and configure all Sensitive Vercel env vars + KV recovery hashes (see `docs/ADMIN_OPERATIONS_GUIDE.md`).
- [ ] Replace `https://[YOUR-DOMAIN]` in `index.html` (`canonical`, `og:url`, `og:image`, `twitter:image`).
- [ ] Replace `/public/og-image.png` (1200×630) and `/public/images/hero-placeholder.jpg` (or upload real hero & advisor photos via `/admin`).
- [ ] Review the clearly labeled ballpark cost estimates on `#cost`, and sign into `/admin` whenever ready to publish verified sources, dates, INR/USD exchange rate, and NABH/JCI partner hospital entries.
- [ ] Test WhatsApp links (`+91 78146 81855`) on iOS, Android, and desktop.
- [ ] Confirm inquiry record retention period (`[TO CONFIRM]`) in `docs/PRIVACY_AND_MEDICAL_DATA_POLICY.md` and `src/components/LegalDocumentModal.tsx`.
- [ ] Review funding disclosure and non-clinical terms with legal counsel.

Full launch verification steps live in `docs/LAUNCH_CHECKLIST.md`.

---

## 5. How to Publish and Revert

1. Visit `/admin` (never linked from the public homepage and marked `noindex`).
2. Sign in with your passphrase and current 6-digit authenticator code (or a single-use recovery code).
3. Edit any tab and click **Save draft**. Sensitive edits (changing WhatsApp number, advisor photo, or FAQ) require a fresh 6-digit authenticator code.
4. Open **Publish & history**, review the changed sections, enter a fresh 6-digit code, and confirm **Publish to live site**.
   - **Ballpark vs. sourced cost figures:** You can publish numeric ballpark ranges right away (they render on `#cost` clearly labeled as indicative ballpark estimates, with no placeholder strings shown). Whenever you add verified source names, non-future dates, and an INR/USD exchange rate (50–150), the homepage upgrades automatically to display full citations and FX details.
   - Publishing blocks invalid ranges (`low > high`), out-of-range FX rates when provided, future dates, missing verified dates on accreditation entries, and placeholder WhatsApp numbers.
   - Once accepted, Vercel triggers `VERCEL_DEPLOY_HOOK_URL`, runs `scripts/fetch-content.mjs`, and prerenders the updated static HTML in about a minute.
5. **To revert:** In **Publish & history**, pick any of the last 10 published versions, enter a fresh 6-digit code, and confirm **Revert**. This restores that version as published and triggers a fresh rebuild.

For a full tab-by-tab owner handbook, see `docs/ADMIN_OPERATIONS_GUIDE.md`.

---

## 6. How to Rotate the Passphrase and TOTP Secret

Run locally:

```bash
node scripts/admin-rotate.mjs
```

1. Enter your current `ADMIN_TOTP_SECRET` (hidden) and a live 6-digit code from your authenticator app.
2. Choose to rotate the passphrase, the TOTP secret (with new QR code + confirmation code), or both.
3. Update the printed Sensitive variable(s) manually in Vercel Project Settings, redeploy, and click **Sign out all sessions** in `/admin`.

---

## 7. Recovery Path (Lost Phone and Recovery Codes)

If you lose both your authenticator device and all 10 recovery codes:

1. Sign into your **Vercel account** (which must have two-factor authentication enabled on Vercel itself).
2. Run `node scripts/admin-setup.mjs` locally to generate a new TOTP secret, recovery-code hashes, and session secret (and optionally a new passphrase hash).
3. Replace `ADMIN_TOTP_SECRET` and `ADMIN_SESSION_SECRET` (and `ADMIN_PASSPHRASE_HASH` if rotated) in Vercel Project Settings, replace `banyansutra:recovery_hashes` and clear `banyansutra:recovery_used` and `banyansutra:totp:last_counter` in KV, then trigger a redeploy.

---

## 8. Deploy Hook Setup

1. In Vercel, open your BanyanSutra project -> **Settings -> Git -> Deploy Hooks**.
2. Create a hook named `admin-publish` targeting branch `main`.
3. Copy the generated `https://api.vercel.com/v1/integrations/deploy/...` URL and store it as the Sensitive environment variable `VERCEL_DEPLOY_HOOK_URL`.
4. Whenever you click **Publish** or **Revert** in `/admin`, the server validates the URL host (`api.vercel.com`) and triggers a clean rebuild with the newly published KV document.
