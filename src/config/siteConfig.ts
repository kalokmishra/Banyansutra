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
  window: string;
  mode: string;
  iconKey: JourneyIconKey;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  verificationNote?: string;
}

export const siteConfig = {
  brand: {
    name: 'BanyanSutra',
    subLabel: 'Independent Patient Concierge • Bengaluru',
    advisorName: 'Alok',
    officeLocation: 'Indiranagar & Hebbal, Bengaluru, Karnataka, India',
    utilityBarText:
      'BENGALURU DESK: OPEN • ₹0 PATIENT FEE • UNEDITED HOSPITAL BILLING DESK QUOTES',
    whatsappNumber: '919999999999',
    whatsappDisplay: '+91 99999 99999',
    deskHours: 'Mon–Sat · 08:00–21:00 IST (Nairobi, Muscat, London & US time zones)',
    casePrefix: 'BS-BLR-2026',
  },

  navLinks: [
    { label: 'The Math', href: '#the-math' },
    { label: 'Hospital Estimates', href: '#hospital-quotes' },
    { label: 'Why BanyanSutra', href: '#how-we-get-paid' },
    { label: 'Patient Journey', href: '#recovery-timeline' },
  ],

  hero: {
    kicker: 'FOR INTERNATIONAL PATIENTS (EAST AFRICA, GCC, UK/US) & GLOBAL NRIs · BENGALURU',
    headline:
      'Same FDA-approved implants. US-fellowship surgeons. One-fifth the surgical bill.',
    subheadline:
      'Whether you are traveling from Nairobi, Muscat, London, or Seattle—or coordinating surgery for aging parents in India—skip opaque middlemen. Share your MRI or dental scans, compare unedited hospital estimates from 3 NABH/JCI hospitals in Bengaluru within 24–48 hours, and take a 15-minute surgeon video consult before you book a flight.',
    primaryCta: 'Request 3 Unedited Hospital Estimates',
    secondaryCta: 'Message Alok at BanyanSutra on WhatsApp',
    fiduciaryStrip: [
      {
        label: '₹0 Patient Fee',
        detail: 'Funded by hospital outreach budgets',
      },
      {
        label: 'Unedited Hospital Billing Desk Quotes',
        detail: 'Original stamped PDFs in 24–48 hours',
      },
      {
        label: 'Direct Payment to Hospital (We Never Handle Patient Funds)',
        detail: 'Settled directly at the hospital counter',
      },
    ],
  },

  procedures: [
    {
      id: 'knee',
      tabLabel: 'Knee Replacement',
      fullName: 'Total Knee Replacement (Unilateral)',
      clinicalNote: 'Robotic or navigation-assisted primary TKR with US/Swiss prosthesis',
      usLabel: 'US Hospital & Surgeon (Out-of-Pocket)',
      usCost: 46500,
      usBenchmarkSource: 'US self-pay / high-deductible inpatient benchmark (FAIR Health / CMS)',
      bengaluruHospitalLabel: 'Bengaluru JCI Hospital (incl. US-made implant)',
      bengaluruHospitalCost: 5400,
      implantOrProtocol: 'Stryker Triathlon / DePuy Attune / Zimmer Persona (FDA-approved)',
      travelStayLabel: 'Est. Flight + 14-Night Recovery Stay + Airport Transfers',
      travelStayCost: 1950,
      stayDurationDays: 14,
      typicalInpatientDays: '4–5 nights inpatient',
    },
    {
      id: 'dental',
      tabLabel: 'Full-Mouth Implants',
      fullName: 'Full-Mouth Dental Implants (All-on-6 Dual Arch)',
      clinicalNote: 'CBCT-guided titanium implants with monolithic zirconia bridges',
      usLabel: 'US Prosthodontist & Surgical Center',
      usCost: 42000,
      usBenchmarkSource: 'US dual-arch All-on-6 zirconia self-pay average (2026)',
      bengaluruHospitalLabel: 'Bengaluru Accredited Dental Hospital (All-on-6)',
      bengaluruHospitalCost: 7800,
      implantOrProtocol: 'Nobel Biocare / Straumann BLX implants + CAD/CAM Zirconia',
      travelStayLabel: 'Est. Flight + 12-Night Recovery Stay + Airport Transfers',
      travelStayCost: 1850,
      stayDurationDays: 12,
      typicalInpatientDays: 'Outpatient surgical protocol',
    },
    {
      id: 'ivf',
      tabLabel: 'IVF Cycle',
      fullName: 'IVF / ICSI Cycle with PGT-A Embryo Screening',
      clinicalNote: 'Stimulation meds, egg retrieval, ICSI, blastocyst culture & PGT-A',
      usLabel: 'US Fertility Clinic (1 Cycle + Meds + PGT-A)',
      usCost: 24800,
      usBenchmarkSource: 'US private fertility clinic self-pay average incl. gonadotropins',
      bengaluruHospitalLabel: 'Bengaluru NABH Fertility Center (Complete Cycle)',
      bengaluruHospitalCost: 4200,
      implantOrProtocol: 'Time-lapse embryoscope + NGS PGT-A (up to 4 embryos) + meds',
      travelStayLabel: 'Est. Flight + 18-Night Recovery Stay + Airport Transfers',
      travelStayCost: 2250,
      stayDurationDays: 18,
      typicalInpatientDays: 'Day-care retrieval & transfer',
    },
    {
      id: 'cabg',
      tabLabel: 'Cardiac CABG',
      fullName: 'Coronary Artery Bypass Grafting (Off-Pump CABG)',
      clinicalNote: 'Beating-heart triple/quadruple vessel bypass with ICU monitoring',
      usLabel: 'US Cardiac Center (Inpatient Surgical Bill)',
      usCost: 118000,
      usBenchmarkSource: 'US uninsured / out-of-network inpatient CABG surgical average',
      bengaluruHospitalLabel: 'Bengaluru JCI Heart Institute (CABG Estimate)',
      bengaluruHospitalCost: 7600,
      implantOrProtocol: 'Off-pump beating-heart LIMA/RIMA graft + 2–3 days Cardiac ICU',
      travelStayLabel: 'Est. Flight + 16-Night Recovery Stay + Airport Transfers',
      travelStayCost: 2400,
      stayDurationDays: 16,
      typicalInpatientDays: '7–8 nights (incl. ICU)',
    },
  ] as ProcedureCostProfile[],

  sampleQuotesByProcedure: {
    knee: [
      {
        optionCode: 'Option A',
        clusterName: 'Bannerghatta Rd JCI Tertiary Hospital',
        accreditations: ['JCI', 'NABH'],
        surgeonPedigree: 'MS Ortho, Fellowship in Joint Reconstruction (Hospital for Special Surgery, NY) · 21 yrs',
        implantProtocol: 'DePuy Synthes Attune Cruciate-Retaining + Robotic Assist',
        inpatientStay: '4 nights (Private Single Room)',
        estimateUsd: '$5,450',
        estimateInrApprox: '≈ ₹4.55L',
        exclusionsContingencies: 'Pre-existing cardiac clearance, extra ICU days if required, home walker',
      },
      {
        optionCode: 'Option B',
        clusterName: 'Hebbal Quaternary Care Center',
        accreditations: ['NABH', 'ISO 9001'],
        surgeonPedigree: 'MS Ortho, FRCS (Edinburgh), Arthroplasty Fellowship (UK) · 18 yrs',
        implantProtocol: 'Stryker Triathlon Titanium + Computer Navigation',
        inpatientStay: '5 nights (Deluxe Single Room)',
        estimateUsd: '$5,100',
        estimateInrApprox: '≈ ₹4.26L',
        exclusionsContingencies: 'Blood transfusion units, extended inpatient rehab beyond Day 5',
      },
      {
        optionCode: 'Option C',
        clusterName: 'Whitefield Specialty Orthopedic Institute',
        accreditations: ['JCI', 'NABH'],
        surgeonPedigree: 'DNB Ortho, Adult Reconstruction Fellowship (Munich, Germany) · 16 yrs',
        implantProtocol: 'Zimmer Biomet Persona Personalized Knee System',
        inpatientStay: '4 nights (Private Single Room)',
        estimateUsd: '$5,680',
        estimateInrApprox: '≈ ₹4.74L',
        exclusionsContingencies: 'Unrelated specialist cross-consults, take-home DVT prophylaxis meds',
      },
    ],
    dental: [
      {
        optionCode: 'Option A',
        clusterName: 'Bannerghatta Rd JCI Tertiary Hospital',
        accreditations: ['JCI', 'NABH'],
        surgeonPedigree: 'MDS Prosthodontics, Implantology Fellowship (Bern, Switzerland) · 17 yrs',
        implantProtocol: 'Straumann BLX Titanium (12 implants) + Monolithic Zirconia',
        inpatientStay: 'Outpatient (3 clinical visits over 10 days)',
        estimateUsd: '$8,100',
        estimateInrApprox: '≈ ₹6.76L',
        exclusionsContingencies: 'Sinus lift / extensive bone grafting ($450–$900 if CBCT indicates)',
      },
      {
        optionCode: 'Option B',
        clusterName: 'Hebbal Quaternary Care Center',
        accreditations: ['NABH', 'ISO 9001'],
        surgeonPedigree: 'MDS Oral & Maxillofacial Surgery, Diplomate ICOI (USA) · 19 yrs',
        implantProtocol: 'Nobel Biocare NobelActive (12 implants) + Milled Zirconia',
        inpatientStay: 'Outpatient (4 clinical visits over 12 days)',
        estimateUsd: '$7,650',
        estimateInrApprox: '≈ ₹6.39L',
        exclusionsContingencies: 'IV conscious sedation anesthesiologist fee ($320), zygomatic upgrade',
      },
      {
        optionCode: 'Option C',
        clusterName: 'Whitefield Maxillofacial & Implant Center',
        accreditations: ['NABH', 'ISO 13485'],
        surgeonPedigree: 'MDS Prosthodontics, Digital Implant Fellowship (UCLA) · 14 yrs',
        implantProtocol: 'Osstem TSIII / Nobel Biocare Hybrid + Photogrammetry Bridge',
        inpatientStay: 'Outpatient (3 clinical visits over 9 days)',
        estimateUsd: '$7,200',
        estimateInrApprox: '≈ ₹6.01L',
        exclusionsContingencies: 'Complex impacted extractions, night-guard occlusal splint',
      },
    ],
    ivf: [
      {
        optionCode: 'Option A',
        clusterName: 'Bannerghatta Rd JCI Tertiary Hospital',
        accreditations: ['JCI', 'NABH'],
        surgeonPedigree: 'MD OBG, Fellowship Reproductive Medicine (Imperial College London) · 16 yrs',
        implantProtocol: 'Antagonist Protocol + ICSI + Time-Lapse + PGT-A (4 embryos)',
        inpatientStay: 'Day-care (OPU + Frozen Embryo Transfer)',
        estimateUsd: '$4,350',
        estimateInrApprox: '≈ ₹3.63L',
        exclusionsContingencies: 'Additional embryo biopsies beyond 4 ($240/embryo), annual cryo renewal',
      },
      {
        optionCode: 'Option B',
        clusterName: 'Hebbal Quaternary Care Center',
        accreditations: ['NABH', 'ISO 9001'],
        surgeonPedigree: 'MS OBG, Clinical Embryology & ART Training (Singapore) · 19 yrs',
        implantProtocol: 'Individualized Stimulation + ICSI + Blastocyst Culture + PGT-A',
        inpatientStay: 'Day-care (18-day monitored local stay)',
        estimateUsd: '$4,050',
        estimateInrApprox: '≈ ₹3.38L',
        exclusionsContingencies: 'High-dose gonadotropin variance (>3000 IU), surgical sperm retrieval',
      },
      {
        optionCode: 'Option C',
        clusterName: 'Whitefield Reproductive Medicine Institute',
        accreditations: ['NABH', 'NABL'],
        surgeonPedigree: 'MD OBG, Reproductive Endocrinology Fellowship (Cleveland Clinic) · 15 yrs',
        implantProtocol: 'Dual-Stim Option + ICSI + NGS PGT-A + Endometrial Receptivity',
        inpatientStay: 'Day-care (16–18 days local monitoring)',
        estimateUsd: '$4,480',
        estimateInrApprox: '≈ ₹3.74L',
        exclusionsContingencies: 'ERA/EMMA testing if recurrent failure, donor gamete bank charges',
      },
    ],
    cabg: [
      {
        optionCode: 'Option A',
        clusterName: 'Bannerghatta Rd JCI Tertiary Hospital',
        accreditations: ['JCI', 'NABH'],
        surgeonPedigree: 'MCh CTVS, Cardiothoracic Fellowship (Cleveland Clinic, OH) · 24 yrs',
        implantProtocol: 'Total Arterial Off-Pump Beating-Heart CABG (LIMA/RIMA)',
        inpatientStay: '7 nights (2 ICU + 5 Private Ward)',
        estimateUsd: '$7,850',
        estimateInrApprox: '≈ ₹6.55L',
        exclusionsContingencies: 'IABP balloon pump if low EF (<30%), additional ICU days ($420/day)',
      },
      {
        optionCode: 'Option B',
        clusterName: 'Hebbal Quaternary Care Center',
        accreditations: ['NABH', 'ISO 9001'],
        surgeonPedigree: 'MCh CTVS, FRCS (CTH, London) · 22 yrs · 6,500+ Bypass Cases',
        implantProtocol: 'Off-Pump Multi-Vessel CABG + Intraoperative Transit-Time Flowmetry',
        inpatientStay: '8 nights (3 Cardiac ICU + 5 Private Ward)',
        estimateUsd: '$7,400',
        estimateInrApprox: '≈ ₹6.18L',
        exclusionsContingencies: 'Concomitant valve repair, renal dialysis, special blood products',
      },
      {
        optionCode: 'Option C',
        clusterName: 'Whitefield Heart & Vascular Institute',
        accreditations: ['JCI', 'NABH'],
        surgeonPedigree: 'MCh CTVS, Minimally Invasive Cardiac Fellowship (Leipzig) · 18 yrs',
        implantProtocol: 'MICS / Off-Pump CABG + Post-Op Cardiac Rehab Protocol',
        inpatientStay: '7 nights (2 ICU + 5 Single Room)',
        estimateUsd: '$8,150',
        estimateInrApprox: '≈ ₹6.80L',
        exclusionsContingencies: 'Pre-op coronary angiogram if older than 6 months, discharge meds',
      },
    ],
  } as Record<ProcedureId, HospitalQuoteRow[]>,

  quoteChecklist: {
    included: [
      'Operating surgeon, assistant surgeon, and anesthesiologist professional fees',
      'Modular operating theater (OT) charges, surgical consumables, and anesthesia gases',
      'FDA/CE-approved implant or prosthesis with sealed manufacturer barcode & warranty card',
      'Standard private single-occupancy inpatient room (plus attendant sofa/bed for 1 companion)',
      'Routine inpatient nursing, standard post-op lab panels, and inpatient physiotherapy sessions',
      'Official stamped hospital billing dossier for home-country insurance, tax, or HSA/FSA records',
    ],
    excluded: [
      'Extra ICU or ward nights beyond the standard clinical stay duration',
      'Pre-existing comorbidity clearances (e.g., cardiology, nephrology, or pulmonology consults)',
      'Blood or plasma transfusion units and specialized cross-matching charges',
      'Take-home discharge medications, orthopedic braces, or outpatient dressings after discharge',
      'Voluntary room upgrades from Private Single to Deluxe Suite or Executive Floor',
      'Airfare, e-Medical Visa government fees, and restorative recovery apartment rent',
    ],
  },

  whyBanyanSutra: {
    kicker: 'WHY BANYANSUTRA',
    heading: 'Grounded roots in Bengaluru. One clear thread from home to recovery.',
    story:
      "Like a banyan tree's aerial roots that become steady supporting trunks, we act as your grounded support system in Bengaluru—while Sutra is the single connecting thread simplifying quotes, visas, doctor visits, and recovery.",
    audienceNote:
      'Built for international families traveling from East Africa, the GCC, the UK, and North America—as well as global NRIs arranging specialist care for aging parents in India.',
  },

  fiduciaryManifesto: {
    kicker: 'FIDUCIARY STRUCTURE · ZERO ESCROW POLICY',
    heading: 'Why our guidance costs you ₹0—and why you never wire clinical funds to us.',
    intro:
      'Cross-border surgery feels stressful when middlemen mark up hospital invoices or demand advance transfers into private accounts. BanyanSutra removes both conflicts by design.',
    pillars: [
      {
        number: '01',
        title: 'Direct Payment to Hospital (We Never Handle Patient Funds)',
        body: 'Asking a family to wire $6,000 to a third-party bank account is a red flag. BanyanSutra never holds patient money. Every rupee or dollar of your surgical deposit and discharge balance is paid directly by wire, Wise transfer, or card at the hospital’s official International Billing Desk—with receipts issued under the hospital’s own legal tax ID.',
        ruleTag: 'PATIENT PAYMENT → HOSPITAL BILLING DESK ONLY',
      },
      {
        number: '02',
        title: 'Hospital-Funded Advocacy With 1:1 Rate Parity',
        body: 'Accredited JCI and NABH hospitals in Bengaluru maintain dedicated international outreach budgets for overseas patient coordination. When we organize your DICOM scans, arrange your 15-minute surgeon video consult before you book a flight, issue your Visa Invitation Letter, and provide beside-you ground companionship in Bengaluru, the hospital pays us a standard facilitation fee from that budget. Your bill matches walking in unassisted.',
        ruleTag: 'CONCIERGE FEE → PAID BY PARTNER HOSPITAL OUTREACH BUDGET',
      },
    ],
  },

  journeySteps: [
    {
      step: '01',
      window: 'Hours 0–24',
      mode: 'Remote Dossier',
      iconKey: 'estimate',
      title: 'Unedited Hospital Estimates',
      summary:
        'Send your MRI, X-ray, CBCT, or angiogram via WhatsApp. Within 24–48 hours, compare original, stamped estimates directly from 3 NABH/JCI hospital billing desks—with implants and exclusions laid out clearly.',
      deliverables: [
        '3 unedited hospital letterhead PDFs',
        'Implant brand & ICU contingency clarity',
        'Zero broker markup or hidden add-ons',
      ],
    },
    {
      step: '02',
      window: 'Hours 24–48',
      mode: 'Live Clinical Call',
      iconKey: 'consult',
      title: 'Surgeon Video Consult',
      summary:
        'Take a 15-minute surgeon video consult before you book a flight. Ask about surgical approach, recovery timelines, and implant models—with overseas family or NRI children welcome on the same call.',
      deliverables: [
        '15-min Zoom/WhatsApp call with operating surgeon',
        'Multi-party link for NRI children & companions',
        'Confirm clinical fit before spending on airfare',
      ],
    },
    {
      step: '03',
      window: 'Days 3–7',
      mode: 'Pre-Travel Paperwork',
      iconKey: 'visa',
      title: 'Medical Visa & Invitation',
      summary:
        'Once you choose your surgeon, the hospital issues an official Visa Invitation Letter (VIL) covering the patient and 1–2 family attendants for the Indian e-Medical & Medical Attendant Visa.',
      deliverables: [
        'Official hospital VIL for patient + attendants',
        'Step-by-step e-Medical Visa document check',
        'Confirmed pre-op clinic & OT calendar slot',
      ],
    },
    {
      step: '04',
      window: 'Arrival Day',
      mode: 'BLR Airport Welcome',
      iconKey: 'arrival',
      title: 'Airport Arrival & Shelter',
      summary:
        'Step out of Kempegowda International Airport (BLR) to a calm, pre-arranged sedan or wheelchair transfer, a working Indian SIM card, and unhurried check-in near your hospital cluster.',
      deliverables: [
        'BLR airport meet-and-greet (wheelchair if needed)',
        'Local SIM, currency guidance & welcome briefing',
        'Direct transfer to calm recovery accommodation',
      ],
    },
    {
      step: '05',
      window: 'Hospital Days',
      mode: 'In-Person Support',
      iconKey: 'advocacy',
      title: 'Beside-You Advocacy',
      summary:
        'Beside-you ground companionship in Bengaluru during admission paperwork, pre-op labs, billing desk verification, and discharge—plus structured daily clinical updates sent to family back home.',
      deliverables: [
        'In-person help at hospital international desk',
        'Direct invoice check against pre-travel estimate',
        'Evening WhatsApp updates for overseas relatives',
      ],
    },
    {
      step: '06',
      window: 'Post-Op to Return',
      mode: 'Home & Follow-Up',
      iconKey: 'recovery',
      title: 'Restorative Recovery Stay',
      summary:
        'Recover in a quiet, vetted Bengaluru veranda apartment 10 minutes from the ward, with assisted FRRO registration, home physiotherapy or wound checks, and your signed Fit-to-Fly clearance.',
      deliverables: [
        'Assisted FRRO registration compliance filing',
        'In-apartment physiotherapy & dietary coordination',
        'Fit-to-fly clearance + 30/90-day tele-followups',
      ],
    },
  ] as JourneyStep[],

  intakeForm: {
    patientRelations: ['Myself', 'My Parent(s)', 'Spouse / Family Member'],
    companionCounts: ['Traveling Solo', '1 Family Attendant', '2 Family Attendants'],
    travelWindows: ['Within 30 days', '1–3 months', 'Exploring estimates'],
    requiredDocuments: [
      {
        id: 'passport',
        title: 'Passport bio page (patient + traveling companions)',
        detail: 'Needed only when you ask the hospital to issue an official Visa Invitation Letter.',
      },
      {
        id: 'imaging',
        title: 'Latest MRI, X-ray, dental OPG/CBCT, or lab summary',
        detail: 'Phone photos of printed reports or a Google Drive / DICOM link work well for surgeon review.',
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
        'Before you fly, every unedited hospital billing desk estimate explicitly lists daily ICU and extra ward rates so there are no financial surprises if recovery takes longer. We only coordinate with quaternary and tertiary hospitals that have 24/7 in-house ICU, blood bank, and multi-specialty backup—never standalone day-clinics for major surgery. If your surgeon recommends extending your stay by 5–7 days, our Bengaluru desk extends your recovery apartment at the same daily rate, assists with airline changes, and handles FRRO medical visa extensions.',
      verificationNote: 'Contingency ICU & ward rates are disclosed in writing inside your 24–48 hour hospital estimate.',
    },
    {
      id: 'parents-in-india',
      question:
        'I live in the US, UK, GCC, or East Africa and want to arrange care for my parents—how does BanyanSutra support us?',
      answer:
        'Many families we support are NRI children in Seattle, Austin, London, or Toronto coordinating knee replacement or dental implants for aging parents in India—as well as families traveling together from Nairobi, Kampala, or Muscat. You join the 15-minute surgeon video consult before booking any flight. In Bengaluru, we provide beside-you ground companionship through hospital registration, pre-op labs, vetted in-apartment physiotherapy, and send structured daily clinical updates to your family WhatsApp group until everyone is safely home.',
      verificationNote: 'Dedicated family WhatsApp thread connects patient, companions, overseas relatives, and Alok’s Bengaluru desk.',
    },
    {
      id: 'verify-credentials',
      question:
        'How do I verify that the doctor and hospital accreditations are genuine?',
      answer:
        'Every unedited hospital estimate includes the hospital’s official legal entity name and the lead surgeon’s Karnataka Medical Council (KMC) / National Medical Commission (NMC) registration number. You can verify JCI accreditation directly at jointcommissioninternational.org, NABH status at nabh.co, and the surgeon’s fellowship training via hospital directories or PubMed. During your 15-minute video consult, you speak directly to the surgeon who will operate and confirm the exact FDA/CE implant manufacturer and barcode-tracked model.',
      verificationNote: 'Verify JCI at jointcommissioninternational.org · Verify NABH at nabh.co',
    },
    {
      id: 'upfront-fee',
      question: 'Do I need to pay anything upfront to receive the 3 unedited hospital estimates?',
      answer:
        'No. Our patient fee is ₹0—there is no registration fee, no consultation fee, and no card required to receive 3 unedited hospital billing desk estimates within 24–48 hours or to arrange your 15-minute surgeon video consult. If you decide not to travel or choose care locally at home, you owe BanyanSutra nothing.',
      verificationNote: '₹0 due to BanyanSutra at inquiry, estimate delivery, or hospital discharge.',
    },
  ] as FaqItem[],

  footer: {
    legalDisclaimer:
      'BanyanSutra is an independent, non-clinical patient concierge and advocacy desk in Bengaluru. We do not provide medical advice, diagnosis, or treatment, and we never handle patient clinical funds. All clinical decisions, surgical care, and billing are delivered exclusively by licensed physicians at accredited partner hospitals.',
    copyrightNote: 'Bengaluru, Karnataka, India · Direct Hospital Settlement Standard',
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
