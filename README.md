# BanyanSutra — Treatment in India, Planned For You

Single-page React + TypeScript + Vite web application for BanyanSutra (Planning Help Desk, Bengaluru) with a passcode-protected admin dashboard (`/admin`) backed by Vercel Serverless Functions (`/api/admin/*`), Vercel KV (or Upstash Redis), and Vercel Blob.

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
| `BLOB_READ_WRITE_TOKEN` | Vercel Storage → **Blob** (for uploading hero, advisor, Alok profile, healing banner, and hospital logo images) |

No setup script or authenticator app is needed—set `ADMIN_PASSCODE` directly in Vercel, redeploy once, and sign in at `/admin`.

---

## 3. Public Homepage Structure

1. **Hero (`#top`)** — Brand tagline (`"BanyanSutra — Treatment in India, Planned For You"`), italic healing line (`"We don't just plan treatment. We plan your healing so you return home stronger than you left."`), family-focused supporting copy (`"Send your parent's scans..."`), WhatsApp CTAs, `"Planning is free to you. You pay the hospital directly."`, `"No waiting list. Send scans. In 24-48 hours, written estimates."`, NABH / JCI-approved hospitals line with external verification links to the official NABH and JCI public lists, and hero visual.
2. **Why families trust us (`#why-families-trust-us`)** — 4 numbered trust points directly under Hero before Journey (Approved hospitals only, Talk to surgeon first, Written estimate from hospital, One person with you).
3. **Your journey in 4 steps (`#how-it-works`)** — Steps 1–3 (custom fine-line medical scan / itemized report SVG on Step 01, `"Share your parent's MRI, X-ray, or reports..."`, written estimates issued by Bengaluru hospitals, video call with the surgeon) plus Step 4 (`"Arrive, heal, and fly home with support"`) with 5 Admin-editable bullets.
4. **Where estimates come from (`#hospitals`)** — Explains NABH / JCI-approved Bengaluru hospitals without inventing hospital names; optionally displays grayscale partner hospital logos once uploaded in `/admin`.
5. **Healing, Not Just Treatment (`#healing`)** — Centered heading, optional wide banner image, and 3 recovery & family support cards (stay after treatment, familiar food, nearby stay, hospital papers after treatment, and check-in after you go home) editable from `/admin`.
6. **What it costs your family — Price Estimates (`#cost`)** — Placed between Healing and Pricing; shows simple price examples, the **"What it really costs — all-in example: Total Knee Replacement"** breakdown (`~$5,000 - $7,500`), and the `"See the details"` comparison note (`"US figure excludes care after treatment, travel, and rehab. Compare like with like."`).
7. **FAQ (`#faq`)** — 3 expandable plain-English questions managed in `/admin`.
8. **Meet Alok (`#meet-alok` & `#people`)** — Responsive trust card with circular 120px photo (or `"A"` fallback) and family-first bio including daily hospital updates for your parent, plus direct WhatsApp CTA.
9. **How BanyanSutra supports your family (`#pricing`)** — Smooth CSS-animated collapsible 2-card accordion (**Banyan Planning** — Free to you; **Banyan Presence** — Optional from ₹35,000 with 7 companion-care & daily family-update bullets), followed directly by the **"How we earn"** (Option A — no hospital commission) and **"How you pay hospital"** boxes. Clicking **"See Details & Add Presence"** smoothly scrolls to `#start` and checks the Banyan Presence checkbox automatically, while **"View full fee details"** opens the breakdown modal / mobile bottom sheet.
10. **Before you travel checklist (`#before-you-travel`)** — Displays **If something goes wrong after treatment**, **What if hospital says I cannot have surgery?**, and **After you go home** directly on the page (and inside the footer Checklist modal).
11. **Send my scans (`#start`)** — Streamlined intake form (`"What treatment do you need?"`, `WhatsApp number` with Kenya/UK country-code placeholder, and optional **"Include Banyan Presence (on-ground Bengaluru support from ₹35,000)"** checkbox) plus the explicit WhatsApp scan privacy & deletion promise, privacy link, and plain-English non-medical disclaimer. The sticky mobile `"Send my scans"` bar hides automatically while `#pricing` or `#start` is in view and is hidden in print/PDF output.

