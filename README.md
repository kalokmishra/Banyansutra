# BanyanSutra — Patient Concierge Desk, Bengaluru

Single-page React + TypeScript + Vite web application with a passcode-protected admin dashboard (`/admin`) backed by Vercel Serverless Functions (`/api/admin/*`), Vercel KV (or Upstash Redis), and Vercel Blob.

---

## 1. Local Setup

```bash
npm install
npm run dev      # Start Vite dev server on port 3000
npm run lint     # TypeScript type-check (tsc --noEmit)
npm test         # Run Vitest unit & security test suite
npm run build    # Fetch published content -> build client & SSR -> prerender dist/index.html
```

To test `/api/admin/*` routes locally alongside Vite, run `vercel dev` with your local environment variables pulled via `vercel env pull` (never commit `.env` files).

---

## 2. Environment Variables (Set in Vercel)

Create these in **Vercel Project Settings → Environment Variables** and mark every one as **Sensitive**. Never prefix any of them with `VITE_`, and never commit real values to Git.

| Variable | Where to get it |
|---|---|
| `ADMIN_PASSCODE` | Any strong passcode you choose for signing into `/admin` |
| `VERCEL_DEPLOY_HOOK_URL` | Vercel Project → **Settings → Git → Deploy Hooks** (branch `main`) |
| `KV_REST_API_URL` & `KV_REST_API_TOKEN` | Vercel Storage → **KV** *(or `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN` from Upstash Redis)* |
| `BLOB_READ_WRITE_TOKEN` | Vercel Storage → **Blob** (for uploading hero & advisor photos) |

No setup script or authenticator app is needed—set `ADMIN_PASSCODE` directly in Vercel, redeploy once, and sign in at `/admin`.

---

## 3. Owner Pre-Launch Checklist

- [ ] Add `ADMIN_PASSCODE`, KV/Upstash credentials, `BLOB_READ_WRITE_TOKEN`, and `VERCEL_DEPLOY_HOOK_URL` as Sensitive env vars in Vercel.
- [ ] Replace `https://[YOUR-DOMAIN]` in `index.html` (`canonical`, `og:url`, `og:image`, `twitter:image`).
- [ ] Replace `/public/og-image.png` (1200×630) and `/public/images/hero-placeholder.jpg` (or upload real hero & advisor photos via `/admin`).
- [ ] Review the clearly labeled ballpark cost estimates on `#cost`, and sign into `/admin` whenever ready to edit ranges or add verified sources, dates, exchange rate, and NABH/JCI partner hospital entries.
- [ ] Test WhatsApp links (`+91 78146 81855`) on iOS, Android, and desktop.
- [ ] Confirm inquiry record retention period (`[TO CONFIRM]`) in `docs/PRIVACY_AND_MEDICAL_DATA_POLICY.md` and `src/components/LegalDocumentModal.tsx`.
- [ ] Review funding disclosure and non-clinical terms with legal counsel.

Full launch verification steps live in `docs/LAUNCH_CHECKLIST.md`.

---

## 4. How to Publish, Revert, or Change Your Passcode

1. Visit `/admin` (never linked from the public homepage and marked `noindex`).
2. Enter your `ADMIN_PASSCODE` and click **Sign in**.
3. Edit any tab and click **Save draft**.
4. Open **Publish & history**, review the changed sections, and click **Publish to live site** → **Confirm publish**.
   - **Ballpark vs. sourced cost figures:** You can publish numeric ballpark ranges right away (they render on `#cost` clearly labeled as indicative ballpark estimates, with no placeholder strings shown). Whenever you add verified source names, non-future dates, and an INR/USD exchange rate (50–150), the homepage upgrades automatically to display full citations and FX details.
   - Once accepted, Vercel triggers `VERCEL_DEPLOY_HOOK_URL`, runs `scripts/fetch-content.mjs`, and prerenders the updated static HTML in about a minute.
5. **To revert:** In **Publish & history**, pick any of the last 10 published versions and click **Revert** → **Confirm revert**.
6. **To change your passcode:** Update `ADMIN_PASSCODE` in **Vercel → Settings → Environment Variables**, trigger a redeploy, and click **Sign out all sessions** in `/admin`.

For a full tab-by-tab owner handbook, see `docs/ADMIN_OPERATIONS_GUIDE.md`.

---

## 5. Documentation Index

| Document | Purpose |
|---|---|
| `docs/ADMIN_OPERATIONS_GUIDE.md` | Setting up Vercel secrets, signing into `/admin`, managing tabs, publishing, and rolling back |
| `docs/LAUNCH_CHECKLIST.md` | End-to-end pre-launch verification checklist |
| `docs/CHANGELOG.md` | Record of product, design, and security changes |
| `docs/CONTENT_STYLE_GUIDE.md` | Tone, plain-English rules, approved/banned phrases, and ballpark vs. sourced pricing guidelines |
| `docs/VALUE_PROPOSITION.md` | Core claims, covered procedures, and owner verification status |
| `docs/PRIVACY_AND_MEDICAL_DATA_POLICY.md` | Public privacy, WhatsApp scan handling, web fonts, and 90-day admin log retention (`BS-DOC-01`) |
| `docs/NON_CLINICAL_TERMS_AND_FIDUCIARY_CHARTER.md` | Non-clinical boundary, hospital-funded facilitation disclosure, and direct-payment terms (`BS-DOC-02`) |
| `docs/PATIENT_PRE_TRAVEL_CHECKLIST.md` | Family readiness guide for scans, visas, banking, BLR arrival, and discharge records (`BS-DOC-03`) |
| `docs/HOSPITAL_ESTIMATE_REQUEST_TEMPLATE.md` | Standardized brief sent to partner hospital international billing desks (`BS-OPS-01`) |

