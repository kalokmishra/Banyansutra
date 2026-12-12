# BanyanSutra — Patient Concierge Desk, Bengaluru

Single-page React + TypeScript + Vite web application for **BanyanSutra**, a non-clinical patient concierge desk in Bengaluru, India. It helps families abroad (East Africa, GCC, UK, North America) and NRIs caring for parents in India receive written estimates from three Bengaluru hospitals within 24–48 hours and speak with the operating surgeon before booking a flight.

## Setup & Commands

```bash
npm install
npm run dev      # Start Vite dev server on port 3000
npm run lint     # Run TypeScript check (tsc --noEmit)
npm run build    # Build client bundle + static SSR prerender of dist/index.html
```

## Project Structure

```text
├── index.html                           # SEO/OG/Twitter metadata, favicon, trimmed Google Fonts
├── vercel.json                          # Vite build, SPA rewrites, CSP, HSTS & security headers
├── public/
│   ├── favicon.svg                      # Exported BanyanSutra banyan emblem
│   ├── og-image.png                     # 1200x630 placeholder social card (replace before launch)
│   └── images/
│       ├── hero.jpg                     # Hero scene placeholder photo (replace with real photo)
│       └── alok.jpg                     # Alok portrait placeholder photo (replace with real photo)
├── scripts/
│   └── prerender.mjs                    # Injects React SSR HTML into dist/index.html at build time
├── docs/
│   ├── CHANGELOG.md
│   ├── CONTENT_STYLE_GUIDE.md
│   ├── HOSPITAL_ESTIMATE_REQUEST_TEMPLATE.md
│   ├── LAUNCH_CHECKLIST.md
│   ├── NON_CLINICAL_TERMS_AND_FIDUCIARY_CHARTER.md
│   ├── PATIENT_PRE_TRAVEL_CHECKLIST.md
│   ├── PRIVACY_AND_MEDICAL_DATA_POLICY.md
│   └── VALUE_PROPOSITION.md
└── src/
    ├── config/
    │   ├── siteConfig.ts                # Single source of truth for copy, WhatsApp helper, cost ratio
    │   └── benchmarkOptions.ts          # Anonymized 3-hospital reference tables (off homepage)
    ├── components/
    │   ├── TopUtilityAndHeader.tsx      # Minimal sticky header
    │   ├── HeroSection.tsx              # Screen 1 (#top) — Hero + smooth fade-in / hover photo
    │   ├── HowItWorksSection.tsx        # Screen 2 (#how-it-works) — Three steps, one at a time
    │   ├── CostSection.tsx              # Screen 3 (#cost) — Cost card, ratio, funding, details
    │   ├── PeopleSection.tsx            # Screen 4 (#people) — Alok portrait & note
    │   ├── StartSection.tsx             # Screen 5 (#start) — Three-field WhatsApp handoff form
    │   ├── EditorialFooter.tsx          # Minimal footer & non-clinical disclaimer
    │   ├── LegalDocumentModal.tsx       # In-app reader for Privacy, Charter, and Checklist
    │   └── BanyanSutraIcons.tsx         # Brand emblem, subtle hero banyan motif, 3 step icons
    ├── entry-server.tsx                 # SSR render entry used by scripts/prerender.mjs
    ├── main.tsx                         # Hydrates prerendered HTML (falls back to createRoot in dev)
    └── App.tsx                          # Five-screen layout + scroll-triggered mobile sticky bar
```

## How to Edit `src/config/siteConfig.ts`

All homepage copy, cost numbers, and WhatsApp links live in `src/config/siteConfig.ts`:

- **WhatsApp links:** Update `brand.whatsappNumber` (`"917814681855"`) and `brand.whatsappDisplay` (`"+91 78146 81855"`). Every WhatsApp button and form handoff uses `buildWhatsAppLink(message)`.
- **Cost comparison:** Update `US_BENCHMARK`, `BENGALURU_SURGICAL_FEE`, `FLIGHTS_AND_STAY`, `dataAsOf` (`[DATE]`), `fxRate` (`[RATE]`), and `usSource` (`[SOURCE TO CONFIRM]`). The all-in total and ratio phrase (`about one-ninth`) are computed automatically by `computeRatioPhrase()`.
- **Alok's personal note:** Replace `people.note` (`[OWNER TO WRITE]`) with Alok's own words before launch.
- **Hospital benchmark tables:** Anonymized three-hospital reference tables live in `src/config/benchmarkOptions.ts` for future detail views and are not rendered on the homepage.

## Deployment on Vercel

1. Push changes to your GitHub `main` branch.
2. Vercel runs `npm run build` (`vite build && vite build --ssr src/entry-server.tsx --outDir dist-ssr && node scripts/prerender.mjs`) and applies the security headers in `vercel.json`.
3. `dist/index.html` is statically prerendered so crawlers and link previews read all five screens without executing JavaScript.

## Before Going Live Checklist

See `docs/LAUNCH_CHECKLIST.md` for the complete sign-off list. At minimum:

- [ ] Test WhatsApp send & receive on `+91 78146 81855` from iOS, Android, and desktop.
- [ ] Replace `https://[YOUR-DOMAIN]` in `index.html` (`canonical`, `og:url`, `og:image`, `twitter:image`).
- [ ] Replace placeholder images in `public/images/hero.jpg`, `public/images/alok.jpg`, and `public/og-image.png`.
- [ ] Replace `[OWNER TO WRITE]`, `[DATE]`, `[RATE]`, and `[SOURCE TO CONFIRM]` in `src/config/siteConfig.ts`, and `[TO CONFIRM]` retention period in `src/components/LegalDocumentModal.tsx` and `docs/PRIVACY_AND_MEDICAL_DATA_POLICY.md`.
- [ ] Review funding disclosure and non-clinical terms with legal counsel.