---

## 4. Owner Pre-Launch Checklist

- [ ] Add `ADMIN_PASSCODE`, KV/Upstash credentials, `BLOB_READ_WRITE_TOKEN`, and `VERCEL_DEPLOY_HOOK_URL` as Sensitive env vars in Vercel.
- [ ] Replace `https://[YOUR-DOMAIN]` in `index.html` (`canonical`, `og:url`, `og:image`, `twitter:image`).
- [ ] Upload Alok's portrait (`Meet Alok` tab), hero/advisor photos (`Photos` tab), optional healing banner (`Healing section` tab), and replace `/public/og-image.png` (1200×630).
- [ ] Upload hospital logos in `Where estimates come from` only once formal hospital partnerships are signed.
- [ ] Test WhatsApp links (`+91 78146 81855`) and the 2-field `#start` form on iOS, Android, and desktop.
- [ ] Confirm inquiry record retention period (`[TO CONFIRM]`) in `docs/PRIVACY_AND_MEDICAL_DATA_POLICY.md` and `src/components/LegalDocumentModal.tsx`.
- [ ] Review funding disclosure and non-medical terms with legal counsel.

Full launch verification steps live in `docs/LAUNCH_CHECKLIST.md`.

---

## 5. How to Publish, Revert, or Change Your Passcode

1. Visit `/admin` (never linked from the public homepage and marked `noindex`).
2. Enter your `ADMIN_PASSCODE` and click **Sign in**.
3. Edit any of the 15 tabs and click **Save draft**.
4. Open **Publish & history**, review the changed sections, and click **Publish to live site** → **Confirm publish**.
   - **Indicative vs. sourced price estimates:** You can publish numeric price examples right away (they render on `#cost` clearly labeled as indicative price estimates, with no placeholder strings shown). Whenever you add verified source names, non-future dates, and an INR/USD exchange rate (50–150), the homepage upgrades automatically to display full citations and FX details.
   - Once accepted, Vercel triggers `VERCEL_DEPLOY_HOOK_URL`, runs `scripts/fetch-content.mjs`, and prerenders the updated static HTML in about a minute.
5. **To revert:** In **Publish & history**, pick any of the last 10 published versions and click **Revert** → **Confirm revert**.
6. **To change your passcode:** Update `ADMIN_PASSCODE` in **Vercel → Settings → Environment Variables**, trigger a redeploy, and click **Sign out all sessions** in `/admin`.

For a full tab-by-tab owner handbook, see `docs/ADMIN_OPERATIONS_GUIDE.md`.

---

## 6. Documentation Index

| Document | Purpose |
|---|---|
| `docs/ADMIN_OPERATIONS_GUIDE.md` | Setting up Vercel secrets, signing into `/admin`, managing all 15 tabs, uploading images, publishing, and rolling back |
| `docs/LAUNCH_CHECKLIST.md` | End-to-end pre-launch verification checklist |
| `docs/CHANGELOG.md` | Record of product, brand, content, and security changes |
| `docs/CONTENT_STYLE_GUIDE.md` | Brand capitalisation, tone, simple-English rules, approved/banned phrases, and Price Estimates guidelines |
| `docs/VALUE_PROPOSITION.md` | Core value points, covered treatments, and owner verification status |
| `docs/PRIVACY_AND_MEDICAL_DATA_POLICY.md` | Public privacy, WhatsApp scan handling, web fonts, and 90-day admin log retention (`BS-DOC-01`) |
| `docs/NON_CLINICAL_TERMS_AND_FIDUCIARY_CHARTER.md` | Non-medical boundary, how fees work, and direct-payment terms (`BS-DOC-02`) |
| `docs/PATIENT_PRE_TRAVEL_CHECKLIST.md` | Family Before You Travel Checklist for scans, visas, banking, BLR arrival, and hospital papers (`BS-DOC-03`) |
| `docs/HOSPITAL_ESTIMATE_REQUEST_TEMPLATE.md` | Standardized brief sent to partner hospital international billing desks (`BS-OPS-01`) |
