export type StepIconKey = 'scans' | 'estimates' | 'surgeon';

export interface HowItWorksStep {
  number: string;
  icon: StepIconKey;
  title: string;
  sentence: string;
}

const ORDINAL_FRACTIONS: Record<number, string> = {
  2: 'half',
  3: 'one-third',
  4: 'one-fourth',
  5: 'one-fifth',
  6: 'one-sixth',
  7: 'one-seventh',
  8: 'one-eighth',
  9: 'one-ninth',
  10: 'one-tenth',
  11: 'one-eleventh',
  12: 'one-twelfth',
};

export function computeRatioPhrase(
  usBenchmark: number,
  bengaluruSurgicalFee: number
): string {
  if (bengaluruSurgicalFee <= 0 || usBenchmark <= bengaluruSurgicalFee) {
    return 'a fraction of';
  }
  const roundedRatio = Math.round(usBenchmark / bengaluruSurgicalFee);
  const fraction = ORDINAL_FRACTIONS[roundedRatio] ?? `one-${roundedRatio}th`;
  return `about ${fraction}`;
}

const US_BENCHMARK = 46500;
const BENGALURU_SURGICAL_FEE = 5400;
const FLIGHTS_AND_STAY = 1950;
const ALL_IN_TOTAL = BENGALURU_SURGICAL_FEE + FLIGHTS_AND_STAY;
const RATIO_PHRASE = computeRatioPhrase(US_BENCHMARK, BENGALURU_SURGICAL_FEE);

export const siteConfig = {
  brand: {
    name: 'BanyanSutra',
    subLabel: 'Patient Concierge Desk, Bengaluru',
    advisorName: 'Alok',
    whatsappNumber: '917814681855',
    whatsappDisplay: '+91 78146 81855',
    casePrefix: 'BS-BLR-2026',
    copyrightYear: 2026,
  },

  whatsappMessages: {
    sendScans: "Hello Alok, I'd like to send my scans for hospital estimates.",
    askQuestion: 'Hello Alok, I have a question about BanyanSutra.',
    messageAlok: "Hello Alok, I'd like to ask about arranging care in Bengaluru for my family.",
  },

  hero: {
    eyebrow: 'For families abroad, and NRIs caring for parents in India',
    heading: "Planning surgery far from home? You don't have to figure it out alone.",
    subline:
      "Send your scans. Within 24–48 hours, you'll have written estimates from three Bengaluru hospitals. Then speak with the surgeon, with your family on the call, before you book a flight.",
    primaryCta: 'Send my scans',
    secondaryCta: 'Ask a question on WhatsApp',
    microcopy: 'No fee to you. You pay the hospital directly.',
    photoSrc: '/images/hero.jpg',
    photoAlt:
      'Sunlit Bengaluru veranda overlooking a banyan tree with a notebook and hospital folders on a warm wooden desk',
  },

  howItWorks: {
    heading: 'Three steps, one at a time',
    steps: [
      {
        number: '01',
        icon: 'scans',
        title: 'Send your scans',
        sentence:
          'Share your MRI, X-ray, or dental scan on WhatsApp. Nothing is uploaded to this website.',
      },
      {
        number: '02',
        icon: 'estimates',
        title: 'Receive three written estimates',
        sentence:
          "Within 24–48 hours, you get estimates from three Bengaluru hospitals, each issued by the hospital's billing desk.",
      },
      {
        number: '03',
        icon: 'surgeon',
        title: 'Talk to the surgeon first',
        sentence:
          'A 15-minute video call with the operating surgeon. Your family can join. You decide whether to travel.',
      },
    ] as HowItWorksStep[],
    afterNote: 'Visa invitation and airport help are arranged after you decide to go ahead.',
  },

  cost: {
    heading: 'What it costs your family',
    procedureLabel: 'Total Knee Replacement (unilateral, indicative benchmark)',
    usBenchmark: US_BENCHMARK,
    usLabel: 'US hospital and surgeon fees',
    // TODO(owner): Replace [SOURCE TO CONFIRM] with verified self-pay US benchmark source.
    usSource: '[SOURCE TO CONFIRM]',
    usCaption: 'US out-of-pocket benchmark, source to confirm',
    bengaluruSurgicalFee: BENGALURU_SURGICAL_FEE,
    bengaluruLabel: 'Bengaluru hospital and surgeon fees',
    bengaluruCaption: 'incl. FDA-approved implant',
    flightsAndStay: FLIGHTS_AND_STAY,
    flightsAndStayLabel: 'Flights and recovery stay (estimated)',
    allInTotal: ALL_IN_TOTAL,
    ratioPhrase: RATIO_PHRASE,
    ratioSentence: `Hospital and surgeon fees in Bengaluru are ${RATIO_PHRASE} of the US figure.`,
    fundingDisclosure:
      'Partner hospitals pay BanyanSutra a facilitation fee from their international outreach budgets. You pay nothing to BanyanSutra. Your hospital bill is the same as walking in without help.',
    likeForLikeNote:
      'US figure excludes post-discharge care, travel, and rehab. Compare like with like.',
    // TODO(owner): Replace [DATE] and [RATE] before going live.
    dataAsOf: '[DATE]',
    fxRate: '[RATE]',
    detailsFootnote:
      'Indicative figures. Last updated: [DATE]. Currency: [RATE]. Final estimates come from each hospital’s billing desk.',
  },

  people: {
    heading: 'Someone who will reply',
    photoSrc: '/images/alok.jpg',
    photoAlt: 'Alok at his desk in Bengaluru in warm natural daylight',
    /*
     * TODO(owner): Replace `[OWNER TO WRITE]` below with Alok's own words before launch.
     * Suggested draft for review:
     * "I'm Alok. I reply to every message myself. Tell me where you're writing from and what the surgeon has recommended, and I'll explain the next step in plain language."
     */
    note: '[OWNER TO WRITE]',
    ctaLabel: 'Message Alok on WhatsApp',
  },

  start: {
    heading: 'Start with your scans',
    procedures: [
      'Total Knee Replacement',
      'Full-Mouth Dental Implants',
      'IVF / ICSI with PGT-A',
      'Off-Pump CABG',
      'Other specialty on request',
    ],
    reassurance:
      "Only the details needed to prepare your estimate. Please don't send medical reports here.",
    submitLabel: 'Prepare my WhatsApp message',
    belowButtonPrefix: 'Your details are sent via WhatsApp. Read our',
    privacyLinkLabel: 'Privacy & Medical Data Policy',
  },

  policyReviewDate: '[DATE]',

  footer: {
    disclaimer:
      'BanyanSutra is a non-clinical concierge desk. We do not provide medical advice, diagnosis, clinical clearance, or treatment. We never handle patient funds. Clinical decisions and billing are delivered by licensed physicians at accredited partner hospitals.',
  },
};

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${siteConfig.brand.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
