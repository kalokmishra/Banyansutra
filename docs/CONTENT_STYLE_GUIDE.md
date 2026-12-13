# BanyanSutra — Content Style Guide

## 1. Official Brand Line & Capitalisation

- **Brand name:** Always write **`BanyanSutra`** (capital `B`, capital `S`, no space).
- **Primary brand line:** `BanyanSutra — Treatment in India, Planned For You`
- **Healing line:** `We don't just plan treatment. We plan your healing so you return home stronger than you left.`

## 2. Audience & Simple-English Standard

Write for two primary readers:
1. A worried adult child abroad (in Kenya, East Africa, the UK, GCC, or North America) arranging treatment for an aging parent in India.
2. An international traveler reading English as a second language.

**Simple-English test:** If a 12-year-old in Nairobi cannot immediately understand a word, do not use it.
- Keep sentences short (ideally 10–16 words).
- One clear idea per paragraph or block.
- Address the reader directly as **"you"** and **"your family"** rather than referring to them as "patients" in headings or buttons (use "patient" only where a legal or visa term requires it).
- Present the journey in the exact 4-step chronological order the family experiences:
  1. Send your scans
  2. Receive written estimates
  3. Talk to the surgeon first
  4. Arrive, heal, and fly home with support

## 3. Tone Rules

- **Warm, calm, companionable, and non-pressuring.** Never rush a family into booking flights or surgery.
- **Healing-centered without medical promises.** Focus on practical support after hospital stay (quiet stay, familiar food, physiotherapy, nearby stay for family, hospital papers after treatment & medicines, check-in after you go home)—never claim "guaranteed recovery" or medical outcomes.
- **Factual, never combative.** Explain our process clearly instead of attacking competitors or brokers.
- **Transparent about fees and optional in-person support.** State plainly: **Planning is free. If you choose Banyan Presence, you pay BanyanSutra ₹35,000. You pay hospital directly. We do not take commission from hospitals.**
- **Strictly non-medical.** BanyanSutra is a planning help desk. We are not doctors. We do not give medical advice, diagnosis, or treatment. Doctors and hospitals decide treatment and billing. Never promise prices, recovery times, or outcomes.
- **Approved core phrasing:** Always use `written estimate from hospital`, `after treatment`, `care after treatment`, `NABH / JCI-approved`, `example only`, and `your hospital gives your exact price in writing`. Never use promotional market-size claims, fictional patient names, or outcome promises.

## 4. Approved vs. Banned Phrases

| Avoid / Banned | Use Instead | Why |
|---|---|---|
| US-slang rough-estimate jargon (e.g., sports-idiom estimate labels) | `Price Estimates` / `What it costs your family` | Everyday international English understood outside the US. |
| `Facilitation fee` | `Hospital pays us` | Clear and simple without corporate jargon. |
| `Non-clinical concierge desk` / `concierge` | `Planning help desk` | Immediately clear to international families. |
| `Accredited` | `Approved` (e.g., `NABH / JCI-approved hospitals`) | Simpler word with the exact same practical meaning. |
| `Discharge summary` / `after discharge` / `post-discharge` | `Hospital papers after treatment` / `after treatment` / `care after treatment` | Plain everyday phrasing understood by international families. |
| `Attendant` | `Family member travelling with you` | Warm, natural English (only keep "Medical Attendant Visa" for the official Indian visa name). |
| `Follow-up` | `Check-in after you go home` | Warmer and easier to understand. |
| `Procedure` (in public form labels) | `Treatment` (`"What treatment do you need?"`) | Simpler word for everyday families. |
| `Pre-Travel Checklist` | `Before You Travel Checklist` | Simpler everyday English. |
| `unedited` (standalone jargon) | `Each estimate is issued in writing by the hospital.` | Explains clearly who creates the document without awkward jargon. |
| `zero escrow` / `ZERO ESCROW POLICY` | `You pay the hospital directly` / `We never handle patient funds` | Plain English understood immediately by families worldwide. |
| `guaranteed`, `guaranteed recovery`, `100% safe`, `we'll handle everything` | `typically`, `subject to surgeon review`, `arranged after you decide`, `we plan your stay after treatment` | Never guarantee medical outcomes, recovery speed, final bills, or visa approval. |
| `best`, `world-class`, `premier`, `cutting-edge`, `seamless`, `holistic` | Concrete facts (`within 24–48 hours`, `FDA-approved implant`, `A video call`) | Eliminates marketing hype and generic buzzwords. |
| `fit-to-fly clearance`, `clinical clearance` | `travel approval from your doctor` | Makes clear BanyanSutra never gives medical advice or clearance. |
| `My time`, `My presence`, `My fee for being there` | `I'll be there with you`, `A familiar face with you in Bengaluru`, `I'll walk with you, from airport to discharge` | Avoids cold or transactional wording when describing optional in-person support. |
| `dental scan`, `15-minute video call`, `three Bengaluru hospitals` | `MRI, X-ray, or reports`, `A video call`, `Bengaluru hospitals` | Keeps descriptions accurate and unrestrictive. |

## 5. Price Estimates, Hospital Names & Verified Sources

- **Never invent hospital names, doctor names, logos, citations, dates, or testimonials:** Until formal hospital partnerships are signed, leave `hospital_logos` empty (the logo row stays hidden). Keep only the clean single paragraph in `"Where estimates come from"`.
- **Price Estimates must be simple and clear:** Show `"What it costs your family"` (`#cost`, positioned between Healing and Pricing) with `"Treatment in Bengaluru usually costs much less than in the US or UK. Here are simple examples."` Avoid confusing percentage ratios (`6% to 18%`).
- **Upgrade automatically when verified:** Once confirmed source names, non-future dates (`YYYY-MM-DD`), and an INR/USD exchange rate are entered and published in `/admin`, display the source attribution and update date directly beside each range.
- **Never render raw placeholders publicly:** Internal placeholders (`[DATE]`, `[RATE]`, `[SOURCE TO CONFIRM]`) must never appear on the live homepage.
- **Keep Presence fee breakdowns inside the details modal:** Never display detailed tier tables, extra-day rates, cab fare examples, payment terms, or service-ending clauses directly on the main homepage cards—keep them neatly organized inside the `"Banyan Presence — Full Details"` modal/bottom sheet, while the collapsed homepage rows show only `"Banyan Planning — Best for families who already have someone in Bengaluru."` and `"Banyan Presence — Recommended for families coming from abroad with no one in Bengaluru."`.
