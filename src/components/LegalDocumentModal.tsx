import { useEffect, useState } from 'react';
import { X, Copy, Check } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export type LegalDocumentKey = 'privacy' | 'fiduciary' | 'checklist';

interface DocumentSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

interface DocumentDefinition {
  code: string;
  updated: string;
  title: string;
  subtitle: string;
  sections: DocumentSection[];
}

const DOCUMENTS: Record<LegalDocumentKey, DocumentDefinition> = {
  privacy: {
    code: 'BS-DOC-01',
    updated: siteConfig.benchmarkDisclosure.visaRulesLastReviewed,
    title: 'Privacy & Medical Data Handling Policy',
    subtitle: 'How BanyanSutra protects your clinical scans, lab summaries, and passport copies.',
    sections: [
      {
        heading: '1. Plain-Spoken Commitment',
        paragraphs: [
          'BanyanSutra handles clinical scans (MRIs, X-rays, CBCT dental imaging, lab summaries) and travel identity pages solely to coordinate hospital-issued estimates, surgeon video consults, and Visa Invitation Letters at your explicit request.',
          'We never sell, rent, advertise against, or broker patient contact details or medical records to third-party marketing lists.',
        ],
      },
      {
        heading: '2. How Your Files Are Shared',
        bullets: [
          'Hospital Estimate Review: Shared exclusively with the International Patient Desk and designated specialist surgeons at the 3 shortlisted NABH/JCI Bengaluru hospitals.',
          'Visa Invitation Letters (VIL): Passport bio pages are forwarded solely to your chosen hospital to issue official VILs for the patient and up to 2 family attendants.',
          'Recovery Logistics: Only non-clinical logistics (arrival dates, wheelchair assistance, companion count) are shared with airport transfers or recovery apartments.',
        ],
      },
      {
        heading: '3. Website Form, Fonts & Deletion Rights (DPDP Act 2023 Aligned)',
        paragraphs: [
          'Our website intake form collects only Procedure Category, Patient Location, Patient Relationship, Companion Count, Preferred Timeline, Contact Name, and WhatsApp Number. Details are composed locally in your browser to pre-fill WhatsApp. Please do not send medical reports through this form; scans are shared securely once your WhatsApp thread opens.',
          'Typography on this site is loaded from Google Fonts (fonts.googleapis.com and fonts.gstatic.com). Loading web fonts sends standard browser request data (such as IP address and user-agent) to Google.',
          'Retention period: [TO CONFIRM]. You may message "Delete my records" with your Case Reference ID (BS-BLR-2026-XXX) on WhatsApp at any time, and BanyanSutra will remove your files from our working archive.',
        ],
      },
    ],
  },
  fiduciary: {
    code: 'BS-DOC-02',
    updated: siteConfig.benchmarkDisclosure.visaRulesLastReviewed,
    title: 'Non-Clinical Terms & Fee Charter',
    subtitle: 'Our rules on ₹0 patient fees, hospital funding disclosure, direct payment, and non-clinical scope.',
    sections: [
      {
        heading: '1. Non-Clinical Scope',
        paragraphs: [
          'BanyanSutra is a non-clinical patient concierge desk in Bengaluru. We do not provide medical advice, diagnosis, clinical clearance, or treatment. All clinical care and surgical decisions are delivered exclusively by licensed physicians registered with the NMC/KMC at accredited partner hospitals.',
        ],
      },
      {
        heading: '2. Fee Structure & No Patient Funds Handled',
        bullets: [
          '₹0 Patient Fee & Funding Disclosure: Partner hospitals pay BanyanSutra a facilitation fee from their international outreach budgets. BanyanSutra does not receive a fee from the patient, and this fee does not change the hospital’s bill, which matches the walk-in international rate.',
          'Direct Payment to Hospital (No Patient Funds Handled): BanyanSutra never collects, holds, or routes clinical funds. Every rupee or dollar of clinical billing settles directly at the hospital’s official International Billing Counter under the hospital’s registered tax ID.',
          'Hospital-Issued Estimates: All clinical estimates forwarded by BanyanSutra are original documents issued directly by partner hospitals and are not altered by BanyanSutra.',
        ],
      },
      {
        heading: '3. Contingencies & Third-Party Actuals',
        paragraphs: [
          'Airfare, Indian e-Medical Visa government fees, serviced recovery stays, and outpatient physiotherapy are billed at actuals by their respective providers. Initial hospital estimates disclose per-day ICU and extra-ward contingency rates in writing before you book any flight.',
        ],
      },
    ],
  },
  checklist: {
    code: 'BS-DOC-03',
    updated: siteConfig.benchmarkDisclosure.visaRulesLastReviewed,
    title: 'Patient & Companion Pre-Travel Checklist',
    subtitle: 'Practical readiness steps for traveling from East Africa, the GCC, UK, US, or across India.',
    sections: [
      {
        heading: '1. For Your 24–48 Hour Hospital Estimates',
        bullets: [
          'Latest MRI, X-ray, dental OPG/CBCT, echocardiogram, or angiogram (report photos or Google Drive / DICOM link, shared securely after initial WhatsApp contact).',
          'Full daily medication list (especially blood thinners, diabetes, and blood pressure prescriptions) plus allergies.',
          '3–5 clinical questions ready for your surgeon video consult before booking airfare.',
        ],
      },
      {
        heading: '2. Visa, Banking & Vaccinations',
        bullets: [
          'Passports for the patient and 1–2 family companions with at least 6 months validity and 2 blank pages.',
          `Apply for Indian e-Medical & e-Medical Attendant Visas solely on indianvisaonline.gov.in using your hospital VIL (OCI holders follow OCI rules). Check current government requirements; processing times and registration rules change. Last reviewed: ${siteConfig.benchmarkDisclosure.visaRulesLastReviewed}.`,
          'Yellow Fever Certificate: Check current Indian entry health rules and carry the original physical card if arriving from an endemic country.',
          'Notify your bank or Wise account before flying so direct payments at the hospital international counter clear smoothly.',
        ],
      },
      {
        heading: '3. Bengaluru Arrival & Discharge Records',
        bullets: [
          'Request airline wheelchair assistance at booking if needed; our Bengaluru coordinator meets you outside BLR arrivals.',
          'Check current FRRO registration requirements on indianfrro.gov.in; our desk assists with filing alongside the hospital international counter.',
          'Before leaving Bengaluru, collect your physical FDA/CE implant barcode warranty card, itemized hospital tax receipt, and surgeon-issued fit-to-fly clearance coordinated by the hospital.',
        ],
      },
    ],
  },
};

