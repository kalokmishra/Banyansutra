# BanyanSutra — Admin Dashboard & Operations Guide

This handbook explains how to configure, operate, publish, roll back, and maintain the BanyanSutra two-factor admin dashboard at `/admin`.

---

## 1. Architecture Overview

- **Public Homepage (`/`):** Static, SSR-prerendered React SPA served on Vercel. Never displays `/admin` links and never receives admin credentials or secrets.
- **Admin Dashboard (`/admin`):** Client-side admin UI marked `noindex, nofollow` (via `vercel.json` headers and HTML meta). Protected by passphrase (`scrypt`, `N=2^17`) + 6-digit TOTP authenticator code (or single-use recovery code) + `HttpOnly; Secure; SameSite=Strict` HMAC-SHA256 session cookie.
- **Serverless API (`/api/admin/*`):** Vercel Functions handling login, logout, session revocation, draft save, publish, revert, photo upload/delete, and 90-day security audit log retrieval.
- **Storage:**
  - **Vercel KV / Upstash Redis:** Stores draft content, published content, last 10 published snapshots (for rollback), recovery code hashes, TOTP replay counter, rate-limit counters, session epoch, and 90-day security audit logs.
  - **Vercel Blob:** Stores uploaded hero and advisor photos.
- **Publishing Pipeline:** Clicking **Publish** writes the validated document to KV and calls `VERCEL_DEPLOY_HOOK_URL`. Vercel runs `npm run build`, which executes `scripts/fetch-content.mjs` (pulling published content into `src/generated/content.json`), builds the client + SSR bundle, and prerenders `dist/index.html`.

---

## 2. Required Secrets & Environment Variables

Set these in **Vercel Project -> Settings -> Environment Variables** and mark every single one as **Sensitive**. Never prefix any secret with `VITE_`, and never commit `.env` files to Git.

| Environment Variable | Source | Required? |
|---|---|---|
| `ADMIN_PASSPHRASE_HASH` | `node scripts/admin-setup.mjs` | Required |
| `ADMIN_TOTP_SECRET` | `node scripts/admin-setup.mjs` | Required |
| `ADMIN_SESSION_SECRET` | `node scripts/admin-setup.mjs` | Required |
| `VERCEL_DEPLOY_HOOK_URL` | Vercel -> Settings -> Git -> Deploy Hooks (`main`) | Required for auto-rebuild on publish |
| `KV_REST_API_URL` | Vercel Storage -> KV *(or use `UPSTASH_REDIS_REST_URL`)* | Required |
| `KV_REST_API_TOKEN` | Vercel Storage -> KV *(or use `UPSTASH_REDIS_REST_TOKEN`)* | Required |
| `BLOB_READ_WRITE_TOKEN` | Vercel Storage -> Blob | Required for photo uploads |

### KV Key Required After Setup
Store the recovery-code hash JSON array printed by `node scripts/admin-setup.mjs` in your KV / Upstash Redis database under key:

```text
banyansutra:recovery_hashes
```

---

## 3. Initial Setup & Credential Rotation

### First-Time Setup
```bash
node scripts/admin-setup.mjs
```
1. Type any password of at least 10 characters—or simply press **Enter** to auto-generate a strong, memorable password (save it in your password manager).
2. Scan the QR code (or type the manual setup key) into your authenticator app (Google Authenticator, Apple Passwords, 1Password, or Authy). You can test a 6-digit code right away or press Enter to skip.
3. Copy the three printed env vars (`ADMIN_PASSPHRASE_HASH`, `ADMIN_TOTP_SECRET`, `ADMIN_SESSION_SECRET`) into Vercel (marked **Sensitive**).
4. *(Optional)* Run `node scripts/admin-setup.mjs --recovery` if you also want 10 single-use backup codes to store in KV (`banyansutra:recovery_hashes`).

### Rotating Password or Authenticator Secret
```bash
node scripts/admin-rotate.mjs
```
Choose password, authenticator secret, or both, update the Sensitive variable(s) in Vercel, redeploy, and click **Sign out all sessions** in `/admin`.

### Emergency Lockout Recovery (Lost Authenticator & Recovery Codes)
1. Sign into your **Vercel account** (protected by Vercel 2FA).
2. Run `node scripts/admin-setup.mjs` locally to generate fresh credentials.
3. Replace `ADMIN_TOTP_SECRET` and `ADMIN_SESSION_SECRET` (and `ADMIN_PASSPHRASE_HASH` if desired) in Vercel.
4. In KV, replace `banyansutra:recovery_hashes` and delete `banyansutra:recovery_used` and `banyansutra:totp:last_counter`.
5. Redeploy the project.

---

## 4. Admin Tabs Reference

| Tab | What You Can Edit | Validation & Step-Up Rules |
|---|---|---|
| **Cost** | US self-pay & Bengaluru dollar ranges (whole USD), optional source names/URLs/dates, optional INR/USD FX rate/source/date, optional flights & 14-night stay range, and `writtenPricingConfirmed` toggle. | Shows ballpark ranges on `#cost` immediately; upgrades to sourced citations automatically when sources, non-future dates, and FX rate (50–150) are provided. Blocks `low > high`, decimals, future dates, or FX outside 50–150. |
| **Accreditation** | Verified NABH or JCI partner hospitals (display name, accreditor, optional accreditation number, general Bengaluru area, verified date, optional public registry URL). | Area restricted to `South/North/East/West Bengaluru` (no street localities). Valid, non-future verified date required before publish. |
| **Benchmark Details** | Up to 3 anonymized reference case summaries shown inside `"See the details"`. | Optional; keep wording non-clinical and factual. |
| **FAQ** | The 3 public FAQ questions, answers, and last-reviewed dates. | **Requires fresh 6-digit TOTP code** when saving changes. |
| **Advisor & Note** | Advisor name, office city, desk hours note, and optional personal note (`show` toggle + plain text up to 400 chars, no HTML). | Plain text only; HTML tags rejected. |
| **Hero & Contact** | Hero eyebrow, headline, subline, WhatsApp digits (8–15 digits, no `+`), and display format. | Changing WhatsApp number **requires fresh 6-digit TOTP code** and blocks known placeholder numbers. |
| **Photos** | Hero image and optional advisor portrait (resized client-side and stored in Vercel Blob). | Changing the advisor photo **requires fresh 6-digit TOTP code**. |
| **Publish & History** | Review diff of changed sections, publish draft live, or revert to any of the last 10 published versions. | **Requires fresh 6-digit TOTP code** for both Publish and Revert. |
| **Security & Audit** | View recent admin actions (login, save, publish, revert, failed attempts) and revoke all active sessions immediately. | IP addresses are recorded only for security logging and automatically expire after 90 days. |

---

## 5. Brand Assets Reference

- **Brand Emblem & Favicon:** `/public/images/brand/banyansutra-emblem.png` (256×256 transparent PNG, rendered by `BanyanSutraLogoMark` across header, footer, advisor fallback, and admin; also linked as favicon and `apple-touch-icon` in `index.html`).
- **Full Vertical Lockup (for print/social cards):** `/public/images/brand/banyansutra-lockup.png`.
- **Journey Icons (176×176 transparent PNGs in `/public/images/icons/`):**
  - `support.png`, `estimates.png`, `surgeon.png` — rendered in the 3 cards of `HowItWorksSection.tsx`.
  - `visa.png`, `arrival.png`, `recovery.png` — rendered beside the post-decision travel note in `HowItWorksSection.tsx`.
