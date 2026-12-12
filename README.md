# BanyanSutra — Independent Patient Concierge • Bengaluru

Editorial single-page web application for **BanyanSutra**, an independent, non-clinical patient concierge and advocacy desk in Bengaluru helping international patients (East Africa, GCC/Middle East, UK, North America) and global NRIs compare unedited hospital billing desk estimates from NABH/JCI Bengaluru hospitals.

## Core Principles Built Into the App

- **₹0 Patient Fee:** Funded through partner hospital international outreach budgets, with 1:1 walk-in rate parity.
- **Direct Payment to Hospital:** Patients never wire clinical deposits to BanyanSutra; all payments settle directly at the hospital's official international billing desk.
- **Unedited 24–48 Hour Estimates:** Side-by-side comparison of anonymized real-case Bengaluru benchmarks across Knee Replacement, Full-Mouth Dental Implants, IVF Cycle, and Cardiac CABG, with toggleable inclusions and exclusions.
- **WhatsApp Case Dossier Handoff:** Structured intake capturing Procedure Category, Patient Location, Companion Count, and Preferred Timeline, generating a reference ID (`BS-BLR-2026-XXX`) and a pre-filled WhatsApp handoff to Alok at BanyanSutra Bengaluru.

## Project Structure

```text
├── index.html                           # Fonts (Newsreader, Plus Jakarta Sans, JetBrains Mono) & metadata
├── vercel.json                          # Vercel Vite build, SPA rewrites & security headers
├── docs/
│   ├── PRIVACY_AND_MEDICAL_DATA_POLICY.md
│   ├── NON_CLINICAL_TERMS_AND_FIDUCIARY_CHARTER.md
│   ├── PATIENT_PRE_TRAVEL_CHECKLIST.md
│   └── HOSPITAL_ESTIMATE_REQUEST_TEMPLATE.md
└── src/
    ├── config/siteConfig.ts             # Single source of truth for brand, WhatsApp number, costs & copy
    ├── components/
    │   ├── BanyanSutraIcons.tsx         # Custom inline SVG brand emblem & 6 journey icons
    │   ├── TopUtilityAndHeader.tsx
    │   ├── HeroArbitrageSection.tsx
    │   ├── SampleQuotesSection.tsx
    │   ├── FiduciaryManifestoSection.tsx
    │   ├── RecoveryTimelineSection.tsx
    │   ├── IntakeDossierSection.tsx
    │   ├── CandidFaqSection.tsx
    │   ├── LegalDocumentModal.tsx       # In-app reader for Privacy, Fiduciary Charter & Pre-Travel Checklist
    │   └── EditorialFooter.tsx
    └── App.tsx
```

## Updating Brand, WhatsApp Number & Benchmarks

Edit `src/config/siteConfig.ts` to update:

- `brand.whatsappNumber` (international format without `+`, e.g., `9198XXXXXXXX`) and `brand.whatsappDisplay`
- `brand.advisorName`, `brand.officeLocation`, and `brand.deskHours`
- `procedures` (US benchmark vs. Bengaluru hospital and travel/recovery stay figures)
- `sampleQuotesByProcedure` (anonymized Bengaluru hospital cluster benchmarks)
- `journeySteps`, `intakeForm`, and `faqs`

## Local Development

```bash
npm install
npm run dev
```

## Type-Checking & Production Build

```bash
npm run lint
npm run build
```

## Deploying to Vercel

1. Connect the repository in Vercel.
2. Vercel reads `vercel.json` automatically (`vite` framework, `npm run build`, output directory `dist`).
3. Replace the placeholder WhatsApp number (`919999999999`) in `src/config/siteConfig.ts` before publishing to live traffic.
