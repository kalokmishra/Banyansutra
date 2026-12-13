# BanyanSutra — Changelog

## Latest — Collapsible "Banyan Planning" & "Banyan Presence" Cards, Details Modal & Pricing Admin Tab

### Collapsible 2-Card Pricing & Presence Section (`#pricing`)
- Added `src/components/PricingSection.tsx` directly above `#start` (`StartSection`) and removed the redundant standalone `"No fee to you"` paragraph from `src/components/CostSection.tsx` (preserving the Ballpark Guide and `"See the details"` disclosure).
- Implemented mutually exclusive collapsible cards where expanding one automatically folds the other, and each collapsed row displays only a clean single-line summary (`"Banyan Planning — Best for families who have someone in Bengaluru."` and `"Banyan Presence — Recommended for families coming from abroad with no one in Bengaluru."`).
- Built **Card 1 — Banyan Planning (White)** (`Free To You`, 4 bullets, `(i)` hover/tap tooltip explaining hospital facilitation fee, `"Send My Scans — Free"` CTA scrolling to `#start`) and **Card 2 — Banyan Presence (Light Green, Highlighted)** (`"Most Families Choose This"` badge, `"Optional • From ₹35,000"`, warm companionable language, 5 bullets, `(i)` and desktop hover tooltip on `"See Details & Add Presence"`).

### Presence Full Details Modal / Mobile Bottom Sheet & WhatsApp Prefill Flow
- Kept all detailed pricing tiers (Small Family ₹35,000 / Large Family ₹50,000 for up to 7 days, extra-day rates, 7-day advance payment via bank transfer / UPI / Wise), actual-cost exclusions (cabs, hotel, food, hospital bill with receipts & no markup), and service-ending boundaries strictly inside the scrollable **"Banyan Presence — Full Details"** modal (bottom sheet on mobile; closes via `Escape`, backdrop click, or `X`).
- Clicking **"Add Banyan Presence"** inside the modal closes it, scrolls to `#start`, displays a removable Presence intent banner, and automatically switches the WhatsApp handoff in `StartSection.tsx` to the Admin-editable `whatsapp_prefill_presence` message.

### Admin Dashboard (15th Tab) & Schema Compatibility
- Added `src/admin/AdminTabPricing.tsx` (**Pricing & Presence** tab in `/admin`) so every card label, collapsed summary, bullet item, tooltip, modal price tier, exclusion line, ending line, and `whatsapp_prefill_presence` template is editable without code changes.
- Extended `src/lib/contentSchema.ts`, `src/config/siteConfig.ts`, `scripts/fetch-content.mjs`, and `tests/content.test.ts` with backward-compatible Zod defaults so existing KV records load cleanly.

---

## Previous — Brand Tagline, Healing Positioning, Meet Alok, 4-Step Journey & 2-Field Scan Form

### Brand Positioning, Hero Healing Line & Metadata
- Updated the official brand line across Hero and HTML metadata (`index.html` `<title>`, `<meta name="description">`, Open Graph, and Twitter cards) to **`BanyanSutra — Treatment in India, Planned For You`**.
- Added Admin-editable `hero_brand_line`, `hero_healing_line` (calm italic serif below H1), and `hero_subtext` in the new **Hero & tagline** (`/admin`) tab, and loaded italic `Newsreader` font weights in `index.html`.

### "Healing, Not Just Treatment" Section & Step 4 Healing Language
- Added `src/components/HealingSection.tsx` directly below `"Where estimates come from"` with centered heading/subtitle, optional wide banner image (`healing_section_image`, hidden when empty, uploaded via Vercel Blob slot `healingBanner`), and 3 responsive recovery & family support cards with calm icon pickers—all editable in the **Healing section** Admin tab.
- Updated `HowItWorksSection.tsx` to **"Your journey in 4 steps"** and added Step 4 (**`"Arrive, heal, and fly home with support"`**) with 5 concise, Admin-editable bullets in the **Step 4** Admin tab.

