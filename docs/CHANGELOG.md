# BanyanSutra — Changelog

## Latest — Trust Box, All-In Knee Example, Option A Fee Transparency, Companion Care & Travel Safety Blocks

- **Hero (`HeroSection.tsx`, `contentSchema.ts`, `siteConfig.ts`):** Added `"No waiting list. Send scans. In 24-48 hours, written estimates."` directly under `"Planning is free to you. You pay the hospital directly."`, and updated scan sub-text in Hero and Step 01 to address families (`"Send your parent's scans"`).
- **Why families trust us (`WhyFamiliesTrustUsSection.tsx`, `App.tsx`):** Added the 4-point trust box directly under Hero, before Journey (`Approved hospitals only`, `Talk to surgeon first`, `Written estimate from hospital`, `One person with you`).
- **Price Estimates (`CostSection.tsx`):** Added the `"What it really costs — all-in example: Total Knee Replacement"` breakdown box (`~$5,000 - $7,500`) directly below the existing Price Estimates card.
- **Fee & Payment Transparency (`PricingSection.tsx`, `LegalDocumentModal.tsx`, `contentSchema.ts`):** Added the **"How we earn"** (Option A — `"We do not take commission from hospitals"`) and **"How you pay hospital"** boxes directly below the pricing cards, aligned Card 1 copy & Terms modal with Option A, and expanded **Banyan Presence** to 7 companion-care & daily family-update bullets (keeping price ₹35,000).
- **Before You Travel Checklist (`BeforeYouTravelSection.tsx`, `LegalDocumentModal.tsx`, `docs/PATIENT_PRE_TRAVEL_CHECKLIST.md`):** Added Blocks A (**If something goes wrong after treatment**), B (**What if hospital says I cannot have surgery?**), and C (**After you go home**) directly on the homepage and inside the Checklist modal.
- **Privacy & Meet Alok (`StartSection.tsx`, `LegalDocumentModal.tsx`, `contentSchema.ts`):** Added the explicit WhatsApp scan privacy & deletion promise to the Privacy policy and intake form, and updated Alok's bio to speak directly to sons/daughters (`"I will update you every day while your parent is in hospital."`).

---

## Previous — PDF Print Typography Fixes, Step 01 Scan Icon, Intake Presence Checkbox & Hero Verification Links

- **PDF Export Typography & Spacing Fixes (`src/index.css`, `src/components/HeroSection.tsx`, `src/components/EditorialFooter.tsx`):**
  - Disabled OpenType ligatures (`font-variant-ligatures: none; font-feature-settings: "liga" 0, "clig" 0;`) globally and in `@media print` so `ffi` ligatures in `Plus Jakarta Sans` never render as `"o!cial"` instead of `"official"` in PDF exports.
  - Preserved non-collapsing spaces before the external NABH and JCI links in the Hero verification line (`"official NABH public list or JCI public list."`) so PDF export never merges `"or JCI"` into `"orJCI"`.
  - Unified the footer brand and copyright lines into single template-string text nodes (`"© 2026 BanyanSutra — Treatment in India, Planned For You"`) so Chrome Print-to-PDF never collapses the space between `2026` and `BanyanSutra`.
- **Simple-English Recovery Copy (`src/components/CostSection.tsx`, `src/lib/contentSchema.ts`, `scripts/fetch-content.mjs`):**
  - Replaced `"after discharge"` with `"after treatment"` in Healing Card 1 (`"We plan your stay after treatment — quiet stay, physiotherapy, and familiar food."`) and replaced `"post-discharge care"` with `"care after treatment"` in the Cost `"See the details"` comparison note (`"US figure excludes care after treatment, travel, and rehab. Compare like with like."`).
