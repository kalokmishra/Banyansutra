# BanyanSutra — Patient Concierge Desk • Bengaluru

Single-page React + TypeScript + Vite web application for **BanyanSutra**, a non-clinical patient concierge desk in Bengaluru, India. It helps families abroad (East Africa, GCC/Middle East, UK, North America) and global NRIs compare written billing estimates from NABH/JCI-accredited hospitals in Bengaluru, arrange a 15-minute video call with the operating surgeon before booking a flight, and coordinate ground logistics.

## Setup & Commands

```bash
npm install
npm run dev      # Start Vite dev server on port 3000
npm run lint     # Run TypeScript check (tsc --noEmit)
npm run build    # Build client bundle + static SSR prerender of dist/index.html
```

## Project Structure

```text
├── index.html                           # Unified SEO/OG/Twitter metadata, favicon, trimmed Google Fonts
├── vercel.json                          # Vite build, SPA rewrites, CSP, HSTS & security headers
├── public/
│   ├── favicon.svg                      # Exported from BanyanSutra emblem
│   └── og-image.png                     # 1200x630 placeholder social card (replace before launch)
├── scripts/
│   └── prerender.mjs                    # Injects React SSR HTML into dist/index.html at build time
├── docs/
│   ├── VALUE_PROPOSITION.md
│   ├── CONTENT_STYLE_GUIDE.md
│   ├── LAUNCH_CHECKLIST.md
│   ├── CHANGELOG.md
│   ├── PRIVACY_AND_MEDICAL_DATA_POLICY.md
│   ├── NON_CLINICAL_TERMS_AND_FIDUCIARY_CHARTER.md
│   ├── PATIENT_PRE_TRAVEL_CHECKLIST.md
│   └── HOSPITAL_ESTIMATE_REQUEST_TEMPLATE.md
└── src/
    ├── config/siteConfig.ts             # Single source of truth for brand, WhatsApp, costs, journey, FAQs
    ├── components/                      # Modular UI sections & in-app legal document reader
    ├── entry-server.tsx                 # SSR render entry used by scripts/prerender.mjs
    ├── main.tsx                         # Hydrates prerendered HTML (falls back to createRoot in dev)
    └── App.tsx
```

## How to Edit `src/config/siteConfig.ts`

All key business settings live in `src/config/siteConfig.ts`:

- **WhatsApp contact:** `brand.whatsappNumber` (`"917814681855"`) and `brand.whatsappDisplay` (`"+91 78146 81855"`). Every WhatsApp CTA and the intake dossier handoff read from this config.
- **Hero headline options:** Three plain-language headline options are included in a comment near `ACTIVE_HERO_HEADLINE`.
- **Benchmarks & disclosures:** Fill in `BENCHMARK_META` (`dataAsOf`, `fxRate`, `fxSource`, `usBenchmarkSource`, `visaRulesLastReviewed`). All savings totals, percentages, and surgical-bill ratios are computed automatically by `computeProcedureMetrics()`.
- **Opening hours:** `computeRegionalDeskHours(8, 21)` computes Nairobi, Muscat, London, US Eastern, and US Pacific hours directly from IST. Confirm `brand.deskDays` (`Mon–Sat [CONFIRM]`).
- **Hospital clusters, journey steps, intake fields, and FAQs:** Edit `sampleQuotesByProcedure`, `journeySteps`, `intakeForm`, and `faqs`.

## Deployment on Vercel

1. Push changes to your GitHub `main` branch.
2. Vercel automatically reads `vercel.json` (`framework: vite`, `buildCommand: npm run build`, `outputDirectory: dist`) and applies CSP, HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `Referrer-Policy` headers.
3. The build prerenders `/` into `dist/index.html` so search crawlers and link-preview bots read the headline, value points, hospital table, FAQs, and footer without executing JavaScript.

## Before Going Live Checklist

See `docs/LAUNCH_CHECKLIST.md` for the complete sign-off list. At minimum, verify:

- [ ] Test WhatsApp send & receive on `+91 78146 81855`.
- [ ] Replace `https://[YOUR-DOMAIN]` in `index.html` (`canonical`, `og:url`, `og:image`, `twitter:image`).
- [ ] Replace placeholder `/public/og-image.png` with final 1200×630 branded card and test in WhatsApp & LinkedIn debuggers.
- [ ] Fill in `[DATE]`, `[RATE]`, `[FX SOURCE TO CONFIRM]`, and `[SOURCE TO CONFIRM]` in `src/config/siteConfig.ts`.
- [ ] Confirm staffed days (`Mon–Sat [CONFIRM]`) and review funding disclosure wording with legal counsel.
- [ ] Verify Visa and FRRO rules on official Indian government portals and record the review date.
