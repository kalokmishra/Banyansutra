import type { JourneyIconKey } from '../components/BanyanSutraIcons';

export type ProcedureId = 'knee' | 'dental' | 'ivf' | 'cabg';

export interface ProcedureCostProfile {
  id: ProcedureId;
  tabLabel: string;
  fullName: string;
  clinicalNote: string;
  usLabel: string;
  usCost: number;
  usBenchmarkSource: string;
  bengaluruHospitalLabel: string;
  bengaluruHospitalCost: number;
  implantOrProtocol: string;
  travelStayLabel: string;
  travelStayCost: number;
  stayDurationDays: number;
  typicalInpatientDays: string;
}

export interface HospitalQuoteRow {
  optionCode: string;
  clusterName: string;
  accreditations: string[];
  surgeonPedigree: string;
  implantProtocol: string;
  inpatientStay: string;
  estimateUsd: string;
  estimateInrApprox: string;
  exclusionsContingencies: string;
}

export interface JourneyStep {
  step: string;
  when: string;
  mode: string;
  iconKey: JourneyIconKey;
  title: string;
  whatYouReceive: string[];
  whatYouDo: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  verificationNote?: string;
}

export interface RegionalDeskHour {
  region: string;
  hours: string;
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
  13: 'one-thirteenth',
  14: 'one-fourteenth',
  15: 'one-fifteenth',
  16: 'one-sixteenth',
};

