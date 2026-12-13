# BanyanSutra — Admin Dashboard & Operations Guide

This handbook explains how to configure, sign into, edit, publish, roll back, and maintain the BanyanSutra admin dashboard at `/admin`.

---

## 1. Architecture Overview

- **Public Homepage (`/`):** Static, SSR-prerendered React SPA served on Vercel. Never links to `/admin` and never receives any server secrets.
- **Admin Dashboard (`/admin`):** Passcode-protected admin UI marked `noindex, nofollow` (via `vercel.json` headers and HTML meta). Protected by your `ADMIN_PASSCODE` secret, timing-safe SHA-256 verification, rate limiting (5 failures / 15 min per IP), `HttpOnly; Secure; SameSite=Strict` signed session cookies, CSRF write headers, and 90-day security audit logs.
- **Serverless API (`/api/admin/*`):** Vercel Functions handling login, logout, session revocation, draft save, publish, revert, image upload/delete, and audit log retrieval.
- **Storage:**
  - **Vercel KV / Upstash Redis:** Stores draft content, published content, last 10 published snapshots (for rollback), active sessions, rate limits, and 90-day security audit logs. Schema evolution uses backward-compatible Zod defaults so older saved KV records continue to load cleanly.
  - **Vercel Blob:** Stores uploaded images across 5 slots (`hero`, `advisor`, `alok`, `hospitalLogo`, and `healingBanner`). All uploads are resized client-side and validated server-side for JPG/PNG/WebP magic bytes, 5 MB max size, and 1600px max dimension.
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
| `BLOB_READ_WRITE_TOKEN` | Vercel Storage → Blob | Required for image/logo uploads |

No CLI script or authenticator app is needed—set `ADMIN_PASSCODE` directly in Vercel, redeploy once, and sign in at `/admin`.

---

## 3. Changing or Resetting Your Passcode

1. Open **Vercel → your BanyanSutra project → Settings → Environment Variables**.
2. Edit **`ADMIN_PASSCODE`** to your new passcode and save.
3. Trigger a redeploy in Vercel (changing the passcode automatically invalidates all previous session cookies too).

---

## 4. Admin Tabs Reference (15 Tabs)

| Tab | Editable Fields | Notes & Validation |
|---|---|---|
| **Hero & tagline** | `hero_subtext` (eyebrow), `hero_brand_line` (H1), `hero_healing_line` (italic line below H1), and supporting `hero.subline`. | Use exact capitalisation: `BanyanSutra`. Keep `hero_healing_line` concise so it fits within 3 lines on 375px mobile. |
| **Cost figures** | US self-pay & Bengaluru dollar ranges (whole USD), optional source names/URLs/dates, optional INR/USD FX rate/source/date, optional flights & 14-night stay range, and `writtenPricingConfirmed` toggle. | Shows ballpark ranges on `#cost` immediately; upgrades to sourced citations automatically when sources, non-future dates, and FX rate (50–150) are provided. Blocks `low > high`, decimals, future dates, or FX outside 50–150. |
| **Healing section** | `healing_section_title`, `healing_section_subtitle`, optional wide banner `healing_section_image` (upload/remove + alt), and 3 recovery cards (`healing_card_1/2/3_title`, `_text`, `_icon`). | If `healing_section_image` is empty, the banner area stays completely hidden. Avoid clinical outcome guarantees. |
| **Pricing & Presence** | `pricing_section_title`, Card 1 & Card 2 fields (`pricing_card1/2_title`, `_price_label`, `_desc`, `_items`, `_footer`, collapsed row summary `_note`, `_tooltip`, and `pricing_card2_badge`), Presence details modal (`presence_modal_title`, `presence_small_title/price`, `presence_large_title/price`, `presence_extra_day`, `presence_payment_note`, `presence_not_included`, `presence_ending`), and `whatsapp_prefill_presence`. | Powers the collapsible 2-card accordion on `#pricing` (expanding one folds the other) and the Presence details modal / mobile bottom sheet. Keep warm phrasing (`"I'll be there with you"`, `"A familiar face with you in Bengaluru"`). Detailed prices and exclusions stay inside the modal only. |
| **Meet Alok** | `alok_photo` (upload/remove + alt), `alok_name`, `alok_headline`, `alok_bio`, `alok_subtext`. | Displayed as a responsive card with a 120px circular portrait directly above `"Message Alok on WhatsApp"`. Shows a circular `"A"` initial fallback when no photo is uploaded. |
| **Send scans form** | `form_title`, `form_subtitle`, `whatsapp_prefill_template`, and `whatsapp_prefill_presence` (with live message preview). | Powers the 2-field `#start` form (`Procedure` + `WhatsApp number`). Use `[Procedure]` and `[number]` tokens in the template; automatically switches to `whatsapp_prefill_presence` when a visitor selects **Add Banyan Presence**. |
| **Step 4** | `step4_title` (default: `"Arrive, heal, and fly home with support"`) and `step4_items` (5 editable bullets). | Keep bullets concise so each stays within 1–2 lines on 375px mobile. |
| **Where estimates come from** | `hospital_section_title`, `hospital_section_text`, and optional `hospital_logos` list (upload/remove + alt text, up to 12). | Shown directly below the Ballpark Guide (`#cost`). Logo row stays completely hidden when empty; renders grayscale logos once uploaded. Only add logos for confirmed formal partnerships. |
| **Contact & brand** | WhatsApp number (8–15 digits, no `+`), display format, advisor name, office location, and desk hours note. | Blocks known placeholder WhatsApp numbers (`919999999999`, `99999...`). |
| **Photos** | Hero image and optional advisor section photo (stored in Vercel Blob). | JPG, PNG, or WebP up to 5 MB and 1600px max dimension. |
| **Owner note** | Optional personal note (`show` toggle + plain text up to 400 chars, no HTML). | Plain text only; HTML tags rejected. |
| **Accreditation** | Verified NABH or JCI partner hospitals (display name, accreditor, optional accreditation number, general Bengaluru area, verified date, optional public registry URL). | Area restricted to `South/North/East/West Bengaluru` (no street localities). Valid, non-future verified date required before publish. |
| **Benchmark details** | Up to 3 anonymized reference case summaries shown inside `"See the details"`. | Optional; keep wording non-clinical and factual. |
| **FAQ** | The 3 public FAQ questions, answers (max 600 chars), and last-reviewed dates. | Non-future dates when entered. |
| **Publish & history** | Review diff of changed sections, publish draft live, revert to any of the last 10 published versions, and inspect the 90-day security audit log. | Two-click confirmation before publishing or reverting. |

---

## 5. Brand Assets Reference

- **Brand Emblem & Favicon:** `/public/images/brand/banyansutra-emblem.png` (256×256 transparent PNG, rendered by `BanyanSutraLogoMark` across header, footer, advisor fallback, and admin; also linked as favicon and `apple-touch-icon` in `index.html`).
- **Full Vertical Lockup:** `/public/images/brand/banyansutra-lockup.png`.
- **Journey Icons (176×176 transparent PNGs in `/public/images/icons/`):**
  - `support.png`, `estimates.png`, `surgeon.png` — rendered in Steps 1–3 of `HowItWorksSection.tsx`.
  - `recovery.png` — rendered in Step 4 of `HowItWorksSection.tsx`.
  - `visa.png`, `arrival.png`, `recovery.png` — rendered beside the post-decision travel note in `HowItWorksSection.tsx`.
