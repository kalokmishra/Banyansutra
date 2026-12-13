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
        question: 'How do I check that a hospital is accredited?',
        answer:
          "Each partner hospital's accreditation can be checked on the NABH or JCI public list. We will show you the listing.",
        lastReviewed: '[DATE]',
      },
      {
        id: 'pay-anything',
        question: 'Do I pay anything to receive the estimates?',
        answer:
          'No. You pay nothing to BanyanSutra. You pay the hospital directly at its international billing desk.',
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
      "Send your scans. Usually within 24–48 hours, you'll have written estimates from three Bengaluru hospitals. Then speak with the surgeon, with your family on the call where the hospital allows it, before you book a flight.",
    hero_brand_line: 'BanyanSutra — Treatment in India, Planned For You',
    hero_healing_line:
      "We don't just plan treatment. We plan your healing — so you return home stronger than you left.",
    hero_subtext: 'For families abroad, and NRIs caring for parents in India',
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
      alt: 'Alok, patient concierge in Bengaluru',
    },
    alok_name: 'Alok',
    alok_headline: "Hi, I'm Alok, based in Bengaluru.",
    alok_bio:
      'I personally collect your scans, get written estimates from Bengaluru hospitals, and stay on WhatsApp with your family until you fly back home. You will talk to me, not a call centre.',
    alok_subtext: 'Based in Bengaluru • Replies on WhatsApp in English',
  },
  startForm: {
    form_title: 'Send my scans',
    form_subtitle: 'Nothing is uploaded to this website. We will ask for scans on WhatsApp.',
    whatsapp_prefill_template:
      'Hi Alok, I want estimates for [Procedure]. My WhatsApp is [number]. Could you also tell me: 1) Where are you writing from? 2) How many family members will travel? 3) Preferred timeline?',
  },
  step4: {
    step4_title: 'Arrive, heal, and fly home with support',
    step4_items: [
      'Airport pickup arranged',
      'Help with hospital admission',
      'Stay coordination near hospital for family',
      'Help collecting discharge summary & medicines',
      'Follow-up call after you return home',
    ],
  },
  hospitalTrust: {
    hospital_section_title: 'Where estimates come from',
    hospital_section_text:
      'We request written estimates from NABH / JCI-accredited hospitals in Bengaluru. Exact hospital, surgeon and room options are shared in your written estimates after they review your scans.',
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
      'We plan your stay after discharge — quiet stay, physiotherapy, and food your family can eat.',
    healing_card_1_icon: '🌿',
    healing_card_2_title: 'Family Stays Close',
    healing_card_2_text:
      'We arrange stay for family near the hospital, so you are never alone in a new city.',
    healing_card_2_icon: '👨‍👩‍👧',
    healing_card_3_title: 'You Return Home Stronger',
    healing_card_3_text:
      'We help collect discharge summary, medicines, and a follow-up call after you land home.',
    healing_card_3_icon: '💪',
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
      whatsapp_prefill_template: z
        .string()
        .min(1)
        .default(DEFAULT_PUBLISHED_CONTENT.startForm.whatsapp_prefill_template),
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
