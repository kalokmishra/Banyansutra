import {
  DEFAULT_HEALING_SECTION,
  DEFAULT_HERO,
  DEFAULT_HOSPITAL_TRUST,
  DEFAULT_MEET_ALOK,
  DEFAULT_PRICING,
  DEFAULT_START_FORM,
  DEFAULT_STEP_4,
  siteContentSchema,
  type SiteContent,
} from '../lib/contentSchema';
import generatedContent from '../generated/content.json';

export type StepIconKey = 'scans' | 'estimates' | 'surgeon';

export interface HowItWorksStep {
  number: string;
  icon: StepIconKey;
  title: string;
  sentence: string;
}

export const NABH_PUBLIC_LIST_URL = 'https://www.nabh.co/frmViewAccreditedHosp.aspx';
export const JCI_PUBLIC_LIST_URL =
  'https://www.jointcommissioninternational.org/who-we-are/accredited-organizations/';

export const DEFAULT_CONTENT: SiteContent = {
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
    ...DEFAULT_HERO,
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
    ...DEFAULT_MEET_ALOK,
    alok_photo: { ...DEFAULT_MEET_ALOK.alok_photo },
  },

  startForm: {
    ...DEFAULT_START_FORM,
  },

  step4: {
    step4_title: DEFAULT_STEP_4.step4_title,
    step4_items: [...DEFAULT_STEP_4.step4_items],
  },

  hospitalTrust: {
    ...DEFAULT_HOSPITAL_TRUST,
    hospital_logos: [],
  },

  healingSection: {
    ...DEFAULT_HEALING_SECTION,
    healing_section_image: { ...DEFAULT_HEALING_SECTION.healing_section_image },
  },

  pricing: {
    ...DEFAULT_PRICING,
    pricing_card1_items: [...DEFAULT_PRICING.pricing_card1_items],
    pricing_card2_items: [...DEFAULT_PRICING.pricing_card2_items],
    presence_not_included: [...DEFAULT_PRICING.presence_not_included],
    presence_ending: [...DEFAULT_PRICING.presence_ending],
  },

  changeLog: [],
};

export function resolvePublishedContent(raw: unknown): SiteContent {
  const parsed = siteContentSchema.safeParse(raw);
  if (parsed.success) {
    return parsed.data;
  }
  return DEFAULT_CONTENT;
}

export const publishedContent: SiteContent = resolvePublishedContent(generatedContent);

export const siteConfig = {
  brand: {
    name: 'BanyanSutra',
    subLabel: 'Planning Help Desk, Bengaluru',
    advisorName: publishedContent.advisor.name,
    whatsappNumber: publishedContent.contact.whatsappNumber,
    whatsappDisplay: publishedContent.contact.whatsappDisplay,
    casePrefix: 'BS-BLR-2026',
    copyrightYear: 2026,
  },

  accreditationLinks: {
    nabhUrl: NABH_PUBLIC_LIST_URL,
    jciUrl: JCI_PUBLIC_LIST_URL,
  },

  whatsappMessages: {
    sendScans: "Hello Alok, I'd like to send my scans for hospital estimates.",
    askQuestion: 'Hello Alok, I have a question about BanyanSutra.',
    messageAdvisor: `Hello ${publishedContent.advisor.name}, I'd like to ask about arranging care in Bengaluru for my family.`,
  },

  howItWorks: {
    heading: 'Your journey in 4 steps',
    steps: [
      {
        number: '01',
        icon: 'scans',
        title: 'Send your scans',
        sentence:
          "Share your parent's MRI, X-ray, or reports on WhatsApp. Nothing is uploaded to this website.",
      },
      {
        number: '02',
        icon: 'estimates',
        title: 'Receive written estimates',
        sentence:
          'Usually within 24–48 hours, you get estimates from Bengaluru hospitals. Each estimate is issued in writing by the hospital.',
      },
      {
        number: '03',
        icon: 'surgeon',
        title: 'Talk to the surgeon first',
        sentence:
          'A video call with the operating surgeon, where the hospital allows it. Your family can join. You decide whether to travel.',
      },
    ] as HowItWorksStep[],
    afterNote: 'Visa invitation and airport help are arranged after you decide to go ahead.',
  },

  start: {
    heading: 'Send my scans',
    procedures: [
      'Total knee replacement',
      'Partial knee replacement',
      'Hip replacement',
      'Spine',
      'Other (I will explain)',
    ],
    companionCounts: ['0', '1', '2'],
    timelines: ['Within 30 days', '1 to 3 months', 'Exploring estimates'],
    reassurance:
      'Please send scans only on WhatsApp to this number. I will delete them after your estimates are done, unless you ask me to keep them. I do not share your name with hospitals until you say yes.',
    submitLabel: 'Prepare my WhatsApp message',
    belowButtonPrefix: 'Your details are sent via WhatsApp. Read our',
    privacyLinkLabel: 'Privacy & Medical Data Policy',
  },

  policyReviewDate: '[DATE]',

  footer: {
    disclaimer:
      'BanyanSutra is a planning help desk. We are not doctors. We do not give medical advice, diagnosis, or treatment. Doctors and hospitals decide treatment and billing.',
  },
};

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppLink(
  message: string,
  whatsappNumber: string = publishedContent.contact.whatsappNumber
): string {
  const digits = whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
