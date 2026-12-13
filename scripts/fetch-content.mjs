import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { Redis } from '@upstash/redis';
import { z } from 'zod';

export const DEFAULT_PUBLISHED_CONTENT = {
  cost: {
    usLow: 30000,
    usHigh: 50000,
    usSourceName: '[SOURCE TO CONFIRM]',
    usSourceUrl: '',
    usDate: '[DATE]',
    bengaluruLow: 3000,
    bengaluruHigh: 5500,
    bengaluruSourceName: '[SOURCE TO CONFIRM]',
    bengaluruSourceUrl: '',
    bengaluruDate: '[DATE]',
    fxRate: '[RATE]',
    fxSource: '[FX SOURCE TO CONFIRM]',
    fxDate: '[FX DATE]',
    flightsLow: null,
    flightsHigh: null,
    flightsOrigin: '[ORIGIN TO CONFIRM]',
    flightsDate: '[DATE]',
    writtenPricingConfirmed: false,
    cost_section_title: 'What it costs your family',
    cost_section_subtitle:
      'Treatment in Bengaluru usually costs much less than in the US or UK. Here are simple examples.',
  },
  accreditation: {
    entries: [],
  },
  benchmarkDetails: {
    cases: [],
  },
  faq: {
    lastReviewed: '[DATE]',
    items: [
      {
        id: 'longer-stay',
        question: 'What if I have to stay in Bengaluru longer than planned?',
        answer:
          'Before you book a flight, each hospital estimate lists daily ICU and extra ward rates in writing. If your surgeon advises a longer stay, we can help extend your recovery stay and help with flight changes. Visa extensions depend on current government rules.',
        lastReviewed: '[DATE]',
      },
      {
        id: 'check-accreditation',
        question: 'How do I check that a hospital is approved?',
        answer:
          "Each partner hospital's NABH or JCI approval can be checked on the NABH or JCI public list. We will show you the listing.",
        lastReviewed: '[DATE]',
      },
      {
        id: 'pay-anything',
        question: 'Do I pay anything to receive the estimates?',
        answer:
          'No. Planning is free to you. You pay the hospital directly at its international billing desk.',
        lastReviewed: '[DATE]',
      },
    ],
  },
  advisor: {
    name: 'Alok',
    officeLocation: 'Bengaluru, Karnataka, India',
    deskHoursNote: '',
  },
  ownerNote: {
    show: false,
    text: '',
  },
  hero: {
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
  },
  contact: {
    whatsappNumber: '917814681855',
    whatsappDisplay: '+91 78146 81855',
  },
  photos: {
    hero: {
      url: '/images/hero-placeholder.jpg',
      alt: 'Sunlit Bengaluru veranda overlooking a banyan tree with a notebook and hospital folders on a warm wooden desk',
    },
    advisor: {
      url: '',
      alt: '',
    },
  },
  meetAlok: {
    alok_photo: {
      url: '',
      alt: 'Alok, planning help desk in Bengaluru',
    },
    alok_name: 'Alok',
    alok_headline: "Hi, I'm Alok, based in Bengaluru.",
    alok_bio:
      'I personally collect your scans, get written estimates from Bengaluru hospitals, and stay on WhatsApp with your family until you are home and recovering. I will update you every day while your parent is in hospital. You will talk to me, not a call centre.',
    alok_subtext: 'Based in Bengaluru • Replies on WhatsApp in English',
  },
  startForm: {
    form_title: 'Send my scans',
    form_subtitle: 'Nothing is uploaded to this website. We will ask for scans on WhatsApp.',
    form_treatment_label: 'What treatment do you need?',
    form_phone_placeholder: 'e.g. +254 700 000 000 (Kenya) or +44 7700 900123 (UK)',
    whatsapp_prefill_template:
      'Hi Alok, I want estimates for [Procedure]. My WhatsApp is [number]. Could you also tell me: 1) Where are you writing from? 2) How many family members will travel? 3) Preferred timeline?',
    whatsapp_prefill_presence:
      'Hi, I want to add Banyan Presence for my treatment in Bengaluru. Please share full details.',
  },
  step4: {
    step4_title: 'Arrive, heal, and fly home with support',
    step4_items: [
      'Airport pickup can be arranged with Banyan Presence.',
      'Help with hospital admission',
      'Stay coordination near hospital for family',
      'Help collecting hospital papers after treatment & medicines',
      'Check-in after you go home',
    ],
  },
  hospitalTrust: {
    hospital_section_title: 'Where estimates come from',
    hospital_section_text:
      'We request written estimates from NABH / JCI-approved hospitals in Bengaluru. Exact hospital, surgeon and room options are shared in your written estimates after they review your scans.',
    hospital_logos: [],
  },
  healingSection: {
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
  },
  pricing: {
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
  },
  changeLog: [],
};