### "Meet Alok" Trust Card, Hospital Trust Placeholder & Shortened 2-Field Form
- Added `src/components/MeetAlokSection.tsx` directly above `"Message Alok on WhatsApp"` (`PeopleSection.tsx`) with a 120px circular portrait (or `"A"` initial fallback when empty), responsive mobile stacking, and full editing + photo upload (`alok`) in the **Meet Alok** Admin tab.
- Added `src/components/HospitalTrustSection.tsx` (**"Where estimates come from"**) directly below the Ballpark Guide (`CostSection.tsx`) with Admin-editable copy, optional grayscale `hospital_logos` upload/removal (hidden when empty), and the muted disclosure that hospital names and surgeon profiles are shared privately in personal estimates until formal partnerships are confirmed.
- Shortened `src/components/StartSection.tsx` to 2 required fields (`Procedure` with 5 focused orthopedic/other options + `WhatsApp number` with basic phone validation) while retaining existing config lists and auto-appending the 3 follow-up questions (`Where are you writing from?`, `How many family members will travel?`, `Preferred timeline?`) via an Admin-editable `whatsapp_prefill_template` in the **Send scans form** tab.
- Updated `src/App.tsx` so the sticky mobile `"Send my scans"` bar hides automatically while `#start` is in view and never covers form fields at 375px width.
- Added backward-compatible Zod defaults across `src/lib/contentSchema.ts` and `scripts/fetch-content.mjs` so older KV records automatically inherit all new section defaults, verified by 20 passing Vitest tests (`tests/content.test.ts`, `tests/auth.test.ts`).

---

## Previous Release — Ballpark Cost Estimates, Brand Artwork & Passcode Admin CMS

### Ballpark Cost Estimates Mode
- Updated `src/lib/contentSchema.ts`, `src/components/CostSection.tsx`, and `src/admin/AdminTabsPrimary.tsx` so `#cost` displays clearly labeled **indicative ballpark ranges** (`$30,000 to $50,000` US self-pay vs. `$3,000 to $5,500` Bengaluru hospital and surgeon fees, including implant — about `6% to 18%`) immediately without requiring source citations, dates, or an INR/USD exchange rate first.
- Never prints raw placeholders (`[SOURCE TO CONFIRM]`, `[DATE]`, `[RATE]`) on the public page; automatically upgrades each block to full source citations, dates, and FX rate details as soon as they are published via `/admin`.
- Updated `validateForPublish` so the owner can publish ballpark dollar ranges immediately while still blocking invalid ranges (`low > high`, non-integer dollars), FX rates outside `50–150` when provided, future dates, missing verified dates on accreditation entries, and placeholder WhatsApp numbers.

### Brand Emblem & Fine-Line Journey Icons
- Cropped and processed the custom BanyanSutra banyan-and-sutra emblem (`/public/images/brand/banyansutra-emblem.png`) and all six fine-line icons (`/public/images/icons/{support,estimates,surgeon,visa,arrival,recovery}.png`) with clean transparent backgrounds.
- Wired `BanyanSutraLogoMark` to the new emblem across the header, footer, advisor fallback card, and `/admin` pages, and updated `index.html` favicon and `apple-touch-icon` to match.
- Wired `StepIcon` and `JourneyAccentIcon` in `HowItWorksSection.tsx`.

### Passcode-Protected Admin Dashboard (`/admin`)
- Simplified `/admin` authentication to a single `ADMIN_PASSCODE` Sensitive secret in Vercel (no authenticator app, QR code, or local setup script required), protected with timing-safe SHA-256 verification, rate limiting, `HttpOnly; Secure; SameSite=Strict` HMAC-signed session cookies, CSRF write headers, and 90-day IP-retained security audit logs.
- Added Vercel KV / Upstash Redis content storage with 10-version publish history & rollback, Vercel Blob photo uploads, and build-time `scripts/fetch-content.mjs` + SSR prerendering (`scripts/prerender.mjs`).
- Added a Vitest test suite (`tests/auth.test.ts`, `tests/content.test.ts`).

---

## Earlier Release — Editorial Redesign & Hero Polish

- Replaced the original 8-section homepage (~16,000 characters) with a calm, companionable editorial design (`#FAF9F6` cream canvas, Deep Banyan Green `#14532D`, warm terracotta accent `#B5562F`, `Newsreader` + `Plus Jakarta Sans` + `JetBrains Mono`).
- Standardized every WhatsApp CTA and intake handoff through `buildWhatsAppLink(message)` in `src/config/siteConfig.ts` targeting `+91 78146 81855` (`917814681855`).
- Added subtle fade-in (`heroFadeIn`) and soft hover shadow elevation to the hero image in `HeroSection.tsx`, disabled automatically under `prefers-reduced-motion: reduce`.
- Added mobile sticky `"Send my scans"` button that appears only after `#top` scrolls out of view.
- Hardened `vercel.json` with strict CSP, HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `Referrer-Policy`.
- Standardized non-clinical terminology across UI, legal modal, and `docs/` (`surgeon-issued travel clearance coordinated by the hospital`, direct payment to hospital, no fee to patients).