function formatMinutesAs24Hr(totalMinutes: number): string {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const hh = String(Math.floor(normalized / 60)).padStart(2, '0');
  const mm = String(normalized % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

/**
 * Computes local desk hours from IST (UTC+5:30) operating window.
 */
function formatIstWindowForUtcOffset(
  startHourIst: number,
  endHourIst: number,
  targetUtcOffsetMinutes: number
): string {
  const istOffsetMinutes = 330; // UTC+5:30
  const delta = targetUtcOffsetMinutes - istOffsetMinutes;
  const start = formatMinutesAs24Hr(startHourIst * 60 + delta);
  const end = formatMinutesAs24Hr(endHourIst * 60 + delta);
  return `${start}–${end}`;
}

export function computeRegionalDeskHours(
  startHourIst = 8,
  endHourIst = 21
): RegionalDeskHour[] {
  return [
    {
      region: 'Bengaluru (IST, UTC+5:30)',
      hours: `${formatIstWindowForUtcOffset(startHourIst, endHourIst, 330)} IST`,
    },
    {
      region: 'Nairobi (UTC+3)',
      hours: `${formatIstWindowForUtcOffset(startHourIst, endHourIst, 180)} EAT`,
    },
    {
      region: 'Muscat (UTC+4)',
      hours: `${formatIstWindowForUtcOffset(startHourIst, endHourIst, 240)} GST`,
    },
    {
      region: 'London (UTC+0 / +1)',
      hours: `${formatIstWindowForUtcOffset(startHourIst, endHourIst, 0)} GMT (${formatIstWindowForUtcOffset(startHourIst, endHourIst, 60)} BST summer)`,
    },
    {
      region: 'US Eastern',
      hours: `${formatIstWindowForUtcOffset(startHourIst, endHourIst, -300)} EST (${formatIstWindowForUtcOffset(startHourIst, endHourIst, -240)} EDT summer)`,
    },
    {
      region: 'US Pacific',
      hours: `${formatIstWindowForUtcOffset(startHourIst, endHourIst, -480)} PST (${formatIstWindowForUtcOffset(startHourIst, endHourIst, -420)} PDT summer)`,
    },
  ];
}

export function getSurgicalRatioPhrase(
  usCost: number,
  bengaluruHospitalCost: number
): string {
  if (bengaluruHospitalCost <= 0 || usCost <= bengaluruHospitalCost) {
    return 'a fraction of';
  }
  const ratio = Math.round(usCost / bengaluruHospitalCost);
  const fraction = ORDINAL_FRACTIONS[ratio] ?? `one-${ratio}th`;
  return `about ${fraction}`;
}

export function computeProcedureMetrics(profile: ProcedureCostProfile) {
  const bengaluruAllIn = profile.bengaluruHospitalCost + profile.travelStayCost;
  const netCashSaved = profile.usCost - bengaluruAllIn;
  const percentSaved = Math.round((netCashSaved / profile.usCost) * 100);
  const surgicalSharePercent = Math.round(
    (profile.bengaluruHospitalCost / profile.usCost) * 100
  );
  const surgicalRatioPhrase = getSurgicalRatioPhrase(
    profile.usCost,
    profile.bengaluruHospitalCost
  );

  return {
    bengaluruAllIn,
    netCashSaved,
    percentSaved,
    surgicalSharePercent,
    surgicalRatioPhrase,
  };
}

// TODO(owner): Fill in verified date, exchange rate, FX source, and self-pay US benchmark source before going live.
// Do NOT cite CMS as a source for US self-pay prices.
const BENCHMARK_META = {
  dataAsOf: '[DATE]',
  fxRate: '[RATE]',
  fxSource: '[FX SOURCE TO CONFIRM]',
  usBenchmarkSource: '[SOURCE TO CONFIRM]',
  visaRulesLastReviewed: '[DATE]',
};

// TODO(owner): Confirm staffed days of the week with the Bengaluru desk.
const DESK_HOURS_START_IST = 8;
const DESK_HOURS_END_IST = 21;
const REGIONAL_DESK_HOURS = computeRegionalDeskHours(
  DESK_HOURS_START_IST,
  DESK_HOURS_END_IST
);

const PROCEDURES: ProcedureCostProfile[] = [
  {
    id: 'knee',
    tabLabel: 'Knee Replacement',
    fullName: 'Total Knee Replacement (Unilateral)',
    clinicalNote: 'Robotic or navigation-assisted primary knee replacement with FDA-approved implant',
    usLabel: 'Hospital and surgeon fees (US out-of-pocket)',
    usCost: 46500,
    // TODO(owner): Confirm and cite verified self-pay benchmark source. Do not cite CMS as a self-pay source.
    usBenchmarkSource: `US self-pay benchmark (${BENCHMARK_META.usBenchmarkSource})`,
    bengaluruHospitalLabel: 'Hospital and surgeon fees (Bengaluru, incl. implant)',
    bengaluruHospitalCost: 5400,
    implantOrProtocol: 'Stryker Triathlon / DePuy Attune / Zimmer Persona (FDA-approved)',
    travelStayLabel: 'Flights and recovery stay (estimated)',
    travelStayCost: 1950,
    stayDurationDays: 14,
    typicalInpatientDays: '4–5 nights inpatient',
  },
  {
    id: 'dental',
    tabLabel: 'Full-Mouth Implants',
    fullName: 'Full-Mouth Dental Implants (All-on-6 Dual Arch)',
    clinicalNote: 'CBCT-guided titanium implants with monolithic zirconia bridges',
    usLabel: 'Hospital and surgeon fees (US self-pay)',
    usCost: 42000,
    // TODO(owner): Confirm and cite verified self-pay benchmark source.
    usBenchmarkSource: `US dual-arch self-pay benchmark (${BENCHMARK_META.usBenchmarkSource})`,
    bengaluruHospitalLabel: 'Hospital and surgeon fees (Bengaluru, All-on-6)',
    bengaluruHospitalCost: 7800,
    implantOrProtocol: 'Nobel Biocare / Straumann BLX implants + CAD/CAM Zirconia',
    travelStayLabel: 'Flights and recovery stay (estimated)',
    travelStayCost: 1850,
    stayDurationDays: 12,
    typicalInpatientDays: 'Outpatient surgical visits',
  },
  {
    id: 'ivf',
    tabLabel: 'IVF / ICSI with PGT-A',
    fullName: 'IVF / ICSI Cycle with PGT-A Embryo Screening',
    clinicalNote: 'Stimulation meds, egg retrieval, ICSI, blastocyst culture & PGT-A',
    usLabel: 'Hospital and specialist fees (US 1 cycle + meds + PGT-A)',
    usCost: 24800,
    // TODO(owner): Confirm and cite verified self-pay benchmark source.
    usBenchmarkSource: `US private clinic self-pay benchmark (${BENCHMARK_META.usBenchmarkSource})`,
    bengaluruHospitalLabel: 'Hospital and specialist fees (Bengaluru complete cycle)',
    bengaluruHospitalCost: 4200,
    implantOrProtocol: 'Time-lapse embryoscope + NGS PGT-A (up to 4 embryos) + meds',
    travelStayLabel: 'Flights and recovery stay (estimated)',
    travelStayCost: 2250,
    stayDurationDays: 18,
    typicalInpatientDays: 'Day-care retrieval & transfer',
  },
  {
    id: 'cabg',
    tabLabel: 'Off-Pump CABG',
    fullName: 'Coronary Artery Bypass Grafting (Off-Pump CABG)',
    clinicalNote: 'Beating-heart multi-vessel bypass with ICU monitoring',
    usLabel: 'Hospital and surgeon fees (US inpatient surgical bill)',
    usCost: 118000,
    // TODO(owner): Confirm and cite verified self-pay benchmark source.
    usBenchmarkSource: `US out-of-network inpatient benchmark (${BENCHMARK_META.usBenchmarkSource})`,
    bengaluruHospitalLabel: 'Hospital and surgeon fees (Bengaluru CABG)',
    bengaluruHospitalCost: 7600,
    implantOrProtocol: 'Off-pump beating-heart LIMA/RIMA graft + 2–3 days Cardiac ICU',
    travelStayLabel: 'Flights and recovery stay (estimated)',
    travelStayCost: 2400,
    stayDurationDays: 16,
    typicalInpatientDays: '7–8 nights (incl. ICU)',
  },
];

const DEFAULT_KNEE_METRICS = computeProcedureMetrics(PROCEDURES[0]);

/*
 * TODO(owner): Choose your preferred hero headline option (all 3 lead with family concern, then the offer):
 *
 * Option 1 (currently active):
 *   "Planning surgery far from home is stressful. Start with written hospital estimates and a surgeon call before you fly."
 *
 * Option 2 (includes computed cost ratio from default knee benchmark):
 *   `Worried about surgery costs or caring for parents in India? Compare Bengaluru hospital estimates—${DEFAULT_KNEE_METRICS.surgicalRatioPhrase} the US surgical bill.`
 *
 * Option 3 (short, calm, direct):
 *   "Need trusted surgery in Bengaluru for yourself or your parents? See hospital billing estimates and meet your surgeon on video first."
 */
const ACTIVE_HERO_HEADLINE =
  'Planning surgery far from home is stressful. Start with written hospital estimates and a surgeon call before you fly.';

export const siteConfig = {
  brand: {
    name: 'BanyanSutra',
    subLabel: 'Patient Concierge Desk • Bengaluru',
    advisorName: 'Alok',
    officeLocation: 'Bengaluru, Karnataka, India',
    utilityBarText:
      'BENGALURU DESK: OPEN • ₹0 FEE TO YOU • DIRECT PAYMENT TO HOSPITAL',
    whatsappNumber: '917814681855',
    whatsappDisplay: '+91 78146 81855',
    deskDays: 'Mon–Sat [CONFIRM]',
    regionalDeskHours: REGIONAL_DESK_HOURS,
    casePrefix: 'BS-BLR-2026',
    copyrightYear: 2026,
  },

  benchmarkDisclosure: {
    ...BENCHMARK_META,
    summaryLine: `Last updated: ${BENCHMARK_META.dataAsOf}. Indicative, anonymized figures only. Currency conversions use ${BENCHMARK_META.fxRate} (FX source: ${BENCHMARK_META.fxSource}). Final estimates come directly from each hospital’s billing desk.`,
    likeForLikeNote:
      'US figure excludes post-discharge care, travel, and rehab. Compare like with like.',
    hospitalIssuedExplanation:
      'Each estimate is issued directly by the hospital’s international billing desk and is not written or changed by BanyanSutra.',
  },

  navLinks: [
    { label: 'How It Works', href: '#recovery-timeline' },
    { label: 'Cost Comparison', href: '#the-math' },
    { label: 'Hospital Estimates', href: '#hospital-quotes' },
    { label: 'Why BanyanSutra', href: '#why-banyansutra' },
    { label: 'How We Get Paid', href: '#how-we-get-paid' },
  ],

  hero: {
    eyebrow: 'For families abroad, and NRIs caring for parents in India',
    headline: ACTIVE_HERO_HEADLINE,
    subheadline:
      'Send your scans. Within 24–48 hours, you receive written billing estimates from three NABH/JCI hospitals in Bengaluru, take a 15-minute video call with the operating surgeon together with your family, and decide whether to travel.',
    primaryCta: 'Send my scans',
    secondaryCta: 'Ask a question on WhatsApp',
    computedRatioHighlight: `For a standard knee replacement, Bengaluru hospital fees are ${DEFAULT_KNEE_METRICS.surgicalRatioPhrase} the US benchmark (${DEFAULT_KNEE_METRICS.surgicalSharePercent}% of the US surgical bill), with internationally trained surgeons and FDA-approved implants.`,
    fundingDisclosure:
      'How we are funded: Partner hospitals pay BanyanSutra a facilitation fee from their international outreach budgets. You pay ₹0 to BanyanSutra. This fee does not change your hospital bill, which matches what you would pay walking in without help.',
    valuePoints: [
      {
        label: '₹0 fee to your family',
        detail: 'Funded by partner hospital outreach budgets; same walk-in hospital bill.',
      },
      {
        label: 'Estimates from 3 hospitals in 24–48 hrs',
        detail: 'Issued by each hospital’s billing desk, not changed by us.',
      },
      {
        label: '15-min surgeon video call first',
        detail: 'Family abroad can join before you book any flight. You decide.',
      },
    ],
  },

  coveredProceduresSummary:
    'Total Knee Replacement, Full-Mouth Dental Implants, IVF/ICSI with PGT-A, Off-Pump CABG, and other specialties on request.',

  procedures: PROCEDURES,

  sampleQuotesByProcedure: {
    knee: [
      {
        optionCode: 'Option A',
        clusterName: 'South Bengaluru JCI Tertiary Hospital',
        accreditations: ['JCI', 'NABH'],
        surgeonPedigree: 'MS Ortho, Fellowship in Joint Reconstruction (Hospital for Special Surgery, NY)',
        implantProtocol: 'DePuy Synthes Attune Cruciate-Retaining + Robotic Assist',
        inpatientStay: '4 nights (Private Single Room)',
        estimateUsd: '$5,450',
        estimateInrApprox: 'INR at [RATE]',
        exclusionsContingencies: 'Pre-existing cardiac workups, extra ICU days if required, home walker',
      },
      {
        optionCode: 'Option B',
        clusterName: 'North Bengaluru Quaternary Care Center',
        accreditations: ['NABH', 'ISO 9001'],
        surgeonPedigree: 'MS Ortho, FRCS (Edinburgh), Arthroplasty Fellowship (UK)',
        implantProtocol: 'Stryker Triathlon Titanium + Computer Navigation',
        inpatientStay: '5 nights (Deluxe Single Room)',
        estimateUsd: '$5,100',
        estimateInrApprox: 'INR at [RATE]',
        exclusionsContingencies: 'Blood transfusion units, extended inpatient rehab beyond Day 5',
      },
      {
        optionCode: 'Option C',
        clusterName: 'East Bengaluru Specialty Orthopedic Institute',
        accreditations: ['JCI', 'NABH'],
        surgeonPedigree: 'DNB Ortho, Adult Reconstruction Fellowship (Munich, Germany)',
        implantProtocol: 'Zimmer Biomet Persona Personalized Knee System',
        inpatientStay: '4 nights (Private Single Room)',
        estimateUsd: '$5,680',
        estimateInrApprox: 'INR at [RATE]',
        exclusionsContingencies: 'Unrelated specialist cross-consults, take-home DVT prophylaxis meds',
      },
    ],
    dental: [
      {
        optionCode: 'Option A',
        clusterName: 'South Bengaluru JCI Tertiary Hospital',
        accreditations: ['JCI', 'NABH'],
        surgeonPedigree: 'MDS Prosthodontics, Implantology Fellowship (Bern, Switzerland)',
        implantProtocol: 'Straumann BLX Titanium (12 implants) + Monolithic Zirconia',
        inpatientStay: 'Outpatient (3 clinical visits over 10 days)',
        estimateUsd: '$8,100',
        estimateInrApprox: 'INR at [RATE]',
        exclusionsContingencies: 'Sinus lift / extensive bone grafting ($450–$900 if CBCT indicates)',
      },
      {
        optionCode: 'Option B',
        clusterName: 'North Bengaluru Quaternary Care Center',
        accreditations: ['NABH', 'ISO 9001'],
        surgeonPedigree: 'MDS Oral & Maxillofacial Surgery, Diplomate ICOI (USA)',
        implantProtocol: 'Nobel Biocare NobelActive (12 implants) + Milled Zirconia',
        inpatientStay: 'Outpatient (4 clinical visits over 12 days)',
        estimateUsd: '$7,650',
        estimateInrApprox: 'INR at [RATE]',
        exclusionsContingencies: 'IV conscious sedation anesthesiologist fee ($320), zygomatic upgrade',
      },
      {
        optionCode: 'Option C',
        clusterName: 'East Bengaluru Maxillofacial & Implant Center',
        accreditations: ['NABH', 'ISO 13485'],
        surgeonPedigree: 'MDS Prosthodontics, Digital Implant Fellowship (UCLA)',
        implantProtocol: 'Osstem TSIII / Nobel Biocare Hybrid + Photogrammetry Bridge',
        inpatientStay: 'Outpatient (3 clinical visits over 9 days)',
        estimateUsd: '$7,200',
        estimateInrApprox: 'INR at [RATE]',
        exclusionsContingencies: 'Complex impacted extractions, night-guard occlusal splint',
      },
    ],
    ivf: [
      {
        optionCode: 'Option A',
        clusterName: 'South Bengaluru JCI Tertiary Hospital',
        accreditations: ['JCI', 'NABH'],
        surgeonPedigree: 'MD OBG, Fellowship in Reproductive Medicine (Imperial College London)',
        implantProtocol: 'Antagonist Protocol + ICSI + Time-Lapse + PGT-A (4 embryos)',
        inpatientStay: 'Day-care (OPU + Frozen Embryo Transfer)',
        estimateUsd: '$4,350',
        estimateInrApprox: 'INR at [RATE]',
        exclusionsContingencies: 'Additional embryo biopsies beyond 4 ($240/embryo), annual cryo renewal',
      },
      {
        optionCode: 'Option B',
        clusterName: 'North Bengaluru Quaternary Care Center',
        accreditations: ['NABH', 'ISO 9001'],
        surgeonPedigree: 'MS OBG, Clinical Embryology & ART Training (Singapore)',
        implantProtocol: 'Individualized Stimulation + ICSI + Blastocyst Culture + PGT-A',
        inpatientStay: 'Day-care (18-day monitored local stay)',
        estimateUsd: '$4,050',
        estimateInrApprox: 'INR at [RATE]',
        exclusionsContingencies: 'High-dose gonadotropin variance (>3000 IU), surgical sperm retrieval',
      },
      {
        optionCode: 'Option C',
        clusterName: 'East Bengaluru Reproductive Medicine Institute',
        accreditations: ['NABH', 'NABL'],
        surgeonPedigree: 'MD OBG, Reproductive Endocrinology Fellowship (Cleveland Clinic)',
        implantProtocol: 'Dual-Stim Option + ICSI + NGS PGT-A + Endometrial Receptivity',
        inpatientStay: 'Day-care (16–18 days local monitoring)',
        estimateUsd: '$4,480',
        estimateInrApprox: 'INR at [RATE]',
        exclusionsContingencies: 'ERA/EMMA testing if needed, donor gamete bank charges',
      },
    ],
    cabg: [
      {
        optionCode: 'Option A',
        clusterName: 'South Bengaluru JCI Tertiary Hospital',
        accreditations: ['JCI', 'NABH'],
        surgeonPedigree: 'MCh CTVS, Cardiothoracic Fellowship (Cleveland Clinic, OH)',
        implantProtocol: 'Total Arterial Off-Pump Beating-Heart CABG (LIMA/RIMA)',
        inpatientStay: '7 nights (2 ICU + 5 Private Ward)',
        estimateUsd: '$7,850',
        estimateInrApprox: 'INR at [RATE]',
        exclusionsContingencies: 'IABP balloon pump if low EF (<30%), additional ICU days ($420/day)',
      },
      {
        optionCode: 'Option B',
        clusterName: 'North Bengaluru Quaternary Care Center',
        accreditations: ['NABH', 'ISO 9001'],
        surgeonPedigree: 'MCh CTVS, FRCS (CTH, London)',
        implantProtocol: 'Off-Pump Multi-Vessel CABG + Intraoperative Transit-Time Flowmetry',
        inpatientStay: '8 nights (3 Cardiac ICU + 5 Private Ward)',
        estimateUsd: '$7,400',
        estimateInrApprox: 'INR at [RATE]',
        exclusionsContingencies: 'Concomitant valve repair, renal dialysis, special blood products',
      },
      {
        optionCode: 'Option C',
        clusterName: 'East Bengaluru Heart & Vascular Institute',
        accreditations: ['JCI', 'NABH'],
        surgeonPedigree: 'MCh CTVS, Minimally Invasive Cardiac Fellowship (Leipzig)',
        implantProtocol: 'MICS / Off-Pump CABG + Post-Op Cardiac Rehab Protocol',
        inpatientStay: '7 nights (2 ICU + 5 Single Room)',
        estimateUsd: '$8,150',
        estimateInrApprox: 'INR at [RATE]',
        exclusionsContingencies: 'Pre-op coronary angiogram if older than 6 months, discharge meds',
      },
    ],
  } as Record<ProcedureId, HospitalQuoteRow[]>,

  quoteChecklist: {
    included: [
      'Operating surgeon, assistant surgeon, and anesthesiologist professional fees',
      'Operating theater (OT) charges, surgical consumables, and anesthesia gases',
      'FDA/CE-approved implant or prosthesis with sealed manufacturer barcode & warranty card',
      'Standard private single inpatient room (with sofa/bed for 1 family companion)',
      'Routine inpatient nursing, standard post-op labs, and inpatient physiotherapy sessions',
      'Official stamped hospital billing dossier for insurance, tax, or HSA/FSA records',
    ],
    excluded: [
      'Extra ICU or ward nights beyond the standard stay duration listed in the estimate',
      'Pre-existing condition evaluations (e.g., cardiology, nephrology, or pulmonology consults)',
      'Blood or plasma transfusion units and specialized cross-matching charges',
      'Take-home discharge medications, orthopedic braces, or outpatient dressings',
      'Voluntary room upgrades from Private Single to Deluxe Suite or Executive Floor',
      'Airfare, Indian e-Medical Visa government fees, and recovery apartment rent',
    ],
  },

  whyBanyanSutra: {
    kicker: 'WHY BANYANSUTRA',
    heading: 'Steady roots in Bengaluru. One clear thread for your family.',
    story:
      "Like a banyan tree's aerial roots that become steady supporting trunks, we act as your grounded support system in Bengaluru—while Sutra is the single connecting thread simplifying quotes, visas, doctor visits, and recovery.",
    audienceNote:
      'For families traveling from East Africa, the GCC, the UK, and North America, and for NRIs arranging hospital care for parents in India.',
  },

  fiduciaryManifesto: {
    kicker: 'HOW WE GET PAID · NO PATIENT FUNDS HANDLED',
    heading: 'Why you pay us ₹0—and why your money goes straight to the hospital.',
    intro:
      'You should always know who pays an advisor and where your money goes. We keep clinical billing directly between your family and the hospital.',
    pillars: [
      {
        number: '01',
        title: 'Direct Payment to Hospital (No Patient Funds Handled)',
        body: 'BanyanSutra never collects, holds, or routes your surgical funds. You pay every rupee or dollar directly at the hospital’s official International Billing Desk by wire transfer, Wise, or card. Receipts are issued directly under the hospital’s legal tax ID.',
        ruleTag: 'YOUR PAYMENT → HOSPITAL BILLING DESK ONLY',
      },
      {
        number: '02',
        title: 'Hospital-Funded Facilitation With Walk-In Rate Parity',
        body: 'Partner NABH and JCI hospitals in Bengaluru set aside international outreach budgets to support overseas families. When we organize your scans, arrange your 15-minute surgeon video call, request your Visa Invitation Letter, and support you on the ground, the partner hospital pays us a facilitation fee from that budget. You pay ₹0 to BanyanSutra, and your hospital bill matches what you would pay walking in without help.',
        ruleTag: 'FACILITATION FEE → PAID BY PARTNER HOSPITAL OUTREACH BUDGET',
      },
    ],
  },

  journeySteps: [
    {
      step: '01',
      when: 'Within 24–48 hours',
      mode: 'Written Estimates',
      iconKey: 'estimate',
      title: 'Estimates From 3 Hospitals',
      whatYouReceive: [
        'Written billing estimates issued by 3 NABH/JCI hospitals in Bengaluru, not changed by us',
        'Implant brands, room type, and exclusions listed line by line',
        'Plain-language walkthrough of every line item',
      ],
      whatYouDo: 'Send your recent scans and medication list via WhatsApp.',
    },
    {
      step: '02',
      when: 'Before you book a flight',
      mode: 'First Step in Trust',
      iconKey: 'consult',
      title: '15-Minute Surgeon Video Call',
      whatYouReceive: [
        'A 15-minute Zoom or WhatsApp call with the operating surgeon',
        'A multi-party link so family members abroad can join the same call',
        'Space to ask about approach, implants, and recovery timeline—with zero pressure',
      ],
      whatYouDo: 'Join with your family and decide whether you want to proceed.',
    },
    {
      step: '03',
      when: 'Before travel (Days 3–7)',
      mode: 'Visa Paperwork',
      iconKey: 'visa',
      title: 'Medical Visa & Invitation Letter',
      whatYouReceive: [
        'An official hospital Visa Invitation Letter covering you and 1–2 family attendants',
        'A clear paperwork checklist for the official Indian government portal',
        'Confirmed hospital clinic appointment dates',
      ],
      whatYouDo: 'Share passport bio pages and submit your visa application online.',
    },
    {
      step: '04',
      when: 'Arrival day in Bengaluru',
      mode: 'Airport Pickup',
      iconKey: 'arrival',
      title: 'Airport Pickup & Shelter',
      whatYouReceive: [
        'Pickup at Kempegowda International Airport (BLR), with wheelchair help if needed',
        'Transfer to a quiet recovery stay near your hospital area',
        'Practical help with a local SIM card and settling in',
      ],
      whatYouDo: 'Share your flight number and arrival mobility needs.',
    },
    {
      step: '05',
      when: 'During hospital days',
      mode: 'Beside-You Support',
      iconKey: 'advocacy',
      title: 'In-Person Hospital Help',
      whatYouReceive: [
        'In-person help at admission, pre-op tests, billing desk checks, and discharge',
        'Verification that your hospital bill matches the pre-travel estimate',
        'Daily WhatsApp updates for family members abroad',
      ],
      whatYouDo: 'Pay hospital bills directly at the hospital international counter.',
    },
    {
      step: '06',
      when: 'After discharge & return home',
      mode: 'Recovery & Follow-Up',
      iconKey: 'recovery',
      title: 'Recovery Stay & Follow-Up',
      whatYouReceive: [
        'Recovery stay near the hospital cluster plus home physiotherapy coordination',
        'Help with current FRRO paperwork requirements and discharge records',
        'Surgeon-issued fit-to-fly clearance coordinated by the hospital, plus follow-up after you return home',
      ],
      whatYouDo: 'Rest, follow your surgeon’s rehab plan, and share updates when home.',
    },
  ] as JourneyStep[],

  logisticsNotes: {
    visaAndFrro:
      `Medical Visa & FRRO: Check current government requirements (indianvisaonline.gov.in and indianfrro.gov.in). Processing times and registration rules change. Last reviewed: ${BENCHMARK_META.visaRulesLastReviewed}.`,
    airportTransfers:
      'BLR airport transfers: Typical off-peak drive times; traffic varies by hospital area and time of day.',
  },

  intakeForm: {
    reassuranceAboveForm:
      "Only the details needed to prepare your estimate. Please don't send medical reports through this form.",
    patientRelations: ['Myself', 'My Parent(s)', 'Spouse / Family Member'],
    companionCounts: ['Traveling Solo', '1 Family Attendant', '2 Family Attendants'],
    travelWindows: ['Within 30 days', '1–3 months', 'Exploring estimates'],
    privacyNotice:
      'Your details are sent via WhatsApp. Do not send medical reports through this form; you will be asked to share scans securely.',
    requiredDocuments: [
      {
        id: 'passport',
        title: 'Passport bio page (for you + 1–2 companions)',
        detail: 'Needed only when you ask the hospital to issue an official Visa Invitation Letter.',
      },
      {
        id: 'imaging',
        title: 'Latest MRI, X-ray, dental OPG/CBCT, or lab summary',
        detail: 'Shared securely after your WhatsApp thread opens—never uploaded into this web form.',
      },
      {
        id: 'meds',
        title: 'Current medication list & medical history',
        detail: 'Include blood thinners, diabetes, blood pressure meds, or prior cardiac stents.',
      },
    ],
  },

  faqs: [
    {
      id: 'complication',
      question:
        'What if there is a surgical complication and I have to stay in Bengaluru longer than planned?',
      answer:
        'Before you book a flight, every hospital billing estimate lists daily ICU and extra ward rates in writing. We coordinate with tertiary and quaternary hospitals that have 24/7 ICU and multi-specialty support. If your operating surgeon advises a longer stay, our desk helps extend your recovery apartment at the daily rate, assists with flight changes, and supports current FRRO extension paperwork.',
      verificationNote: 'Per-day ICU and extra ward rates are listed in each hospital’s 24–48 hour estimate.',
    },
    {
      id: 'parents-in-india',
      question:
        'I live abroad and want to arrange care for my parents in India—how does this work?',
      answer:
        'You can join the 15-minute video call with the operating surgeon on the same Zoom or WhatsApp call as your parents before anyone travels. In Bengaluru, our coordinator provides in-person help for airport pickup, hospital admission, pre-op tests, billing checks, and recovery stay coordination, and sends daily updates to your family WhatsApp thread.',
      verificationNote: 'One WhatsApp thread connects your parent, companions, family abroad, and Alok’s desk.',
    },
    {
      id: 'verify-credentials',
      question:
        'How do I verify that the doctor and hospital accreditations are genuine?',
      answer:
        'Each hospital-issued estimate names the hospital’s legal entity and the proposed surgeon. You can verify JCI accreditation directly at jointcommissioninternational.org, NABH accreditation at nabh.co, and doctor registration on the National Medical Commission (NMC) or Karnataka Medical Council (KMC) registries before deciding.',
      verificationNote: 'Verify JCI at jointcommissioninternational.org · Verify NABH at nabh.co',
    },
    {
      id: 'upfront-fee',
      question: 'Do I pay anything upfront to receive the three hospital estimates?',
      answer:
        'No. You pay ₹0 to BanyanSutra to receive written estimates from three NABH/JCI hospitals within 24–48 hours or to take the 15-minute surgeon video call. Partner hospitals pay BanyanSutra a facilitation fee from their international outreach budgets, and your hospital bill matches the walk-in rate. You decide whether to proceed.',
      verificationNote: '₹0 fee to your family · No patient funds handled by BanyanSutra.',
    },
  ] as FaqItem[],

  footer: {
    legalDisclaimer:
      'BanyanSutra is a non-clinical patient concierge desk in Bengaluru. We do not provide medical advice, diagnosis, clinical clearance, or treatment, and we never handle patient funds. All clinical decisions, surgical care, and billing are delivered exclusively by licensed physicians at accredited partner hospitals.',
    copyrightNote: 'Bengaluru, Karnataka, India · Direct Payment to Hospital',
  },
};

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.brand.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
