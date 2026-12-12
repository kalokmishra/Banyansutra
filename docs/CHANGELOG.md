# BanyanSutra — Changelog

## Five-Screen Homepage Redesign & Hero Polish

### Structure & Copy
- Replaced the long 8-section homepage (~16,000 characters) with a focused five-screen experience (~2,900 characters) centered on one step: sending scans on WhatsApp.
- Rebuilt the homepage into five sections (`#top`, `#how-it-works`, `#cost`, `#people`, `#start`):
  - `HeroSection.tsx`: Warm natural-light Bengaluru photo, family-first heading, WhatsApp primary CTA (`Send my scans`), secondary link (`Ask a question on WhatsApp`), and subtle decorative banyan SVG motif.
  - `HowItWorksSection.tsx`: Three one-sentence cards (`Send your scans`, `Receive three written estimates`, `Talk to the surgeon first`) plus one post-decision logistics line.
  - `CostSection.tsx`: Single two-number comparison card (`$46,500` vs. `$5,400`), computed ratio (`about one-ninth`), plain-language funding disclosure, and keyboard-accessible `"See the details"` breakdown (`$7,350` all-in total).
  - `PeopleSection.tsx`: Alok's portrait (`/images/alok.jpg`), `[OWNER TO WRITE]` personal note placeholder, `"Message Alok on WhatsApp"` button, and zero fabricated testimonials.
  - `StartSection.tsx`: Simplified three-field intake form (`Procedure`, `Where you're writing from`, `WhatsApp number`) with digit/length phone validation, `BS-BLR-2026-XXX` reference generation, and WhatsApp handoff.
- Moved anonymized three-hospital reference tables out of `siteConfig.ts` into `src/config/benchmarkOptions.ts` (off the homepage).
- Standardized every WhatsApp CTA and form handoff through a single `buildWhatsAppLink(message)` helper in `src/config/siteConfig.ts`.
- Replaced `"fit-to-fly"` wording across UI, legal modal, and documentation with `"surgeon-issued travel clearance coordinated by the hospital"`.

### Visual Design, Motion & Accessibility
- Updated design tokens in `src/index.css` (`--bg: #FAF9F6`, `--ink: #111827`, `--green: #14532D`, `--sand: #E9DCC4`, `--accent: #B5562F`, `--muted: #5B6B63`), `20px` card radius, `999px` pill buttons, `2px solid var(--green)` `:focus-visible` outlines, and WCAG AA contrast across all surfaces.
- Added a smooth subtle fade-in transition (`heroFadeIn`, 800ms cubic-bezier with 6px upward settle) and a soft shadow hover elevation with gentle image scale (`1.015`) to the hero image in `HeroSection.tsx`, all disabled automatically under `prefers-reduced-motion: reduce`.
- Updated the mobile sticky bottom bar in `src/App.tsx` to show a single 52px `"Send my scans"` pill button only after `#top` scrolls out of view.
- Added warm Bengaluru editorial placeholder photos at `public/images/hero.jpg` and `public/images/alok.jpg`.

### Documentation
- Updated `README.md` and all `docs/` policies, checklists, style guide, and templates to match the five-screen homepage, three-field form, and non-clinical terminology.

---

## Earlier Release — Production Readiness, Prerendering & Security

- Set WhatsApp number to `+91 78146 81855` (`917814681855`), removing placeholder numbers.
- Added build-time React SSR prerendering (`src/entry-server.tsx`, `scripts/prerender.mjs`, `hydrateRoot` in `src/main.tsx`).
- Hardened `vercel.json` with strict CSP, HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `Referrer-Policy`.
- Added `/public/favicon.svg`, `/public/og-image.png`, and `index.html` canonical/OG/Twitter metadata placeholders.