- **Step 01 Icon, Deduplication & Intake Flow (`src/components/BanyanSutraIcons.tsx`, `src/components/CostSection.tsx`, `src/components/PeopleSection.tsx`, `src/components/PricingSection.tsx`, `src/components/StartSection.tsx`, `src/components/HeroSection.tsx`):**
  - Replaced the Step 01 clasped-hands icon with a clean fine-line medical scan / itemized report SVG (`2px` uniform stroke in Deep Banyan Green `#14532D` with Bengaluru Terracotta `#9A3412` accents).
  - Removed the duplicate Bengaluru fee range line under `"See the details"` in `CostSection.tsx` and the redundant standalone `"Alok"` subheading below `"Meet Alok"` in `PeopleSection.tsx`.
  - Added the optional **"Include Banyan Presence (on-ground Bengaluru support from ₹35,000)"** checkbox to `#start`, wired **"See Details & Add Presence"** to smoothly scroll to `#start` and check it automatically (with **"View full fee details"** keeping the breakdown modal accessible), and appended `"Interested in: Banyan Presence (from ₹35,000)"` to the generated WhatsApp message when checked.
  - Restored external NABH & JCI public list verification links directly below the Hero hospital line, cleaned up spacing in the Hero healing subheadline (`"We don't just plan treatment. We plan your healing so you return home stronger than you left."`), and standardized the em-dash brand separator across Hero and footer.

---

## Previous — Simple-English Sweep, Price Estimates Placement, Sticky Bar & Print Fixes, and 6 New Admin Fields

### Simple-English Copy & Section Refinements Across the Entire Site
- **Hero (`#top`):** Updated fee line to `"Planning is free to you. You pay the hospital directly."`, deleted `"Accreditation list is being updated..."` so only the single line `"We request estimates only from NABH / JCI-approved hospitals in Bengaluru."` remains, removed `"three"` from `"Bengaluru hospitals"`, and made both lines editable from `/admin` (**Hero & tagline** tab).
- **Your journey in 4 steps (`#how-it-works`):** Simplified Step 1 (`"MRI, X-ray, or reports"`), Step 2 (`"Each estimate is issued in writing by the hospital."`), Step 3 (`"A video call"`), and Step 4 bullet 1 (`"Airport pickup can be arranged with Banyan Presence."`), plus simplified discharge/follow-up wording.
- **Where estimates come from (`#hospitals`):** Removed the second `"Hospital names and surgeon profiles..."` paragraph so only the single clean paragraph remains.
- **Healing, Not Just Treatment (`#healing`):** Replaced `"food your family can eat"` with `"familiar food"`, `"discharge summary"` with `"hospital papers after treatment"`, and `"follow-up call"` with `"check-in after you go home"`.
- **Price Estimates (`#cost`):** Replaced every instance of US-slang rough-estimate terminology across the entire codebase with **`Price Estimates`** / **`What it costs your family`** (`"Treatment in Bengaluru usually costs much less than in the US or UK. Here are simple examples."`), removed the confusing `"6% to 18%"` percentage sentence, moved `<CostSection />` directly below `<HealingSection />` (between **Healing** and **Pricing**), and renamed the Admin tab to **Price Estimates**.
- **Meet Alok (`#meet-alok` & `#people`):** Changed the `#people` heading from `"Someone who will reply"` to **`"Meet Alok"`**, updated Alok's bio ending to `"until you are home and recovering."`, added cross-fallback between `meetAlok.alok_photo` and `photos.advisor` (with `"A"` fallback only when no photo is uploaded), and expanded `vercel.json` CSP `img-src` for Vercel Blob domains.
- **Collapsible Pricing Cards (`#pricing`):** Added smooth CSS grid-row height, opacity, visibility, and subtle slide transitions when toggling between **Banyan Planning** and **Banyan Presence** (both start collapsed on load; expanding one folds the other). Fixed desktop tooltip alignment and row flex-wrap (`min-w-0 flex-1 break-words`) so `"Banyan Presence"` never clips horizontally, and updated Card 1's collapsed line to `"Best for families who already have someone in Bengaluru."`.
- **Send my scans form (`#start`), Sticky Bar, Footer & Print/PDF:** Updated treatment dropdown label to `"What treatment do you need?"` and WhatsApp placeholder to `"e.g. +254 700 000 000 (Kenya) or +44 7700 900123 (UK)"` (both editable in `/admin`). Updated the sticky mobile `"Send my scans"` bar to hide whenever `#pricing` OR `#start` is in view and added `print:hidden` plus `100px` bottom padding (`pb-[100px]`, `@media print`) so it never overlaps Pricing, Form, or Footer on mobile or PDF exports. Simplified the disclaimer (`"BanyanSutra is a planning help desk. We are not doctors..."`), updated footer copyright to `© 2026 BanyanSutra — Treatment in India, Planned For You`, and renamed legal links to `"Before You Travel Checklist"` and `"Terms & How Fees Work"`.
- **6 New Backward-Compatible Admin Fields:** `cost.cost_section_title`, `cost.cost_section_subtitle`, `hero.hero_no_fee_line`, `hero.hero_hospital_line`, `startForm.form_treatment_label`, and `startForm.form_phone_placeholder`.