const publishedReadSchema = z.object({
  cost: z.object({
    usLow: z.number().int().nonnegative().nullable(),
    usHigh: z.number().int().nonnegative().nullable(),
    usSourceName: z.string(),
    usSourceUrl: z.string(),
    usDate: z.string(),
    bengaluruLow: z.number().int().nonnegative().nullable(),
    bengaluruHigh: z.number().int().nonnegative().nullable(),
    bengaluruSourceName: z.string(),
    bengaluruSourceUrl: z.string(),
    bengaluruDate: z.string(),
    fxRate: z.union([z.number(), z.string()]),
    fxSource: z.string(),
    fxDate: z.string(),
    flightsLow: z.number().int().nonnegative().nullable(),
    flightsHigh: z.number().int().nonnegative().nullable(),
    flightsOrigin: z.string(),
    flightsDate: z.string(),
    writtenPricingConfirmed: z.boolean(),
    cost_section_title: z
      .string()
      .min(1)
      .default(DEFAULT_PUBLISHED_CONTENT.cost.cost_section_title),
    cost_section_subtitle: z
      .string()
      .min(1)
      .default(DEFAULT_PUBLISHED_CONTENT.cost.cost_section_subtitle),
  }),
  accreditation: z.object({
    entries: z.array(
      z.object({
        id: z.string(),
        displayName: z.string(),
        accreditor: z.enum(['NABH', 'JCI']),
        accreditationNumber: z.string().optional().default(''),
        area: z.enum(['South Bengaluru', 'North Bengaluru', 'East Bengaluru', 'West Bengaluru']),
        dateVerified: z.string(),
        publicListUrl: z.string(),
      })
    ),
  }),
  benchmarkDetails: z.object({
    cases: z.array(
      z.object({
        id: z.string(),
        label: z.string(),
        hospitalAndSurgeonFeeUsd: z.number().int().nonnegative().nullable(),
        implantAndProtocol: z.string(),
        inpatientNights: z.string(),
        exclusions: z.string(),
      })
    ),
  }),
  faq: z.object({
    lastReviewed: z.string(),
    items: z
      .array(
        z.object({
          id: z.string(),
          question: z.string(),
          answer: z.string(),
          lastReviewed: z.string(),
        })
      )
      .length(3),
  }),
  advisor: z.object({
    name: z.string().min(1),
    officeLocation: z.string(),
    deskHoursNote: z.string(),
  }),
  ownerNote: z.object({
    show: z.boolean(),
    text: z.string().max(400),
  }),
  hero: z.object({
    eyebrow: z.string().min(1).default(DEFAULT_PUBLISHED_CONTENT.hero.eyebrow),
    heading: z.string().min(1).default(DEFAULT_PUBLISHED_CONTENT.hero.heading),
    subline: z.string().min(1).default(DEFAULT_PUBLISHED_CONTENT.hero.subline),
    hero_brand_line: z.string().min(1).default(DEFAULT_PUBLISHED_CONTENT.hero.hero_brand_line),
    hero_healing_line: z
      .string()
      .min(1)
      .default(DEFAULT_PUBLISHED_CONTENT.hero.hero_healing_line),
    hero_subtext: z.string().min(1).default(DEFAULT_PUBLISHED_CONTENT.hero.hero_subtext),
    hero_no_fee_line: z.string().min(1).default(DEFAULT_PUBLISHED_CONTENT.hero.hero_no_fee_line),
    hero_hospital_line: z
      .string()
      .min(1)
      .default(DEFAULT_PUBLISHED_CONTENT.hero.hero_hospital_line),
  }),
  contact: z.object({
    whatsappNumber: z.string().regex(/^[1-9]\d{7,14}$/),
    whatsappDisplay: z.string().min(8),
  }),
  photos: z.object({
    hero: z.object({ url: z.string(), alt: z.string() }),
    advisor: z.object({ url: z.string(), alt: z.string() }),
  }),
  meetAlok: z
    .object({
      alok_photo: z
        .object({ url: z.string(), alt: z.string() })
        .default(DEFAULT_PUBLISHED_CONTENT.meetAlok.alok_photo),
      alok_name: z.string().min(1).default(DEFAULT_PUBLISHED_CONTENT.meetAlok.alok_name),
      alok_headline: z.string().min(1).default(DEFAULT_PUBLISHED_CONTENT.meetAlok.alok_headline),
      alok_bio: z.string().min(1).default(DEFAULT_PUBLISHED_CONTENT.meetAlok.alok_bio),
      alok_subtext: z.string().default(DEFAULT_PUBLISHED_CONTENT.meetAlok.alok_subtext),
    })
    .default(DEFAULT_PUBLISHED_CONTENT.meetAlok),
  startForm: z
    .object({
      form_title: z.string().min(1).default(DEFAULT_PUBLISHED_CONTENT.startForm.form_title),
      form_subtitle: z.string().min(1).default(DEFAULT_PUBLISHED_CONTENT.startForm.form_subtitle),
      form_treatment_label: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.startForm.form_treatment_label),
      form_phone_placeholder: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.startForm.form_phone_placeholder),
      whatsapp_prefill_template: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.startForm.whatsapp_prefill_template),
      whatsapp_prefill_presence: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.startForm.whatsapp_prefill_presence),
    })
    .default(DEFAULT_PUBLISHED_CONTENT.startForm),
  step4: z
    .object({
      step4_title: z.string().min(1).default(DEFAULT_PUBLISHED_CONTENT.step4.step4_title),
      step4_items: z.array(z.string().min(1)).length(5).default(DEFAULT_PUBLISHED_CONTENT.step4.step4_items),
    })
    .default(DEFAULT_PUBLISHED_CONTENT.step4),
  hospitalTrust: z
    .object({
      hospital_section_title: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.hospitalTrust.hospital_section_title),
      hospital_section_text: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.hospitalTrust.hospital_section_text),
      hospital_logos: z
        .array(z.object({ id: z.string(), url: z.string(), alt: z.string() }))
        .default([]),
    })
    .default(DEFAULT_PUBLISHED_CONTENT.hospitalTrust),
  healingSection: z
    .object({
      healing_section_title: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.healingSection.healing_section_title),
      healing_section_subtitle: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.healingSection.healing_section_subtitle),
      healing_section_image: z
        .object({ url: z.string(), alt: z.string() })
        .default(DEFAULT_PUBLISHED_CONTENT.healingSection.healing_section_image),
      healing_card_1_title: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.healingSection.healing_card_1_title),
      healing_card_1_text: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.healingSection.healing_card_1_text),
      healing_card_1_icon: z
        .string()
        .default(DEFAULT_PUBLISHED_CONTENT.healingSection.healing_card_1_icon),
      healing_card_2_title: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.healingSection.healing_card_2_title),
      healing_card_2_text: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.healingSection.healing_card_2_text),
      healing_card_2_icon: z
        .string()
        .default(DEFAULT_PUBLISHED_CONTENT.healingSection.healing_card_2_icon),
      healing_card_3_title: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.healingSection.healing_card_3_title),
      healing_card_3_text: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.healingSection.healing_card_3_text),
      healing_card_3_icon: z
        .string()
        .default(DEFAULT_PUBLISHED_CONTENT.healingSection.healing_card_3_icon),
    })
    .default(DEFAULT_PUBLISHED_CONTENT.healingSection),
  pricing: z
    .object({
      pricing_section_title: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.pricing.pricing_section_title),
      pricing_card1_title: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.pricing.pricing_card1_title),
      pricing_card1_price_label: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.pricing.pricing_card1_price_label),
      pricing_card1_desc: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.pricing.pricing_card1_desc),
      pricing_card1_items: z
        .array(z.string().min(1))
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.pricing.pricing_card1_items),
      pricing_card1_footer: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.pricing.pricing_card1_footer),
      pricing_card1_note: z
        .string()
        .default(DEFAULT_PUBLISHED_CONTENT.pricing.pricing_card1_note),
      pricing_card1_tooltip: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.pricing.pricing_card1_tooltip),
      pricing_card2_badge: z
        .string()
        .default(DEFAULT_PUBLISHED_CONTENT.pricing.pricing_card2_badge),
      pricing_card2_title: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.pricing.pricing_card2_title),
      pricing_card2_price_label: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.pricing.pricing_card2_price_label),
      pricing_card2_desc: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.pricing.pricing_card2_desc),
      pricing_card2_items: z
        .array(z.string().min(1))
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.pricing.pricing_card2_items),
      pricing_card2_footer: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.pricing.pricing_card2_footer),
      pricing_card2_note: z
        .string()
        .default(DEFAULT_PUBLISHED_CONTENT.pricing.pricing_card2_note),
      pricing_card2_tooltip: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.pricing.pricing_card2_tooltip),
      presence_modal_title: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.pricing.presence_modal_title),
      presence_small_title: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.pricing.presence_small_title),
      presence_small_price: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.pricing.presence_small_price),
      presence_large_title: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.pricing.presence_large_title),
      presence_large_price: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.pricing.presence_large_price),
      presence_extra_day: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.pricing.presence_extra_day),
      presence_payment_note: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.pricing.presence_payment_note),
      presence_not_included: z
        .array(z.string().min(1))
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.pricing.presence_not_included),
      presence_ending: z
        .array(z.string().min(1))
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.pricing.presence_ending),
    })
    .default(DEFAULT_PUBLISHED_CONTENT.pricing),
  changeLog: z.array(
    z.object({
      timestamp: z.string(),
      summary: z.string(),
      changedKeys: z.array(z.string()),
    })
  ),
});

