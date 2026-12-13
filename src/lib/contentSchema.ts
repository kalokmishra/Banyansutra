import { z } from 'zod';

export const ALLOWED_BENGALURU_AREAS = [
  'South Bengaluru',
  'North Bengaluru',
  'East Bengaluru',
  'West Bengaluru',
] as const;

export type BengaluruArea = (typeof ALLOWED_BENGALURU_AREAS)[number];

export function isPlaceholderText(value: string | null | undefined): boolean {
  if (!value) return true;
  const trimmed = value.trim();
  if (!trimmed) return true;
  return /^\[.+\]$/.test(trimmed);
}

export function isValidIsoDate(value: string | null | undefined): boolean {
  if (!value || isPlaceholderText(value)) return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value.trim())) return false;
  const parsed = new Date(`${value.trim()}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return false;
  return parsed.toISOString().slice(0, 10) === value.trim();
}

export function isFutureDate(value: string, now: Date = new Date()): boolean {
  if (!isValidIsoDate(value)) return false;
  const todayUtc = now.toISOString().slice(0, 10);
  return value.trim() > todayUtc;
}

export function isSafeHttpUrl(value: string | null | undefined): boolean {
  if (!value || isPlaceholderText(value)) return false;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isSafePhotoUrl(value: string | null | undefined): boolean {
  if (!value) return true;
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith('/images/')) return true;
  return isSafeHttpUrl(trimmed);
}

export function isPlaceholderWhatsApp(digits: string): boolean {
  const clean = digits.replace(/\D/g, '');
  const placeholderNineTen = `91${'9'.repeat(10)}`;
  return clean === placeholderNineTen || clean.startsWith('99999');
}

const optionalUrlSchema = z
  .string()
  .trim()
  .refine((v) => v === '' || isPlaceholderText(v) || isSafeHttpUrl(v), {
    message: 'Must be a valid http(s) URL',
  });

const dateOrPlaceholderSchema = z
  .string()
  .trim()
  .refine((v) => v === '' || isPlaceholderText(v) || isValidIsoDate(v), {
    message: 'Use YYYY-MM-DD date format',
  });

const nonFutureDateSchema = dateOrPlaceholderSchema.refine(
  (v) => !isValidIsoDate(v) || !isFutureDate(v),
  { message: 'Date cannot be in the future' }
);

export const costSchema = z
  .object({
    usLow: z.number().int().nonnegative().nullable(),
    usHigh: z.number().int().nonnegative().nullable(),
    usSourceName: z.string().trim().max(160),
    usSourceUrl: optionalUrlSchema,
    usDate: nonFutureDateSchema,

    bengaluruLow: z.number().int().nonnegative().nullable(),
    bengaluruHigh: z.number().int().nonnegative().nullable(),
    bengaluruSourceName: z.string().trim().max(160),
    bengaluruSourceUrl: optionalUrlSchema,
    bengaluruDate: nonFutureDateSchema,

    fxRate: z.union([z.number().positive(), z.string().trim()]),
    fxSource: z.string().trim().max(160),
    fxDate: nonFutureDateSchema,

    flightsLow: z.number().int().nonnegative().nullable(),
    flightsHigh: z.number().int().nonnegative().nullable(),
    flightsOrigin: z.string().trim().max(120),
    flightsDate: nonFutureDateSchema,

    writtenPricingConfirmed: z.boolean(),
    cost_section_title: z
      .string()
      .trim()
      .min(1)
      .max(160)
      .default('What it costs your family'),
    cost_section_subtitle: z
      .string()
      .trim()
      .min(1)
      .max(320)
      .default(
        'Treatment in Bengaluru usually costs much less than in the US or UK. Here are simple examples.'
      ),
  })
  .superRefine((data, ctx) => {
    if (data.usLow !== null && data.usHigh !== null && data.usLow > data.usHigh) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['usLow'],
        message: 'US low figure must be less than or equal to US high figure',
      });
    }
    if (
      data.bengaluruLow !== null &&
      data.bengaluruHigh !== null &&
      data.bengaluruLow > data.bengaluruHigh
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['bengaluruLow'],
        message: 'Bengaluru low figure must be less than or equal to Bengaluru high figure',
      });
    }
    if (
      data.flightsLow !== null &&
      data.flightsHigh !== null &&
      data.flightsLow > data.flightsHigh
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['flightsLow'],
        message: 'Flights low figure must be less than or equal to flights high figure',
      });
    }
  });

export const accreditationEntrySchema = z.object({
  id: z.string().trim().min(1).max(60),
  displayName: z.string().trim().min(1).max(120),
  accreditor: z.enum(['NABH', 'JCI']),
  accreditationNumber: z.string().trim().max(80).optional().default(''),
  area: z.enum(ALLOWED_BENGALURU_AREAS),
  dateVerified: nonFutureDateSchema,
  publicListUrl: optionalUrlSchema,
});

export const accreditationSchema = z.object({
  entries: z.array(accreditationEntrySchema).max(12),
});

export const benchmarkCaseSchema = z.object({
  id: z.string().trim().min(1).max(60),
  label: z.string().trim().min(1).max(120),
  hospitalAndSurgeonFeeUsd: z.number().int().nonnegative().nullable(),
  implantAndProtocol: z.string().trim().max(400),
  inpatientNights: z.string().trim().max(100),
  exclusions: z.string().trim().max(500),
});

export const benchmarkDetailsSchema = z.object({
  cases: z.array(benchmarkCaseSchema).max(3),
});

export const faqItemSchema = z.object({
  id: z.string().trim().min(1).max(60),
  question: z.string().trim().min(1).max(200),
  answer: z.string().trim().min(1).max(600),
  lastReviewed: nonFutureDateSchema,
});

export const faqSchema = z.object({
  lastReviewed: nonFutureDateSchema,
  items: z.array(faqItemSchema).length(3),
});

export const advisorSchema = z.object({
  name: z.string().trim().min(1).max(80),
  officeLocation: z.string().trim().max(120),
  deskHoursNote: z.string().trim().max(200),
});

export const ownerNoteSchema = z.object({
  show: z.boolean(),
  text: z
    .string()
    .trim()
    .max(400, 'Owner note must be 400 characters or fewer')
    .refine((v) => !/<[^>]+>/.test(v), {
      message: 'Owner note must be plain text without HTML tags',
    }),
});

export const DEFAULT_HERO = {
  eyebrow: 'For families abroad, and NRIs caring for parents in India',
  heading: "Planning surgery far from home? You don't have to figure it out alone.",
  subline:
    "Send your parent's scans. Usually within 24–48 hours, you'll have written estimates from Bengaluru hospitals. Then speak with the surgeon, with your family on the call where the hospital allows it, before you book a flight.",
  hero_brand_line: 'BanyanSutra — Treatment in India, Planned For You',
  hero_healing_line:
    "We don't just plan treatment. We plan your healing so you return home stronger than you left.",
  hero_subtext: 'For families abroad, and NRIs caring for parents in India',
  hero_no_fee_line: 'Planning is free to you. You pay the hospital directly.',
  hero_hospital_line:
    'We request estimates only from NABH / JCI-approved hospitals in Bengaluru.',
};

export const heroSchema = z.object({
  eyebrow: z.string().trim().min(1).max(160).default(DEFAULT_HERO.eyebrow),
  heading: z.string().trim().min(1).max(200).default(DEFAULT_HERO.heading),
  subline: z.string().trim().min(1).max(400).default(DEFAULT_HERO.subline),
  hero_brand_line: z.string().trim().min(1).max(160).default(DEFAULT_HERO.hero_brand_line),
  hero_healing_line: z.string().trim().min(1).max(320).default(DEFAULT_HERO.hero_healing_line),
  hero_subtext: z.string().trim().min(1).max(180).default(DEFAULT_HERO.hero_subtext),
  hero_no_fee_line: z.string().trim().min(1).max(200).default(DEFAULT_HERO.hero_no_fee_line),
  hero_hospital_line: z.string().trim().min(1).max(240).default(DEFAULT_HERO.hero_hospital_line),
});

export const contactSchema = z.object({
  whatsappNumber: z
    .string()
    .trim()
    .regex(/^[1-9]\d{7,14}$/, 'WhatsApp number must be 8 to 15 digits with country code and no "+"'),
  whatsappDisplay: z.string().trim().min(8).max(30),
});

export const photoSlotSchema = z.object({
  url: z
    .string()
    .trim()
    .refine((v) => isSafePhotoUrl(v), { message: 'Photo URL must be a valid https URL or /images/ path' }),
  alt: z.string().trim().max(240),
});

export const photosSchema = z.object({
  hero: photoSlotSchema,
  advisor: photoSlotSchema,
});

export const DEFAULT_MEET_ALOK = {
  alok_photo: {
    url: '',
    alt: 'Alok, planning help desk in Bengaluru',
  },
  alok_name: 'Alok',
  alok_headline: "Hi, I'm Alok, based in Bengaluru.",
  alok_bio:
    'I personally collect your scans, get written estimates from Bengaluru hospitals, and stay on WhatsApp with your family until you are home and recovering. I will update you every day while your parent is in hospital. You will talk to me, not a call centre.',
  alok_subtext: 'Based in Bengaluru • Replies on WhatsApp in English',
};

export const DEFAULT_START_FORM = {
  form_title: 'Send my scans',
  form_subtitle: 'Nothing is uploaded to this website. We will ask for scans on WhatsApp.',
  form_treatment_label: 'What treatment do you need?',
  form_phone_placeholder: 'e.g. +254 700 000 000 (Kenya) or +44 7700 900123 (UK)',
  whatsapp_prefill_template:
    'Hi Alok, I want estimates for [Procedure]. My WhatsApp is [number]. Could you also tell me: 1) Where are you writing from? 2) How many family members will travel? 3) Preferred timeline?',
  whatsapp_prefill_presence:
    'Hi, I want to add Banyan Presence for my treatment in Bengaluru. Please share full details.',
};

export const DEFAULT_STEP_4 = {
  step4_title: 'Arrive, heal, and fly home with support',
  step4_items: [
    'Airport pickup can be arranged with Banyan Presence.',
    'Help with hospital admission',
    'Stay coordination near hospital for family',
    'Help collecting hospital papers after treatment & medicines',
    'Check-in after you go home',
  ],
};

export const DEFAULT_HOSPITAL_TRUST = {
  hospital_section_title: 'Where estimates come from',
  hospital_section_text:
    'We request written estimates from NABH / JCI-approved hospitals in Bengaluru. Exact hospital, surgeon and room options are shared in your written estimates after they review your scans.',
  hospital_logos: [] as Array<{ id: string; url: string; alt: string }>,
};

export const DEFAULT_HEALING_SECTION = {
  healing_section_title: 'Healing, Not Just Treatment',
  healing_section_subtitle:
    'Other facilitators stop after surgery. We stay until you are home, recovering, and stronger.',
  healing_section_image: {
    url: '',
    alt: 'Calm garden courtyard in Bengaluru for post-surgery family recovery',
  },
  healing_card_1_title: 'Recovery, Not Just Surgery',
  healing_card_1_text:
    'We plan your stay after treatment — quiet stay, physiotherapy, and familiar food.',
  healing_card_1_icon: '🌿',
  healing_card_2_title: 'Family Stays Close',
  healing_card_2_text:
    'We arrange stay for family near the hospital, so you are never alone in a new city.',
  healing_card_2_icon: '👨‍👩‍👧',
  healing_card_3_title: 'You Return Home Stronger',
  healing_card_3_text:
    'We help collect hospital papers after treatment, medicines, and a check-in after you go home.',
  healing_card_3_icon: '💪',
};

export const DEFAULT_PRICING = {
  pricing_section_title: 'How BanyanSutra supports your family',
  pricing_card1_title: 'Banyan Planning',
  pricing_card1_price_label: 'Free To You',
  pricing_card1_desc: 'A clear plan before you travel. No commitment.',
  pricing_card1_items: [
    'Collect your scans on WhatsApp',
    'Get 2-3 written estimates from Bengaluru hospitals',
    'Video consult with doctor',
    'Help with medical visa letter',
  ],
  pricing_card1_footer:
    'Planning is free. If you choose Banyan Presence, you pay BanyanSutra ₹35,000. You pay hospital directly. We do not take commission from hospitals.',
  pricing_card1_note: 'Best for families who already have someone in Bengaluru.',
  pricing_card1_tooltip:
    'Planning is free to you. You pay hospital directly. We do not take commission from hospitals.',

  pricing_card2_badge: 'Most Families Choose This',
  pricing_card2_title: 'Banyan Presence',
  pricing_card2_price_label: 'Optional • From ₹35,000',
  pricing_card2_desc: 'A familiar face with you in Bengaluru — from airport to leaving hospital.',
  pricing_card2_items: [
    "I'll be there with you at the airport when you land",
    "I'll be there with you at hospital admission & billing desk",
    "I'll be there for your family too — stay near hospital, familiar food, SIM card",
    'I will send your family a WhatsApp update every day while you are in hospital',
    "I'll be there with you at leaving hospital & pharmacy",
    "I'll drop you at the airport for your flight home",
    '30 days WhatsApp check-in after you reach home',
  ],
  pricing_card2_footer: 'Optional add-on. Most NRI families choose it for peace of mind.',
  pricing_card2_note: 'Recommended for families coming from abroad with no one in Bengaluru.',
  pricing_card2_tooltip:
    'Includes in-person support. Cabs & stay at actual cost. Click for full details.',

  presence_modal_title: 'Banyan Presence — Full Details',
  presence_small_title: 'Small Family — Patient + 1 family member travelling with you',
  presence_small_price: '₹35,000 for up to 7 days',
  presence_large_title: 'Large Family — Patient + 2 to 4 family members travelling with you',
  presence_large_price: '₹50,000 for up to 7 days',
  presence_extra_day:
    'Extra days beyond 7 days: ₹5,000 / day (Small Family) / ₹7,000 / day (Large Family)',
  presence_payment_note:
    'Presence fee is paid in advance, 7 days before travel, via bank transfer / UPI / Wise.',
  presence_not_included: [
    'Cabs, hotel, food & hospital bill are NOT included in Presence fee.',
    'They are at actual cost. Example: Sedan Airport → City approx ₹2,000 one way, Innova approx ₹4,000 one way. Receipts shared on WhatsApp. No markup from us.',
    'Hospital bill is always paid by you directly to the hospital.',
  ],
  presence_ending: [
    'Banyan Presence (in-person) ends when we drop you at the airport for your flight home.',
    'Banyan Planning (remote) ends 30 days after you reach home. Includes help with report review and one check-in call with your doctor after you go home.',
    'After 30 days, your Banyan journey is complete. You can always message us for your next visit.',
  ],
};

export const meetAlokSchema = z.object({
  alok_photo: photoSlotSchema.default(DEFAULT_MEET_ALOK.alok_photo),
  alok_name: z.string().trim().min(1).max(80).default(DEFAULT_MEET_ALOK.alok_name),
  alok_headline: z.string().trim().min(1).max(160).default(DEFAULT_MEET_ALOK.alok_headline),
  alok_bio: z.string().trim().min(1).max(600).default(DEFAULT_MEET_ALOK.alok_bio),
  alok_subtext: z.string().trim().max(160).default(DEFAULT_MEET_ALOK.alok_subtext),
});

export const startFormSchema = z.object({
  form_title: z.string().trim().min(1).max(120).default(DEFAULT_START_FORM.form_title),
  form_subtitle: z.string().trim().min(1).max(260).default(DEFAULT_START_FORM.form_subtitle),
  form_treatment_label: z
    .string()
    .trim()
    .min(1)
    .max(140)
    .default(DEFAULT_START_FORM.form_treatment_label),
  form_phone_placeholder: z
    .string()
    .trim()
    .min(1)
    .max(160)
    .default(DEFAULT_START_FORM.form_phone_placeholder),
  whatsapp_prefill_template: z
    .string()
    .trim()
    .min(1)
    .max(800)
    .default(DEFAULT_START_FORM.whatsapp_prefill_template),
  whatsapp_prefill_presence: z
    .string()
    .trim()
    .min(1)
    .max(800)
    .default(DEFAULT_START_FORM.whatsapp_prefill_presence),
});

export const step4Schema = z.object({
  step4_title: z.string().trim().min(1).max(160).default(DEFAULT_STEP_4.step4_title),
  step4_items: z
    .array(z.string().trim().min(1).max(140))
    .length(5)
    .default(DEFAULT_STEP_4.step4_items),
});

export const hospitalLogoSchema = z.object({
  id: z.string().trim().min(1).max(60),
  url: z
    .string()
    .trim()
    .min(1)
    .refine((v) => isSafePhotoUrl(v), {
      message: 'Logo URL must be a valid https URL or /images/ path',
    }),
  alt: z.string().trim().max(160),
});

export const hospitalTrustSchema = z.object({
  hospital_section_title: z
    .string()
    .trim()
    .min(1)
    .max(160)
    .default(DEFAULT_HOSPITAL_TRUST.hospital_section_title),
  hospital_section_text: z
    .string()
    .trim()
    .min(1)
    .max(600)
    .default(DEFAULT_HOSPITAL_TRUST.hospital_section_text),
  hospital_logos: z.array(hospitalLogoSchema).max(12).default([]),
});

export const healingSectionSchema = z.object({
  healing_section_title: z
    .string()
    .trim()
    .min(1)
    .max(160)
    .default(DEFAULT_HEALING_SECTION.healing_section_title),
  healing_section_subtitle: z
    .string()
    .trim()
    .min(1)
    .max(320)
    .default(DEFAULT_HEALING_SECTION.healing_section_subtitle),
  healing_section_image: photoSlotSchema.default(DEFAULT_HEALING_SECTION.healing_section_image),
  healing_card_1_title: z
    .string()
    .trim()
    .min(1)
    .max(120)
    .default(DEFAULT_HEALING_SECTION.healing_card_1_title),
  healing_card_1_text: z
    .string()
    .trim()
    .min(1)
    .max(320)
    .default(DEFAULT_HEALING_SECTION.healing_card_1_text),
  healing_card_1_icon: z
    .string()
    .trim()
    .max(16)
    .default(DEFAULT_HEALING_SECTION.healing_card_1_icon),
  healing_card_2_title: z
    .string()
    .trim()
    .min(1)
    .max(120)
    .default(DEFAULT_HEALING_SECTION.healing_card_2_title),
  healing_card_2_text: z
    .string()
    .trim()
    .min(1)
    .max(320)
    .default(DEFAULT_HEALING_SECTION.healing_card_2_text),
  healing_card_2_icon: z
    .string()
    .trim()
    .max(16)
    .default(DEFAULT_HEALING_SECTION.healing_card_2_icon),
  healing_card_3_title: z
    .string()
    .trim()
    .min(1)
    .max(120)
    .default(DEFAULT_HEALING_SECTION.healing_card_3_title),
  healing_card_3_text: z
    .string()
    .trim()
    .min(1)
    .max(320)
    .default(DEFAULT_HEALING_SECTION.healing_card_3_text),
  healing_card_3_icon: z
    .string()
    .trim()
    .max(16)
    .default(DEFAULT_HEALING_SECTION.healing_card_3_icon),
});

export const pricingSchema = z.object({
  pricing_section_title: z
    .string()
    .trim()
    .min(1)
    .max(160)
    .default(DEFAULT_PRICING.pricing_section_title),
  pricing_card1_title: z
    .string()
    .trim()
    .min(1)
    .max(100)
    .default(DEFAULT_PRICING.pricing_card1_title),
  pricing_card1_price_label: z
    .string()
    .trim()
    .min(1)
    .max(100)
    .default(DEFAULT_PRICING.pricing_card1_price_label),
  pricing_card1_desc: z
    .string()
    .trim()
    .min(1)
    .max(200)
    .default(DEFAULT_PRICING.pricing_card1_desc),
  pricing_card1_items: z
    .array(z.string().trim().min(1).max(160))
    .min(1)
    .max(8)
    .default(DEFAULT_PRICING.pricing_card1_items),
  pricing_card1_footer: z
    .string()
    .trim()
    .min(1)
    .max(260)
    .default(DEFAULT_PRICING.pricing_card1_footer),
  pricing_card1_note: z
    .string()
    .trim()
    .max(180)
    .default(DEFAULT_PRICING.pricing_card1_note),
  pricing_card1_tooltip: z
    .string()
    .trim()
    .min(1)
    .max(300)
    .default(DEFAULT_PRICING.pricing_card1_tooltip),

  pricing_card2_badge: z
    .string()
    .trim()
    .max(80)
    .default(DEFAULT_PRICING.pricing_card2_badge),
  pricing_card2_title: z
    .string()
    .trim()
    .min(1)
    .max(100)
    .default(DEFAULT_PRICING.pricing_card2_title),
  pricing_card2_price_label: z
    .string()
    .trim()
    .min(1)
    .max(100)
    .default(DEFAULT_PRICING.pricing_card2_price_label),
  pricing_card2_desc: z
    .string()
    .trim()
    .min(1)
    .max(200)
    .default(DEFAULT_PRICING.pricing_card2_desc),
  pricing_card2_items: z
    .array(z.string().trim().min(1).max(160))
    .min(1)
    .max(8)
    .default(DEFAULT_PRICING.pricing_card2_items),
  pricing_card2_footer: z
    .string()
    .trim()
    .min(1)
    .max(260)
    .default(DEFAULT_PRICING.pricing_card2_footer),
  pricing_card2_note: z
    .string()
    .trim()
    .max(180)
    .default(DEFAULT_PRICING.pricing_card2_note),
  pricing_card2_tooltip: z
    .string()
    .trim()
    .min(1)
    .max(300)
    .default(DEFAULT_PRICING.pricing_card2_tooltip),

  presence_modal_title: z
    .string()
    .trim()
    .min(1)
    .max(140)
    .default(DEFAULT_PRICING.presence_modal_title),
  presence_small_title: z
    .string()
    .trim()
    .min(1)
    .max(140)
    .default(DEFAULT_PRICING.presence_small_title),
  presence_small_price: z
    .string()
    .trim()
    .min(1)
    .max(140)
    .default(DEFAULT_PRICING.presence_small_price),
  presence_large_title: z
    .string()
    .trim()
    .min(1)
    .max(140)
    .default(DEFAULT_PRICING.presence_large_title),
  presence_large_price: z
    .string()
    .trim()
    .min(1)
    .max(140)
    .default(DEFAULT_PRICING.presence_large_price),
  presence_extra_day: z
    .string()
    .trim()
    .min(1)
    .max(240)
    .default(DEFAULT_PRICING.presence_extra_day),
  presence_payment_note: z
    .string()
    .trim()
    .min(1)
    .max(240)
    .default(DEFAULT_PRICING.presence_payment_note),
  presence_not_included: z
    .array(z.string().trim().min(1).max(320))
    .min(1)
    .max(6)
    .default(DEFAULT_PRICING.presence_not_included),
  presence_ending: z
    .array(z.string().trim().min(1).max(320))
    .min(1)
    .max(6)
    .default(DEFAULT_PRICING.presence_ending),
});

export const changeLogEntrySchema = z.object({
  timestamp: z.string().trim(),
  summary: z.string().trim().max(240),
  changedKeys: z.array(z.string().trim()).max(20),
});

export const siteContentSchema = z.object({
  cost: costSchema,
  accreditation: accreditationSchema,
  benchmarkDetails: benchmarkDetailsSchema,
  faq: faqSchema,
  advisor: advisorSchema,
  ownerNote: ownerNoteSchema,
  hero: heroSchema,
  contact: contactSchema,
  photos: photosSchema,
  meetAlok: meetAlokSchema.default(DEFAULT_MEET_ALOK),
  startForm: startFormSchema.default(DEFAULT_START_FORM),
  step4: step4Schema.default(DEFAULT_STEP_4),
  hospitalTrust: hospitalTrustSchema.default(DEFAULT_HOSPITAL_TRUST),
  healingSection: healingSectionSchema.default(DEFAULT_HEALING_SECTION),
  pricing: pricingSchema.default(DEFAULT_PRICING),
  changeLog: z.array(changeLogEntrySchema).max(50),
});

export type SiteContent = z.infer<typeof siteContentSchema>;
export type CostContent = z.infer<typeof costSchema>;
export type AccreditationEntry = z.infer<typeof accreditationEntrySchema>;
export type BenchmarkCase = z.infer<typeof benchmarkCaseSchema>;
export type FaqItem = z.infer<typeof faqItemSchema>;
export type MeetAlokContent = z.infer<typeof meetAlokSchema>;
export type StartFormContent = z.infer<typeof startFormSchema>;
export type Step4Content = z.infer<typeof step4Schema>;
export type HospitalLogoItem = z.infer<typeof hospitalLogoSchema>;
export type HospitalTrustContent = z.infer<typeof hospitalTrustSchema>;
export type HealingSectionContent = z.infer<typeof healingSectionSchema>;
export type PricingContent = z.infer<typeof pricingSchema>;

export function renderWhatsAppPrefillMessage(
  template: string,
  procedure: string,
  phone: string
): string {
  const safeTemplate = template.trim() || DEFAULT_START_FORM.whatsapp_prefill_template;
  return safeTemplate
    .replace(/\[Procedure\]/gi, procedure.trim())
    .replace(/\[number\]/gi, phone.trim());
}

export function parseNumericFxRate(fxRate: number | string): number | null {
  if (typeof fxRate === 'number' && Number.isFinite(fxRate)) return fxRate;
  if (typeof fxRate === 'string' && !isPlaceholderText(fxRate)) {
    const parsed = Number(fxRate.trim());
    if (Number.isFinite(parsed) && parsed > 0) return parsed;
  }
  return null;
}

export function hasDisplayableCostNumbers(cost: CostContent): boolean {
  if (cost.usLow === null || cost.usHigh === null || cost.usLow <= 0 || cost.usLow > cost.usHigh) {
    return false;
  }
  if (
    cost.bengaluruLow === null ||
    cost.bengaluruHigh === null ||
    cost.bengaluruLow <= 0 ||
    cost.bengaluruLow > cost.bengaluruHigh
  ) {
    return false;
  }
  return true;
}

export function hasValidUsCitation(cost: CostContent): boolean {
  return !isPlaceholderText(cost.usSourceName) && isValidIsoDate(cost.usDate) && !isFutureDate(cost.usDate);
}

export function hasValidBengaluruCitation(cost: CostContent): boolean {
  return (
    !isPlaceholderText(cost.bengaluruSourceName) &&
    isValidIsoDate(cost.bengaluruDate) &&
    !isFutureDate(cost.bengaluruDate)
  );
}

export function hasValidFxInfo(cost: CostContent): boolean {
  const fx = parseNumericFxRate(cost.fxRate);
  if (fx === null || fx < 50 || fx > 150) return false;
  return !isPlaceholderText(cost.fxSource) && isValidIsoDate(cost.fxDate) && !isFutureDate(cost.fxDate);
}

export function isValidPublishedCost(cost: CostContent): boolean {
  return (
    hasDisplayableCostNumbers(cost) &&
    hasValidUsCitation(cost) &&
    hasValidBengaluruCitation(cost) &&
    hasValidFxInfo(cost)
  );
}

export function hasDisplayableFlights(cost: CostContent): boolean {
  return (
    cost.flightsLow !== null &&
    cost.flightsHigh !== null &&
    cost.flightsLow > 0 &&
    cost.flightsLow <= cost.flightsHigh
  );
}

export function isValidPublishedFlights(cost: CostContent): boolean {
  if (!hasDisplayableFlights(cost)) return false;
  if (isPlaceholderText(cost.flightsOrigin)) return false;
  if (!isValidIsoDate(cost.flightsDate) || isFutureDate(cost.flightsDate)) return false;
  return true;
}

export interface CostPercentageRange {
  lowPercent: number;
  highPercent: number;
  sentence: string;
}

export function computeCostPercentageRange(cost: CostContent): CostPercentageRange | null {
  if (!hasDisplayableCostNumbers(cost)) return null;
  if (
    cost.usLow === null ||
    cost.usHigh === null ||
    cost.bengaluruLow === null ||
    cost.bengaluruHigh === null
  ) {
    return null;
  }
  const lowPercent = Math.round((cost.bengaluruLow / cost.usHigh) * 100);
  const highPercent = Math.round((cost.bengaluruHigh / cost.usLow) * 100);
  return {
    lowPercent,
    highPercent,
    sentence:
      'Treatment in Bengaluru usually costs much less than in the US or UK. Here are simple examples.',
  };
}

export function getCostWarnings(cost: CostContent): string[] {
  const warnings: string[] = [];
  if (cost.usLow !== null && (cost.usLow < 5000 || cost.usLow > 150000)) {
    warnings.push('US low figure is outside the typical $5,000–$150,000 range.');
  }
  if (cost.usHigh !== null && (cost.usHigh < 5000 || cost.usHigh > 150000)) {
    warnings.push('US high figure is outside the typical $5,000–$150,000 range.');
  }
  if (cost.bengaluruLow !== null && (cost.bengaluruLow < 500 || cost.bengaluruLow > 30000)) {
    warnings.push('Bengaluru low figure is outside the typical $500–$30,000 range.');
  }
  if (cost.bengaluruHigh !== null && (cost.bengaluruHigh < 500 || cost.bengaluruHigh > 30000)) {
    warnings.push('Bengaluru high figure is outside the typical $500–$30,000 range.');
  }
  return warnings;
}

export function validateForPublish(doc: SiteContent): { valid: boolean; errors: string[] } {
  const parsed = siteContentSchema.safeParse(doc);
  if (!parsed.success) {
    return {
      valid: false,
      errors: parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`),
    };
  }

  const errors: string[] = [];
  const { cost, accreditation, contact } = parsed.data;

  // Validate numeric exchange rate whenever one is entered
  const fxIsProvided =
    typeof cost.fxRate === 'number' || !isPlaceholderText(cost.fxRate);
  if (fxIsProvided) {
    const fx = parseNumericFxRate(cost.fxRate);
    if (fx === null || fx < 50 || fx > 150) {
      errors.push('Exchange rate must be a number between 50 and 150 INR per USD.');
    }
  }

  // Validate partially entered cost ranges
  if ((cost.usLow === null) !== (cost.usHigh === null)) {
    errors.push('Enter both US low and high figures, or leave both blank.');
  }
  if ((cost.bengaluruLow === null) !== (cost.bengaluruHigh === null)) {
    errors.push('Enter both Bengaluru low and high figures, or leave both blank.');
  }
  if ((cost.flightsLow === null) !== (cost.flightsHigh === null)) {
    errors.push('Enter both flights & stay low and high figures, or leave both blank.');
  }

  // Accreditation publish gate: every entry must have a verified date
  for (const entry of accreditation.entries) {
    if (!isValidIsoDate(entry.dateVerified) || isFutureDate(entry.dateVerified)) {
      errors.push(`Accreditation entry "${entry.displayName}" requires a valid, non-future verified date.`);
    }
  }

  if (isPlaceholderWhatsApp(contact.whatsappNumber)) {
    errors.push('WhatsApp number matches a known placeholder and cannot be published.');
  }

  return { valid: errors.length === 0, errors };
}