---

## Previous — Collapsible "Banyan Planning" & "Banyan Presence" Cards, Details Modal & Pricing Admin Tab

### Collapsible 2-Card Pricing & Presence Section (`#pricing`)
- Added `src/components/PricingSection.tsx` directly above `#start` (`StartSection`) and removed the redundant standalone `"No fee to you"` paragraph from `src/components/CostSection.tsx`.
- Implemented mutually exclusive collapsible cards where expanding one automatically folds the other, and each collapsed row displays only a clean single-line summary.
- Built **Card 1 — Banyan Planning (White)** (`Free To You`, 4 bullets, `(i)` hover/tap tooltip, `"Send My Scans — Free"` CTA scrolling to `#start`) and **Card 2 — Banyan Presence (Light Green, Highlighted)** (`"Most Families Choose This"` badge, `"Optional • From ₹35,000"`, warm companionable language, 5 bullets, `(i)` and desktop hover tooltip on `"See Details & Add Presence"`).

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
- Added Admin-editable `hero_brand_line`, `hero_healing_line` (calm italic serif below H1), and `hero_subtext` in the **Hero & tagline** (`/admin`) tab, and loaded italic `Newsreader` font weights in `index.html`.

### "Healing, Not Just Treatment" Section & Step 4 Healing Language
- Added `src/components/HealingSection.tsx` directly below `"Where estimates come from"` with centered heading/subtitle, optional wide banner image (`healing_section_image`, hidden when empty, uploaded via Vercel Blob slot `healingBanner`), and 3 responsive recovery & family support cards with calm icon pickers—all editable in the **Healing section** Admin tab.
- Updated `HowItWorksSection.tsx` to **"Your journey in 4 steps"** and added Step 4 (**`"Arrive, heal, and fly home with support"`**) with 5 concise, Admin-editable bullets in the **Step 4** Admin tab.

### "Meet Alok" Trust Card, Hospital Trust Section & Shortened 2-Field Form
- Added `src/components/MeetAlokSection.tsx` directly above `#people` with a 120px circular portrait (or `"A"` initial fallback when empty), responsive mobile stacking, and full editing + photo upload (`alok`) in the **Meet Alok** Admin tab.
- Added `src/components/HospitalTrustSection.tsx` (**"Where estimates come from"**) with Admin-editable copy and optional grayscale `hospital_logos` upload/removal (hidden when empty).
- Shortened `src/components/StartSection.tsx` to 2 required fields (Treatment + WhatsApp number) while auto-appending the 3 follow-up questions (`Where are you writing from?`, `How many family members will travel?`, `Preferred timeline?`) via an Admin-editable `whatsapp_prefill_template` in the **Send scans form** tab.

---

## Earlier Release — Price Estimates Mode, Brand Artwork & Passcode Admin CMS

- Updated `src/lib/contentSchema.ts`, `src/components/CostSection.tsx`, and `src/admin/AdminTabsPrimary.tsx` so `#cost` displays clearly labeled **indicative price examples** (`$30,000 to $50,000` US self-pay vs. `$3,000 to $5,500` Bengaluru hospital and surgeon fees) immediately without requiring source citations, dates, or an INR/USD exchange rate first, automatically upgrading when sources are published via `/admin`.
- Added the custom BanyanSutra emblem (`/public/images/brand/banyansutra-emblem.png`) and fine-line journey icons (`/public/images/icons/{support,estimates,surgeon,visa,arrival,recovery}.png`).
- Simplified `/admin` authentication to `ADMIN_PASSCODE` with timing-safe SHA-256 verification, rate limiting, `HttpOnly; Secure; SameSite=Strict` signed session cookies, CSRF write headers, 90-day audit logs, Vercel KV / Upstash Redis content storage with 10-version history, and Vercel Blob image uploads.
- Replaced the original homepage with a calm, companionable editorial design (`#FAF9F6` cream canvas, Deep Banyan Green `#14532D`, warm terracotta accent `#B5562F`, `Newsreader` + `Plus Jakarta Sans` + `JetBrains Mono`) and hardened `vercel.json` security headers.
