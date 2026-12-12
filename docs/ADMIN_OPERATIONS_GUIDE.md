# BanyanSutra — Admin Dashboard & Operations Guide

This handbook explains how to configure, sign into, publish, roll back, and maintain the BanyanSutra admin dashboard at `/admin`.

---

## 1. Architecture Overview

- **Public Homepage (`/`):** Static, SSR-prerendered React SPA served on Vercel. Never links to `/admin` and never receives any server secrets.
- **Admin Dashboard (`/admin`):** Passcode-protected admin UI marked `noindex, nofollow` (via `vercel.json` headers and HTML meta). Protected by your `ADMIN_PASSCODE` secret, timing-safe verification, rate limiting (5 failures / 15 min per IP), `HttpOnly; Secure; SameSite=Strict` signed session cookies, and 90-day security audit logs.
- **Serverless API (`/api/admin/*`):** Vercel Functions handling login, logout, session revocation, draft save, publish, revert, photo upload/delete, and audit log retrieval.
- **Storage:**
  - **Vercel KV / Upstash Redis:** Stores draft content, published content, last 10 published snapshots (for rollback), active sessions, rate limits, and 90-day security audit logs.
  - **Vercel Blob:** Stores uploaded hero and advisor photos.
- **Publishing Pipeline:** Clicking **Publish** writes the validated document to KV and calls `VERCEL_DEPLOY_HOOK_URL`. Vercel runs `npm run build`, which executes `scripts/fetch-content.mjs` (pulling published content into `src/generated/content.json`), builds the client + SSR bundle, and prerenders `dist/index.html`.

---

## 2. Required Secrets (Set in Vercel)

Set these in **Vercel Project → Settings → Environment Variables** and mark every one as **Sensitive**. Never prefix any secret with `VITE_`, and never commit `.env` files to Git.

| Environment Variable | Source | Required? |
|---|---|---|
| `ADMIN_PASSCODE` | Any strong passcode you choose for signing into `/admin` | Required |
| `VERCEL_DEPLOY_HOOK_URL` | Vercel → Settings → Git → Deploy Hooks (`main`) | Required for auto-rebuild on publish |
| `KV_REST_API_URL` | Vercel Storage → KV *(or `UPSTASH_REDIS_REST_URL`)* | Required |
| `KV_REST_API_TOKEN` | Vercel Storage → KV *(or `UPSTASH_REDIS_REST_TOKEN`)* | Required |
| `BLOB_READ_WRITE_TOKEN` | Vercel Storage → Blob | Required for photo uploads |

No CLI script or authenticator app is needed—set `ADMIN_PASSCODE` directly in Vercel, redeploy once, and sign in at `/admin`.

---

## 3. Changing or Resetting Your Passcode

1. Open **Vercel → your BanyanSutra project → Settings → Environment Variables**.
2. Edit **`ADMIN_PASSCODE`** to your new passcode and save.
3. Trigger a redeploy in Vercel (changing the passcode automatically invalidates all previous session cookies too).

---

## 4. Admin Tabs Reference

| Tab | What You Can Edit | Validation Rules |
|---|---|---|
| **Cost figures** | US self-pay & Bengaluru dollar ranges (whole USD), optional source names/URLs/dates, optional INR/USD FX rate/source/date, optional flights & 14-night stay range, and `writtenPricingConfirmed` toggle. | Shows ballpark ranges on `#cost` immediately; upgrades to sourced citations automatically when sources, non-future dates, and FX rate (50–150) are provided. Blocks `low > high`, decimals, future dates, or FX outside 50–150. |
| **Contact & brand** | Hero eyebrow, headline, subline, advisor details, WhatsApp digits (8–15 digits, no `+`), and display format. | Blocks known placeholder WhatsApp numbers. |
| **Photos** | Hero image and optional advisor portrait (resized client-side and stored in Vercel Blob). | JPG, PNG, or WebP up to 5 MB and 1600px max dimension. |
| **Owner note** | Optional personal note (`show` toggle + plain text up to 400 chars, no HTML). | Plain text only; HTML tags rejected. |
| **Accreditation** | Verified NABH or JCI partner hospitals (display name, accreditor, optional accreditation number, general Bengaluru area, verified date, optional public registry URL). | Area restricted to `South/North/East/West Bengaluru` (no street localities). Valid, non-future verified date required before publish. |
| **Benchmark details** | Up to 3 anonymized reference case summaries shown inside `"See the details"`. | Optional; keep wording non-clinical and factual. |
| **FAQ** | The 3 public FAQ questions, answers, and last-reviewed dates. | Non-future dates when entered. |
| **Publish & history** | Review diff of changed sections, publish draft live, revert to any of the last 10 published versions, and inspect the 90-day security audit log. | Two-click confirmation before publishing or reverting. |

---

## 5. Brand Assets Reference

- **Brand Emblem & Favicon:** `/public/images/brand/banyansutra-emblem.png` (256×256 transparent PNG, rendered by `BanyanSutraLogoMark` across header, footer, advisor fallback, and admin; also linked as favicon and `apple-touch-icon` in `index.html`).
- **Full Vertical Lockup:** `/public/images/brand/banyansutra-lockup.png`.
- **Journey Icons (176×176 transparent PNGs in `/public/images/icons/`):**
  - `support.png`, `estimates.png`, `surgeon.png` — rendered in the 3 cards of `HowItWorksSection.tsx`.
  - `visa.png`, `arrival.png`, `recovery.png` — rendered beside the post-decision travel note in `HowItWorksSection.tsx`.