/**
 * @param {{ kvUrl?: string; kvToken?: string; reader?: () => Promise<unknown> }} [options]
 */
export async function fetchPublishedContent({
  kvUrl = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL,
  kvToken = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN,
  reader,
} = {}) {
  let raw = null;
  let source = 'defaults';

  if (reader) {
    try {
      raw = await reader();
    } catch {
      raw = null;
    }
  } else if (kvUrl && kvToken) {
    try {
      const redis = new Redis({ url: kvUrl, token: kvToken });
      raw = await redis.get('banyansutra:published');
    } catch {
      raw = null;
    }
  }

  if (raw) {
    const parsed = publishedReadSchema.safeParse(raw);
    if (parsed.success) {
      source = 'store';
      return { content: parsed.data, source };
    }
  }

  return { content: DEFAULT_PUBLISHED_CONTENT, source };
}

export async function runFetchContent(options = {}) {
  const outPath =
    options.outPath || path.resolve(process.cwd(), 'src/generated/content.json');
  const { content, source } = await fetchPublishedContent(options);

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, `${JSON.stringify(content, null, 2)}\n`, 'utf8');
  return { content, source, outPath };
}

const isDirectExecution =
  process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;

if (isDirectExecution) {
  runFetchContent()
    .then(({ source, outPath }) => {
      console.log(`Fetched published content (${source}) -> ${path.relative(process.cwd(), outPath)}`);
    })
    .catch((err) => {
      console.error('Failed to prepare content:', err.message);
      process.exit(1);
    });
}
