# BanyanSutra — Changelog

## Production Readiness, Warm Messaging & Prerendering Update

### Messaging
- Rewrote hero eyebrow in plain English (`For families abroad, and NRIs caring for parents in India`) without dot/slash label strings.
- Updated hero headline to lead with family concern before the offer, and added 3 selectable headline options in a code comment inside `src/config/siteConfig.ts`.
- Updated CTA labels to calm first steps (`Send my scans` and `Ask a question on WhatsApp`).
- Replaced combative copy (`Skip opaque middlemen`, `Proof over promises`, `Zero broker markup`, `No sales scripts`) with calm explanations (`We explain each line`, `Here is what a hospital estimate looks like`, `Plain answers`).
- Replaced standalone `"unedited"` with plain explanations (`written estimate issued by the hospital, not changed by us`) and removed unsupported `"real"` marketing labels.
- Added prominent first-screen funding disclosure explaining partner hospital outreach budgets, ₹0 patient fee, and walk-in bill parity; removed overclaimed `"Independent"` phrasing where it could overstate independence from hospitals.
- Replaced `"ZERO ESCROW POLICY"` with `"NO PATIENT FUNDS HANDLED"` across code and docs.
- Fixed clinical wording across all sections to use `"surgeon-issued fit-to-fly clearance coordinated by the hospital"` and ensured non-clinical disclaimers appear in both the footer and intake form.
- Replaced `"US-fellowship surgeons"` with `"internationally trained surgeons"` to accurately match NY, UK, and Munich training listed in config.
- Highlighted the 15-minute surgeon video call as the first step in trust-building, confirming family abroad can join and decide whether to proceed.

### UI & Accessibility
- Tightened mobile hero spacing so the eyebrow, headline, subheadline, value points, funding disclosure, and primary CTA fit cleanly above the fold on a 375px-wide phone.
- Added a mobile-only sticky bottom CTA bar with `"Send my scans"` and `"WhatsApp"`.
- Promoted the 6-step "How it works" journey directly below the hero, structuring every card with **When it happens**, **What your family receives**, and **What you need to do**.
- Added a simple two-column benchmark comparison summary above an expandable 3-hospital detail table, labeled rows clearly (`Hospital and surgeon fees`, `Flights and recovery stay (estimated)`), fixed the Bengaluru all-in subtotal label, and added the like-for-like comparison note and `Last updated: [DATE]`.
- Added the one-line reassurance above the intake form (`Only the details needed to prepare your estimate. Please don't send medical reports through this form.`) and the privacy policy link + WhatsApp scan note directly below `"Prepare WhatsApp Dossier"`.
- Updated `CandidFaqSection` to keep all 4 FAQ answers present in the DOM (`hidden={!isOpen}`) so all 4 render in prerendered HTML and expand smoothly on click/keyboard.
- Added `scroll-mt-20` / `scroll-mt-24` to every section anchor (`#the-math`, `#recovery-timeline`, `#hospital-quotes`, `#why-banyansutra`, `#how-we-get-paid`, `#request-estimate`, `#faq`), added fresh-load hash scrolling, and ensured `prefers-reduced-motion` disables smooth scrolling (`html.scroll-smooth`) and transitions.

### Config
- Updated `brand.whatsappNumber` to `"917814681855"` and `brand.whatsappDisplay` to `"+91 78146 81855"`, removing every instance of the old placeholder number.
- Computed surgical-bill ratio (`about one-ninth`, 11.6%), net difference (`$39,150`), and percentage saved (`84%`) dynamically via `computeProcedureMetrics()`.
- Replaced specific Bengaluru neighborhood hospital names (`Bannerghatta Rd`, `Hebbal`, `Whitefield`) with general areas (`South Bengaluru`, `North Bengaluru`, `East Bengaluru`) and removed surgeon years of experience.
- Replaced `"FAIR Health / CMS"` with `[SOURCE TO CONFIRM]` and added `dataAsOf: '[DATE]'`, `fxRate: '[RATE]'`, `fxSource: '[FX SOURCE TO CONFIRM]'`, and `visaRulesLastReviewed: '[DATE]'`.
- Derived Nairobi, Muscat, London (GMT/BST), US Eastern (EST/EDT), and US Pacific (PST/PDT) desk hours directly from IST in `computeRegionalDeskHours()`, with `Mon–Sat [CONFIRM]` flagged for owner verification.
- Qualified Visa/FRRO notes (`Check current government requirements. Processing times and registration rules change. Last reviewed: [DATE].`) and replaced fixed airport drive times with `"Typical off-peak drive times; traffic varies"`.

### SEO, Prerendering & Security
- Unified `meta description`, `og:description`, and `twitter:description` to one 148-character string.
- Completed `index.html` metadata with `canonical`, `og:url` (`https://[YOUR-DOMAIN]/`), `og:site_name`, `og:image` / `twitter:image` (`/og-image.png`, 1200×630 placeholder created), `twitter:title`, `theme-color` (`#FAF9F6`), and `/favicon.svg` exported from the banyan emblem.
- Trimmed Google Fonts to active weights only (`display=swap`).
- Added build-time React SSR prerendering (`src/entry-server.tsx`, `scripts/prerender.mjs`, `hydrateRoot` in `src/main.tsx`) so `dist/index.html` contains the full rendered page HTML.
- Hardened `vercel.json` with strict `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `Referrer-Policy: strict-origin-when-cross-origin`.

### Docs
- Created `docs/VALUE_PROPOSITION.md`, `docs/CONTENT_STYLE_GUIDE.md`, `docs/LAUNCH_CHECKLIST.md`, and `docs/CHANGELOG.md`.
- Updated `README.md`, `docs/PRIVACY_AND_MEDICAL_DATA_POLICY.md`, `docs/NON_CLINICAL_TERMS_AND_FIDUCIARY_CHARTER.md`, `docs/PATIENT_PRE_TRAVEL_CHECKLIST.md`, and `docs/HOSPITAL_ESTIMATE_REQUEST_TEMPLATE.md`.
