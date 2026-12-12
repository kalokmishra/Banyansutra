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
    eyebrow: z.string().min(1),
    heading: z.string().min(1),
    subline: z.string().min(1),
  }),
  contact: z.object({
    whatsappNumber: z.string().regex(/^[1-9]\d{7,14}$/),
    whatsappDisplay: z.string().min(8),
  }),
  photos: z.object({
    hero: z.object({ url: z.string(), alt: z.string() }),
    advisor: z.object({ url: z.string(), alt: z.string() }),
  }),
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
