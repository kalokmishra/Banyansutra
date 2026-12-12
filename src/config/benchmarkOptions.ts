/**
 * Anonymized Bengaluru hospital cluster reference tables.
 * Preserved outside the main homepage for future detail pages or direct family dossiers.
 * Not rendered on the five-screen homepage.
 */

export type BenchmarkProcedureId = 'knee' | 'dental' | 'ivf' | 'cabg';

export interface HospitalBenchmarkOption {
  optionCode: string;
  clusterName: string;
  accreditations: string[];
  surgeonCredentials: string;
  implantOrProtocol: string;
  inpatientStay: string;
  estimateUsd: string;
  estimateInrApprox: string;
  exclusionsContingencies: string;
}

export const benchmarkOptionsByProcedure: Record<
  BenchmarkProcedureId,
  HospitalBenchmarkOption[]
> = {
  knee: [
    {
      optionCode: 'Option A',
      clusterName: 'South Bengaluru JCI Tertiary Hospital',
      accreditations: ['JCI', 'NABH'],
      surgeonCredentials: 'MS Ortho, Joint Reconstruction Fellowship',
      implantOrProtocol: 'DePuy Synthes Attune Cruciate-Retaining + Robotic Assist',
      inpatientStay: '4 nights (Private Single Room)',
      estimateUsd: '$5,450',
      estimateInrApprox: 'INR at [RATE]',
      exclusionsContingencies: 'Pre-existing cardiac workups, extra ICU days if required, home walker',
    },
    {
      optionCode: 'Option B',
      clusterName: 'North Bengaluru Quaternary Care Center',
      accreditations: ['NABH', 'ISO 9001'],
      surgeonCredentials: 'MS Ortho, FRCS, Arthroplasty Fellowship',
      implantOrProtocol: 'Stryker Triathlon Titanium + Computer Navigation',
      inpatientStay: '5 nights (Deluxe Single Room)',
      estimateUsd: '$5,100',
      estimateInrApprox: 'INR at [RATE]',
      exclusionsContingencies: 'Blood transfusion units, extended inpatient rehab beyond Day 5',
    },
    {
      optionCode: 'Option C',
      clusterName: 'East Bengaluru Specialty Orthopedic Institute',
      accreditations: ['JCI', 'NABH'],
      surgeonCredentials: 'DNB Ortho, Adult Reconstruction Fellowship',
      implantOrProtocol: 'Zimmer Biomet Persona Personalized Knee System',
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
      surgeonCredentials: 'MDS Prosthodontics, Implantology Fellowship',
      implantOrProtocol: 'Straumann BLX Titanium (12 implants) + Monolithic Zirconia',
      inpatientStay: 'Outpatient (3 clinical visits over 10 days)',
      estimateUsd: '$8,100',
      estimateInrApprox: 'INR at [RATE]',
      exclusionsContingencies: 'Sinus lift or bone grafting if CBCT indicates',
    },
    {
      optionCode: 'Option B',
      clusterName: 'North Bengaluru Quaternary Care Center',
      accreditations: ['NABH', 'ISO 9001'],
      surgeonCredentials: 'MDS Oral & Maxillofacial Surgery, Diplomate ICOI',
      implantOrProtocol: 'Nobel Biocare NobelActive (12 implants) + Milled Zirconia',
      inpatientStay: 'Outpatient (4 clinical visits over 12 days)',
      estimateUsd: '$7,650',
      estimateInrApprox: 'INR at [RATE]',
      exclusionsContingencies: 'IV conscious sedation anesthesiologist fee, zygomatic upgrade',
    },
    {
      optionCode: 'Option C',
      clusterName: 'East Bengaluru Maxillofacial & Implant Center',
      accreditations: ['NABH', 'ISO 13485'],
      surgeonCredentials: 'MDS Prosthodontics, Digital Implant Fellowship',
      implantOrProtocol: 'Osstem TSIII / Nobel Biocare Hybrid + Photogrammetry Bridge',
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
      surgeonCredentials: 'MD OBG, Reproductive Medicine Fellowship',
      implantOrProtocol: 'Antagonist Protocol + ICSI + Time-Lapse + PGT-A (4 embryos)',
      inpatientStay: 'Day-care (OPU + Frozen Embryo Transfer)',
      estimateUsd: '$4,350',
      estimateInrApprox: 'INR at [RATE]',
      exclusionsContingencies: 'Additional embryo biopsies beyond 4, annual cryo renewal',
    },
    {
      optionCode: 'Option B',
      clusterName: 'North Bengaluru Quaternary Care Center',
      accreditations: ['NABH', 'ISO 9001'],
      surgeonCredentials: 'MS OBG, Clinical Embryology & ART Training',
      implantOrProtocol: 'Individualized Stimulation + ICSI + Blastocyst Culture + PGT-A',
      inpatientStay: 'Day-care (18-day monitored local stay)',
      estimateUsd: '$4,050',
      estimateInrApprox: 'INR at [RATE]',
      exclusionsContingencies: 'High-dose gonadotropin variance, surgical sperm retrieval',
    },
    {
      optionCode: 'Option C',
      clusterName: 'East Bengaluru Reproductive Medicine Institute',
      accreditations: ['NABH', 'NABL'],
      surgeonCredentials: 'MD OBG, Reproductive Endocrinology Fellowship',
      implantOrProtocol: 'Dual-Stim Option + ICSI + NGS PGT-A + Endometrial Receptivity',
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
      surgeonCredentials: 'MCh CTVS, Cardiothoracic Fellowship',
      implantOrProtocol: 'Total Arterial Off-Pump Beating-Heart CABG (LIMA/RIMA)',
      inpatientStay: '7 nights (2 ICU + 5 Private Ward)',
      estimateUsd: '$7,850',
      estimateInrApprox: 'INR at [RATE]',
      exclusionsContingencies: 'IABP support if low EF, additional ICU days',
    },
    {
      optionCode: 'Option B',
      clusterName: 'North Bengaluru Quaternary Care Center',
      accreditations: ['NABH', 'ISO 9001'],
      surgeonCredentials: 'MCh CTVS, FRCS (CTH)',
      implantOrProtocol: 'Off-Pump Multi-Vessel CABG + Intraoperative Flowmetry',
      inpatientStay: '8 nights (3 Cardiac ICU + 5 Private Ward)',
      estimateUsd: '$7,400',
      estimateInrApprox: 'INR at [RATE]',
      exclusionsContingencies: 'Concomitant valve repair, renal dialysis, special blood products',
    },
    {
      optionCode: 'Option C',
      clusterName: 'East Bengaluru Heart & Vascular Institute',
      accreditations: ['JCI', 'NABH'],
      surgeonCredentials: 'MCh CTVS, Minimally Invasive Cardiac Fellowship',
      implantOrProtocol: 'MICS / Off-Pump CABG + Post-Op Cardiac Rehab Protocol',
      inpatientStay: '7 nights (2 ICU + 5 Single Room)',
      estimateUsd: '$8,150',
      estimateInrApprox: 'INR at [RATE]',
      exclusionsContingencies: 'Pre-op coronary angiogram if older than 6 months, discharge meds',
    },
  ],
};
