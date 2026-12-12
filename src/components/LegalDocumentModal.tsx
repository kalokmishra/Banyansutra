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
    updated: siteConfig.policyReviewDate,
    title: 'Privacy & Medical Data Policy',
    subtitle: 'How BanyanSutra protects your scans, lab summaries, and passport copies.',
    sections: [
      {
        heading: '1. Plain-Spoken Commitment',
        paragraphs: [
          'BanyanSutra handles clinical scans (MRIs, X-rays, dental scans, lab summaries) and travel identity pages solely to coordinate hospital-issued estimates, surgeon video consults, and Visa Invitation Letters at your explicit request.',
          'We never sell, rent, advertise against, or broker family contact details or medical records to third-party marketing lists.',
        ],
      },
      {
        heading: '2. How Your Files Are Shared',
        bullets: [
          'Hospital Estimate Review: Shared exclusively with the International Desk and designated specialist surgeons at three shortlisted Bengaluru hospitals.',
          'Visa Invitation Letters (VIL): Passport bio pages are forwarded solely to your chosen hospital to issue official VILs for you and up to two family attendants.',
          'Recovery Logistics: Only non-clinical details (arrival dates, wheelchair assistance, companion count) are shared with airport transfers or recovery stays.',
        ],
      },
      {
        heading: '3. Website Form, Fonts, Admin Security Logs & Deletion Rights (DPDP Act 2023 Aligned)',
        paragraphs: [
          'Our website form collects only Procedure, Where you are writing from (city and country), Family members travelling with the patient (0, 1, or 2), Preferred timeline, and your WhatsApp number. Details are composed locally in your browser to pre-fill WhatsApp. Please do not send medical reports through this form; scans are shared directly on WhatsApp.',
          'Typography on this site is loaded from Google Fonts (fonts.googleapis.com and fonts.gstatic.com). Loading web fonts sends standard browser request data (such as IP address and user-agent) to Google.',
          'Admin security audit logs store IP addresses strictly for security logging and delete them after 90 days.',
          'Retention period for inquiry records: [TO CONFIRM]. You may message "Delete my records" with your Reference ID (BS-BLR-2026-XXX) on WhatsApp at any time, and BanyanSutra will remove your files from our working archive.',
        ],
      },
    ],
  },
  fiduciary: {
    code: 'BS-DOC-02',
    updated: siteConfig.policyReviewDate,
    title: 'Non-Clinical Terms & Fee Charter',
    subtitle: 'Our rules on zero fees to your family, hospital funding disclosure, direct payment, and non-clinical scope.',
    sections: [
      {
        heading: '1. Non-Clinical Scope',
        paragraphs: [
          'BanyanSutra is a non-clinical concierge desk in Bengaluru. We do not provide medical advice, diagnosis, clinical clearance, or treatment. All clinical care and surgical decisions are delivered exclusively by licensed physicians registered with the NMC/KMC at accredited partner hospitals.',
        ],
      },
      {
        heading: '2. Fee Structure & Direct Payment',
        bullets: [
          'No Fee to You: Partner hospitals pay BanyanSutra a facilitation fee from their international outreach budgets. You pay nothing to BanyanSutra, and your hospital bill is the same as walking in without help.',
          'Direct Payment to Hospital: BanyanSutra never collects, holds, or routes clinical funds. Every rupee or dollar of clinical billing settles directly at the hospital’s official International Billing Counter under the hospital’s registered tax ID.',
          'Hospital-Issued Estimates: Any ballpark ranges shown on this website are indicative planning guides only. All formal written clinical estimates forwarded by BanyanSutra are original documents issued directly by partner hospitals after reviewing your scans and are not altered by BanyanSutra.',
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
    updated: siteConfig.policyReviewDate,
    title: 'Pre-Travel Checklist',
    subtitle: 'Practical readiness steps for traveling from East Africa, the GCC, UK, North America, or across India.',
    sections: [
      {
        heading: '1. For Your 24–48 Hour Hospital Estimates',
        bullets: [
          'Latest MRI, X-ray, dental scan, echocardiogram, or angiogram (shared on WhatsApp after initial contact).',
          'Full daily medication list (especially blood thinners, diabetes, and blood pressure prescriptions) plus allergies.',
          '3–5 questions ready for your 15-minute surgeon video call before booking airfare.',
        ],
      },
      {
        heading: '2. Visa, Banking & Vaccinations',
        bullets: [
          'Passports for the traveler and 1–2 family companions with at least 6 months validity and 2 blank pages.',
          `Apply for Indian e-Medical & e-Medical Attendant Visas solely on indianvisaonline.gov.in using your hospital Visa Invitation Letter (OCI holders follow OCI rules). Check current government requirements; processing times and registration rules change. Last reviewed: ${siteConfig.policyReviewDate}.`,
          'Yellow Fever Certificate: Check current Indian entry health rules and carry the original physical card if arriving from an endemic country.',
          'Notify your bank or Wise account before flying so direct payments at the hospital international counter clear smoothly.',
        ],
      },
      {
        heading: '3. Bengaluru Arrival & Discharge Records',
        bullets: [
          'Request airline wheelchair assistance at booking if needed; our Bengaluru coordinator meets you outside BLR arrivals.',
          'Check current FRRO registration requirements on indianfrro.gov.in; our desk assists with filing alongside the hospital international counter.',
          'Before leaving Bengaluru, collect your physical FDA/CE implant barcode warranty card, itemized hospital tax receipt, and surgeon-issued travel clearance coordinated by the hospital.',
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
        className="w-full max-w-[700px] max-h-[85vh] bg-white border border-[var(--sand)] rounded-[20px] flex flex-col overflow-hidden"
      >
        <div className="bg-[var(--bg)] border-b border-[var(--sand)] px-5 sm:px-6 py-4 flex items-start justify-between gap-4 shrink-0">
          <div>
            <p className="font-mono text-[11px] tracking-[0.06em] text-[var(--accent)] font-medium">
              {doc.code} · LAST REVIEWED {doc.updated}
            </p>
            <h2
              id="banyansutra-doc-title"
              className="font-serif text-[22px] sm:text-[26px] leading-snug text-[var(--ink)] mt-1"
            >
              {doc.title}
            </h2>
            <p className="text-[14px] text-[var(--muted)] mt-1">{doc.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close document"
            className="w-11 h-11 inline-flex items-center justify-center rounded-full border border-[var(--sand)] bg-white text-[var(--muted)] hover:text-[var(--ink)] transition-colors cursor-pointer shrink-0"
          >
            <X size={18} strokeWidth={1.75} />
          </button>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
          {doc.sections.map((section) => (
            <div key={section.heading} className="space-y-2.5">
              <h3 className="font-serif text-[19px] font-medium text-[var(--ink)]">
                {section.heading}
              </h3>
              {section.paragraphs?.map((para) => (
                <p key={para} className="text-[15px] leading-[1.65] text-[var(--muted)]">
                  {para}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-2 pt-1">
                  {section.bullets.map((item) => (
                    <li
                      key={item}
                      className="text-[15px] leading-[1.6] text-[var(--muted)] flex items-start gap-2.5"
                    >
                      <span className="text-[var(--green)] font-mono shrink-0 mt-0.5" aria-hidden="true">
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

        <div className="bg-[var(--bg)] border-t border-[var(--sand)] px-5 sm:px-6 py-3.5 flex items-center justify-between gap-4 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 min-h-[44px] text-[14px] font-medium text-[var(--green)] hover:text-[var(--green-hover)] cursor-pointer transition-colors"
          >
            {copied ? (
              <>
                <Check size={16} strokeWidth={2} />
                <span>Document copied</span>
              </>
            ) : (
              <>
                <Copy size={16} strokeWidth={1.75} />
                <span>Copy text to share with family</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 py-2 text-[14px] font-medium bg-[var(--green)] hover:bg-[var(--green-hover)] text-white rounded-full transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
