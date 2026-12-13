# BanyanSutra — Core Value Proposition & Claim Status

**Official Brand Line:** `BanyanSutra — Treatment in India, Planned For You`  
**Healing Positioning:** `We don't just plan treatment. We plan your healing — so you return home stronger than you left.`

This document lists every core value point presented on the BanyanSutra homepage in plain language, along with the basis for each claim and the owner's verification status before launch.

| # | Core Value Point (Plain Language) | Source / Basis | Owner Status |
|---|---|---|---|
| 1 | **Banyan Planning (Free to You) + Optional Banyan Presence (From ₹35,000):** **Banyan Planning** costs ₹0 to your family—partner hospitals pay BanyanSutra a facilitation fee from their international outreach budgets, and you pay the hospital directly. Families travelling from abroad with no one in Bengaluru can optionally add **Banyan Presence** (from ₹35,000 for up to 7 days) for in-person accompaniment from airport pickup to hospital admission, discharge, airport drop-off, and 30 days of WhatsApp follow-up. Full tier pricing, actual-cost exclusions (cabs/stay/hospital bill with receipts and no markup), and ending boundaries live inside the Presence details modal. | Partner hospital international outreach fee agreements & BanyanSutra optional in-person concierge fee schedule | `[TO CONFIRM]` (Confirm signed partner agreements, toggle `writtenPricingConfirmed` in `/admin` once confirmed, and complete legal review of funding & optional Presence terms) |
| 2 | **Direct payment to hospital:** You pay the hospital directly at its international billing desk. BanyanSutra never collects, holds, or routes surgical deposits or hospital bills. | BanyanSutra operating policy | Confirmed (Operating rule; enforce in all staff and partner communications) |
| 3 | **Indicative ballpark ranges up front, written hospital estimates in 24–48 hours:** Visitors can see clearly labeled ballpark cost ranges on `#cost` right away, then share scans on WhatsApp to receive written estimates directly from NABH / JCI-accredited Bengaluru hospital billing desks within 24–48 hours. | Indicative planning ranges (upgradable to sourced benchmarks in `/admin`) + partner hospital international billing desk turnaround | `[TO CONFIRM]` (Confirm 24–48 hr turnaround across partner hospitals; optionally add verified benchmark sources & FX rate in `/admin`) |
| 4 | **Accredited Bengaluru hospitals — no invented public lists:** Hospital estimates come from NABH / JCI-accredited Bengaluru hospitals, and accreditation can be checked directly on official NABH and JCI public directories. Specific hospital names and surgeon profiles are shared in personal written estimates and are not published publicly until a formal partnership is confirmed. | Official NABH (`nabh.co`) and JCI (`jointcommissioninternational.org`) public directories | Confirmed (Registry links live; upload `hospital_logos` and verified partner entries in `/admin` only after formal partnerships are signed) |
| 5 | **Speak with the operating surgeon before booking a flight:** Arrange a video call with the operating surgeon, with family members abroad on the call where the hospital allows it, before deciding whether to travel. | Partner hospital tele-consult scheduling workflow | `[TO CONFIRM]` (Confirm video consult duration and multi-party call availability with partner surgeons) |
| 6 | **Personal point of contact in Bengaluru (Meet Alok):** One named coordinator in Bengaluru collects scans, requests written hospital estimates, and stays on WhatsApp with the family in English until they fly home—not a call centre. | BanyanSutra operating model | Confirmed (Editable via **Meet Alok** tab in `/admin`) |
| 7 | **Healing, Not Just Treatment (Step 4 & post-discharge support):** Support continues after surgery—airport pickup, hospital admission help, nearby stay coordination for family, physiotherapy and post-discharge recovery logistics, help collecting discharge summary and medicines, and a follow-up call after returning home. | Local Bengaluru ground logistics & post-discharge coordination workflow | `[TO CONFIRM]` (Confirm local stay, transport, and physiotherapy coordination partners before launch; verify visa & FRRO guidance) |

## Form Procedure Options (From `src/config/siteConfig.ts`)

- Total knee replacement
- Partial knee replacement
- Hip replacement
- Spine
- Other (I will explain)

## Non-Clinical Boundary

BanyanSutra is a non-clinical concierge desk in Bengaluru. We do not provide medical advice, diagnosis, clinical clearance, or treatment. We never handle patient funds. Clinical evaluations, billing, and surgeon-issued travel clearance coordinated by the hospital are delivered exclusively by licensed physicians at accredited partner hospitals.
