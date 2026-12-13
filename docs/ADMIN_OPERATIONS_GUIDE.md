# BanyanSutra — Admin Dashboard & Operations Guide

This handbook explains how to configure, sign into, edit, publish, roll back, and maintain the BanyanSutra admin dashboard at `/admin`.

---

## 1. Architecture Overview

- **Public Homepage (`/`):** Static, SSR-prerendered React SPA served on Vercel. Never links to `/admin` and never receives any server secrets.
- **Admin Dashboard (`/admin`):** Passcode-protected admin UI marked `noindex, nofollow` (via `vercel.json` headers and HTML meta). Protected by your `ADMIN_PASSCODE` secret, timing-safe SHA-256 verification, rate limiting (5 failures / 15 min per IP), `HttpOnly; Secure; SameSite=Strict` signed session cookies, CSRF write headers, and 90-day security audit logs.
- **Serverless API (`/api/admin/*`):** Vercel Functions handling login, logout, session revocation, draft save, publish, revert, image upload/delete, and audit log retrieval.
- **Storage:**
  - **Vercel KV / Upstash Redis:** Stores draft content, published content, last 10 published snapshots (for rollback), active sessions, rate limits, and 90-day security audit logs. Schema evolution uses backward-compatible Zod defaults so older saved KV records continue to load cleanly.
  - **Vercel Blob:** Stores uploaded images across 5 slots (`hero`, `advisor`, `alok`, `hospitalLogo`, and `healingBanner`). All uploads are resized client-side and validated server-side for JPG/PNG/WebP magic bytes, 5 MB max size, and 1600px max dimension. `vercel.json` CSP permits both `https://*.public.blob.vercel-storage.com` and `https://*.blob.vercel-storage.com`.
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
| **Hero & tagline** | `hero_subtext` (eyebrow), `hero_brand_line` (H1), `hero_healing_line` (italic line below H1), supporting `hero.subline`, `hero_no_fee_line` (`"Planning is free to you. You pay the hospital directly."`), and `hero_hospital_line` (`"We request estimates only from NABH / JCI-approved hospitals in Bengaluru."`). | Use exact capitalisation: `BanyanSutra`. Keep `hero_healing_line` concise so it fits within 3 lines on 375px mobile. |
| **Price Estimates** | `cost_section_title` (`"What it costs your family"`), `cost_section_subtitle` (`"Treatment in Bengaluru usually costs much less than in the US or UK. Here are simple examples."`), US self-pay & Bengaluru dollar ranges (whole USD), optional source names/URLs/dates, optional INR/USD FX rate/source/date, optional flights & 14-night stay range, and `writtenPricingConfirmed` toggle. | Shows simple indicative price examples on `#cost` (placed between Healing and Pricing) immediately; upgrades to sourced citations automatically when sources, non-future dates, and FX rate (50–150) are provided. Blocks `low > high`, decimals, future dates, or FX outside 50–150. |
| **Healing section** | `healing_section_title`, `healing_section_subtitle`, optional wide banner `healing_section_image` (upload/remove + alt), and 3 recovery cards (`healing_card_1/2/3_title`, `_text`, `_icon`). | Uses simple English (`stay after treatment`, `familiar food`, `hospital papers after treatment`, `check-in after you go home`). If `healing_section_image` is empty, the banner area stays completely hidden. Avoid clinical outcome guarantees. |
| **Pricing & Presence** | `pricing_section_title`, Card 1 & Card 2 fields (`pricing_card1/2_title`, `_price_label`, `_desc`, `_items`, `_footer`, collapsed row summary `_note`, `_tooltip`, and `pricing_card2_badge`), Presence details modal (`presence_modal_title`, `presence_small_title/price`, `presence_large_title/price`, `presence_extra_day`, `presence_payment_note`, `presence_not_included`, `presence_ending`), and `whatsapp_prefill_presence`. | Powers the smooth CSS-animated collapsible 2-card accordion on `#pricing` (both collapsed on load; expanding one folds the other). Clicking **"See Details & Add Presence"** scrolls to `#start` and checks the Banyan Presence checkbox; **"View full fee details"** opens the details modal / mobile bottom sheet. |
| **Meet Alok** | `alok_photo` (upload/remove + alt), `alok_name`, `alok_headline`, `alok_bio`, `alok_subtext`. | Displayed as a responsive card with a 120px circular portrait directly above `"Meet Alok"` (`#people`). Cross-falls back to the `Photos` tab advisor photo if set; shows the circular `"A"` initial only when neither photo is uploaded. |
| **Send scans form** | `form_title`, `form_subtitle`, `form_treatment_label` (`"What treatment do you need?"`), `form_phone_placeholder` (`"e.g. +254 700 000 000 (Kenya) or +44 7700 900123 (UK)"`), `whatsapp_prefill_template`, and `whatsapp_prefill_presence` (with live message preview). | Powers the `#start` form (`Treatment`, `WhatsApp number`, and optional **"Include Banyan Presence (on-ground Bengaluru support from ₹35,000)"** checkbox). Use `[Procedure]` and `[number]` tokens in the template; appends `"Interested in: Banyan Presence (from ₹35,000)"` when the checkbox is checked. |
| **Step 4** | `step4_title` (default: `"Arrive, heal, and fly home with support"`) and `step4_items` (5 editable bullets). | Default bullet 1 clarifies `"Airport pickup can be arranged with Banyan Presence."` Keep bullets concise so each stays within 1–2 lines on 375px mobile. |
| **Where estimates come from** | `hospital_section_title`, `hospital_section_text`, and optional `hospital_logos` list (upload/remove + alt text, up to 12). | Shown directly below `"Your journey in 4 steps"` and above `"Healing, Not Just Treatment"`. Single clean paragraph; logo row stays completely hidden when empty and renders grayscale logos once uploaded. Only add logos for confirmed formal partnerships. |
| **Contact & brand** | WhatsApp number (8–15 digits, no `+`), display format, advisor name, office location, and desk hours note. | Blocks known placeholder WhatsApp numbers (`919999999999`, `99999...`). |
| **Photos** | Hero image and optional advisor photo (stored in Vercel Blob). | JPG, PNG, or WebP up to 5 MB and 1600px max dimension. Advisor photo also acts as a fallback portrait for Meet Alok if `alok_photo` is empty. |
| **Owner note** | Optional personal note (`show` toggle + plain text up to 400 chars, no HTML). | Plain text only; HTML tags rejected. |
| **Accreditation** | Verified NABH or JCI partner hospitals (display name, accreditor, optional accreditation number, general Bengaluru area, verified date, optional public registry URL). | Area restricted to `South/North/East/West Bengaluru` (no street localities). Valid, non-future verified date required before publish. |
| **Benchmark details** | Up to 3 anonymized reference case summaries shown inside `"See the details"`. | Optional; keep wording simple and non-medical. |
| **FAQ** | The 3 public FAQ questions, answers (max 600 chars), and last-reviewed dates. | Use simple English; non-future dates when entered. |
| **Publish & history** | Review diff of changed sections, publish draft live, revert to any of the last 10 published versions, and inspect the 90-day security audit log. | Two-click confirmation before publishing or reverting. |

---

## 5. Brand Assets Reference

- **Brand Emblem & Favicon:** `/public/images/brand/banyansutra-emblem.png` (256×256 transparent PNG, rendered by `BanyanSutraLogoMark` across header, footer, advisor fallback, and admin; also linked as favicon and `apple-touch-icon` in `index.html`).
- **Full Vertical Lockup:** `/public/images/brand/banyansutra-lockup.png`.
- **Journey Icons (inline SVG + 176×176 transparent PNGs in `/public/images/icons/`):**
  - Step 01 (`scans`): custom fine-line medical scan / itemized report SVG (`2px` stroke in `#14532D` with `#9A3412` accent) rendered in `BanyanSutraIcons.tsx`.
  - `estimates.png`, `surgeon.png` — rendered in Steps 2–3 of `HowItWorksSection.tsx`.
  - `recovery.png` — rendered in Step 4 of `HowItWorksSection.tsx`.
  - `visa.png`, `arrival.png`, `recovery.png` — rendered beside the post-decision travel note in `HowItWorksSection.tsx`.
