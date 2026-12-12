# BanyanSutra — Core Value Proposition & Claim Status

This document lists every core value point presented on the BanyanSutra homepage in plain language, along with the basis for each claim and the owner's verification status before launch.

| # | Core Value Point (Plain Language) | Source / Basis | Owner Status |
|---|---|---|---|
| 1 | **No fee to you:** Partner hospitals pay BanyanSutra a facilitation fee from their international outreach budgets. You pay nothing to BanyanSutra. Walk-in rate parity wording (`"same price you would pay walking in"`) is shown only when `writtenPricingConfirmed` is confirmed in `/admin`; otherwise visitors are invited to request the hospital's written pricing policy. | Partner hospital international outreach fee agreements & hospital written pricing policies | `[TO CONFIRM]` (Confirm signed partner agreements, toggle `writtenPricingConfirmed` in `/admin` once confirmed, and complete legal review of funding disclosure) |
| 2 | **Direct payment to hospital:** You pay the hospital directly at its international billing desk. BanyanSutra never collects, holds, or routes patient funds. | BanyanSutra operating policy | Confirmed (Operating rule; enforce in all staff and partner communications) |
| 3 | **Indicative ballpark ranges up front, written hospital estimates in 24–48 hours:** Visitors can see clearly labeled ballpark cost ranges on `#cost` right away, then share MRI, X-ray, or dental scans on WhatsApp to receive written estimates directly from three Bengaluru hospital billing desks within 24–48 hours. | Indicative planning ranges (upgradable to sourced benchmarks in `/admin`) + partner hospital international billing desk turnaround | `[TO CONFIRM]` (Confirm 24–48 hr turnaround across partner hospitals; optionally add verified benchmark sources & FX rate in `/admin`) |
| 4 | **Verify hospital accreditation yourself:** Every partner hospital's NABH or JCI status can be checked directly on the official public NABH and JCI registries linked from `#accreditation`. | Official NABH (`nabh.co`) and JCI (`jointcommissioninternational.org`) public directories | Confirmed (Registry links live; add verified partner hospital entries in `/admin` as agreements finalize) |
| 5 | **Speak with the operating surgeon before booking a flight:** Arrange a video call with the operating surgeon, with family members abroad on the call where the hospital allows it, before deciding whether to travel. | Partner hospital tele-consult scheduling workflow | `[TO CONFIRM]` (Confirm video consult duration and multi-party call availability with partner surgeons) |
| 6 | **Visa invitation and airport help after you decide to go ahead:** Hospital Visa Invitation Letters, BLR airport pickup, and recovery stay support are coordinated only once your family chooses to proceed. | Hospital international desk VIL process & local Bengaluru ground logistics | `[TO CONFIRM]` (Verify current e-Medical & Attendant Visa and FRRO rules and record review date) |

## Covered Procedures (From `src/config/siteConfig.ts`)

- Total Knee Replacement
- Full-Mouth Dental Implants
- IVF / ICSI with PGT-A
- Off-Pump CABG
- Other specialty on request

## Non-Clinical Boundary

BanyanSutra is a non-clinical concierge desk in Bengaluru. We do not provide medical advice, diagnosis, clinical clearance, or treatment. We never handle patient funds. Clinical evaluations, billing, and surgeon-issued travel clearance coordinated by the hospital are delivered exclusively by licensed physicians at accredited partner hospitals.
