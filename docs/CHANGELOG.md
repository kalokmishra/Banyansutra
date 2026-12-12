# BanyanSutra — Changelog

## Latest — Ballpark Cost Estimates, Brand Artwork & Two-Factor Admin CMS

### Ballpark Cost Estimates Mode
- Updated `src/lib/contentSchema.ts`, `src/components/CostSection.tsx`, and `src/admin/AdminTabsPrimary.tsx` so `#cost` displays clearly labeled **indicative ballpark ranges** (`$30,000 to $50,000` US self-pay vs. `$3,000 to $5,500` Bengaluru hospital and surgeon fees, including implant — about `6% to 18%`) immediately without requiring source citations, dates, or an INR/USD exchange rate first.
- Never prints raw placeholders (`[SOURCE TO CONFIRM]`, `[DATE]`, `[RATE]`) on the public page; automatically upgrades each block to full source citations, dates, and FX rate details as soon as they are published via `/admin`.
- Updated `validateForPublish` so the owner can publish ballpark dollar ranges immediately while still blocking invalid ranges (`low > high`, non-integer dollars), FX rates outside `50–150` when provided, future dates, missing verified dates on accreditation entries, and placeholder WhatsApp numbers.

### Brand Emblem & Fine-Line Journey Icons
- Cropped and processed the custom BanyanSutra banyan-and-sutra emblem (`/public/images/brand/banyansutra-emblem.png`) and all six fine-line icons (`/public/images/icons/{support,estimates,surgeon,visa,arrival,recovery}.png`) with clean transparent backgrounds.
- Wired `BanyanSutraLogoMark` to the new emblem across the header, footer, advisor fallback card, and `/admin` pages, and updated `index.html` favicon and `apple-touch-icon` to match.
- Wired `StepIcon` and `JourneyAccentIcon` in `HowItWorksSection.tsx` so all three step cards and the post-decision travel note display the six matching line-art icons.

### Two-Factor Admin Dashboard (`/admin`) & Expanded Public Homepage
- Added password + TOTP two-factor `/admin` dashboard (never linked from the public homepage, `noindex` headers) backed by Vercel Serverless Functions (`/api/admin/*`), Node built-in `crypto` (scrypt `N=2^17` + HMAC-SHA256 signed cookies), single-use recovery codes, rate limiting, and 90-day IP-retained security audit logs.
- Added Vercel KV / Upstash Redis content storage with 10-version publish history & rollback, Vercel Blob photo uploads, and build-time `scripts/fetch-content.mjs` + SSR prerendering (`scripts/prerender.mjs`).
- Added CLI setup and rotation scripts (`scripts/admin-setup.mjs`, `scripts/admin-rotate.mjs`) and a Vitest suite (`tests/auth.test.ts`, `tests/content.test.ts`).
- Expanded the public homepage to seven focused sections (`#top`, `#how-it-works`, `#cost`, `#accreditation`, `#people`, `#faq`, `#start`):
  - `AccreditationSection.tsx`: Links directly to official NABH and JCI public verification lists and renders verified partner entries published via `/admin`.
  - `FaqSection.tsx`: Three expandable plain-language FAQs managed in `/admin`.
  - `StartSection.tsx`: Five-field intake form (`Procedure`, `Where you're writing from`, `Family members travelling with the patient`, `Preferred timeline`, `WhatsApp number`) with phone validation, `BS-BLR-2026-XXX` reference generation, and local WhatsApp handoff.

---

## Earlier Release — Editorial Redesign & Hero Polish

- Replaced the original 8-section homepage (~16,000 characters) with a calm, companionable editorial design (`#FAF9F6` cream canvas, Deep Banyan Green `#14532D`, warm terracotta accent `#B5562F`, `Newsreader` + `Plus Jakarta Sans` + `JetBrains Mono`).
- Standardized every WhatsApp CTA and intake handoff through `buildWhatsAppLink(message)` in `src/config/siteConfig.ts` targeting `+91 78146 81855` (`917814681855`).
- Added subtle fade-in (`heroFadeIn`) and soft hover shadow elevation to the hero image in `HeroSection.tsx`, disabled automatically under `prefers-reduced-motion: reduce`.
- Added mobile sticky `"Send my scans"` button that appears only after `#top` scrolls out of view.
- Hardened `vercel.json` with strict CSP, HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `Referrer-Policy`.
- Standardized non-clinical terminology across UI, legal modal, and `docs/` (`surgeon-issued travel clearance coordinated by the hospital`, direct payment to hospital, no fee to patients).