interface LegalDocumentModalProps {
  documentKey: LegalDocumentKey | null;
  onClose: () => void;
}

export function LegalDocumentModal({ documentKey, onClose }: LegalDocumentModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!documentKey) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [documentKey, onClose]);

  if (!documentKey) return null;

  const doc = DOCUMENTS[documentKey];

  const handleCopy = async () => {
    const plainText = [
      `BanyanSutra — ${doc.title} (${doc.code})`,
      doc.subtitle,
      '',
      ...doc.sections.flatMap((section) => [
        section.heading,
        ...(section.paragraphs ?? []),
        ...(section.bullets ?? []).map((b) => `- ${b}`),
        '',
      ]),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(plainText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="banyansutra-doc-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#111827]/45 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[700px] max-h-[85vh] bg-[#FFFFFF] border border-[#E5E2DC] rounded-[6px] flex flex-col overflow-hidden"
      >
        {/* Document Header */}
        <div className="bg-[#FAF9F6] border-b border-[#E5E2DC] px-5 sm:px-6 py-4 flex items-start justify-between gap-4 shrink-0">
          <div>
            <p className="font-mono text-[10.5px] tracking-[0.07em] text-[#9A3412] font-semibold">
              {doc.code} · LAST REVIEWED {doc.updated}
            </p>
            <h2
              id="banyansutra-doc-title"
              className="font-serif text-[22px] sm:text-[25px] leading-snug text-[#111827] mt-1"
            >
              {doc.title}
            </h2>
            <p className="text-[13px] text-[#4B5563] mt-1">{doc.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close document"
            className="w-9 h-9 inline-flex items-center justify-center rounded-[6px] border border-[#E5E2DC] bg-[#FFFFFF] text-[#4B5563] hover:text-[#111827] hover:bg-[#FAF9F6] transition-colors cursor-pointer shrink-0"
          >
            <X size={17} strokeWidth={1.75} />
          </button>
        </div>

        {/* Scrollable Document Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
          {doc.sections.map((section) => (
            <div key={section.heading} className="space-y-2.5">
              <h3 className="font-serif text-[18px] font-medium text-[#111827]">
                {section.heading}
              </h3>
              {section.paragraphs?.map((para) => (
                <p key={para} className="text-[14px] leading-[1.7] text-[#4B5563]">
                  {para}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-2 pt-1">
                  {section.bullets.map((item) => (
                    <li
                      key={item}
                      className="text-[14px] leading-[1.65] text-[#4B5563] flex items-start gap-2.5"
                    >
                      <span className="text-[#14532D] font-mono shrink-0 mt-0.5" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* Document Footer Actions */}
        <div className="bg-[#FAF9F6] border-t border-[#E5E2DC] px-5 sm:px-6 py-3.5 flex items-center justify-between gap-4 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#14532D] hover:text-[#0F3F22] cursor-pointer transition-colors"
          >
            {copied ? (
              <>
                <Check size={15} strokeWidth={2} />
                <span>Document copied</span>
              </>
            ) : (
              <>
                <Copy size={15} strokeWidth={1.75} />
                <span>Copy text to share with family</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-[13px] font-medium bg-[#14532D] hover:bg-[#0F3F22] text-white rounded-[6px] transition-colors cursor-pointer"
          >
            Close Document
          </button>
        </div>
      </div>
    </div>
  );
}
