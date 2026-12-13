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
    subtitle: 'How BanyanSutra protects your scans, reports, and passport copies.',
    sections: [
      {
        heading: '1. Plain-Spoken Commitment',
        paragraphs: [
          'Please send scans only on WhatsApp to this number. I will delete them after your estimates are done, unless you ask me to keep them. I do not share your name with hospitals until you say yes.',
          'BanyanSutra handles medical scans (MRIs, X-rays, reports, and lab summaries) and passport pages solely to get written hospital estimates, arrange doctor video calls, and help with Visa Invitation Letters when you ask us to.',
          'We never sell, rent, advertise against, or share family contact details or medical records with marketing lists.',
        ],
      },
      {
        heading: '2. How Your Files Are Shared',
        bullets: [
          'Hospital Estimate Review: Shared only with the International Desk and specialist doctors at shortlisted Bengaluru hospitals.',
          'Visa Invitation Letters (VIL): Passport bio pages are sent only to your chosen hospital so they can issue official VILs for you and up to two family members travelling with you.',
          'Recovery Logistics: Only basic travel details (arrival dates, wheelchair help, family size) are shared with airport drivers or recovery stays.',
        ],
      },
      {
        heading: '3. Website Form, Fonts, Admin Security Logs & Deletion Rights (DPDP Act 2023 Aligned)',
        paragraphs: [
          'Our website form asks only for the treatment you need and your WhatsApp number. Your message is built locally in your browser to pre-fill WhatsApp. Please do not send medical reports through this form; scans are shared directly on WhatsApp.',
          'Fonts on this site are loaded from Google Fonts (fonts.googleapis.com and fonts.gstatic.com). Loading web fonts sends standard browser request data (such as IP address and user-agent) to Google.',
          'Admin security logs store IP addresses strictly for security logging and delete them after 90 days.',
          'Retention period for inquiry records: [TO CONFIRM]. You may message "Delete my records" with your Reference ID (BS-BLR-2026-XXX) on WhatsApp at any time, and BanyanSutra will remove your files from our working archive.',
        ],
      },
    ],
  },
  fiduciary: {
    code: 'BS-DOC-02',
    updated: siteConfig.policyReviewDate,
    title: 'Terms & How Fees Work',
    subtitle: 'Our rules on free planning, optional Banyan Presence, direct hospital payment, and our role.',
    sections: [
      {
        heading: '1. Our Role (Not Doctors)',
        paragraphs: [
          'BanyanSutra is a planning help desk. We are not doctors. We do not give medical advice, diagnosis, or treatment. Doctors and hospitals decide treatment and billing. All medical care, doctor\'s approval to fly, and surgery are provided only by licensed doctors registered with the NMC/KMC at NABH / JCI-approved hospitals.',
        ],
      },
      {
        heading: '2. How we earn & How you pay hospital',
        bullets: [
          'How we earn: Planning is free. If you choose Banyan Presence, you pay BanyanSutra ₹35,000. You pay hospital directly. We do not take commission from hospitals.',
          'How you pay hospital: You pay hospital directly by card / bank transfer. Hospital gives you receipt + bill. We never touch your money. Ask hospital for their bank details in your written estimate.',
          'Banyan Presence (Optional In-Person Help): Families coming from abroad with no one in Bengaluru can optionally add Banyan Presence (from ₹35,000 for up to 7 days, paid 7 days before travel). Cabs, hotel, food, and hospital bills are not included and are paid at actual cost with receipts shared on WhatsApp.',
          'Hospital-Issued Estimates: Any Price Estimates shown on this website are simple examples only. All formal written estimates shared by BanyanSutra are written by the hospital itself after reviewing your scans.',
        ],
      },
      {
        heading: '3. Extra Hospital Days & Travel Costs',
        paragraphs: [
          'Flights, Indian e-Medical Visa government fees, cabs, hotels, food, and physiotherapy are paid at actual cost to each provider. Written hospital estimates list daily ICU and extra ward rates before you book any flight.',
        ],
      },
    ],
  },
  checklist: {
    code: 'BS-DOC-03',
    updated: siteConfig.policyReviewDate,
    title: 'Before You Travel Checklist',
    subtitle: 'Simple steps to get ready when travelling from East Africa, the GCC, UK, North America, or across India.',
    sections: [
      {
        heading: '1. For Your 24–48 Hour Written Hospital Estimates',
        bullets: [
          'Latest MRI, X-ray, reports, or heart test results (shared on WhatsApp after you message us).',
          'Full daily medicine list (especially blood thinners, diabetes, and blood pressure medicines) plus allergies.',
          '3–5 questions ready for your video call with the surgeon before you book flights.',
        ],
      },
      {
        heading: '2. Visa, Banking & Vaccines',
        bullets: [
          'Passports for you and 1–2 family members travelling with you, with at least 6 months validity and 2 blank pages.',
          `Apply for Indian e-Medical Visas only on indianvisaonline.gov.in using your hospital Visa Invitation Letter (OCI holders follow OCI rules). Check current government rules as processing times change. Last reviewed: ${siteConfig.policyReviewDate}.`,
          'Yellow Fever Certificate: Check current Indian entry health rules and carry the original physical yellow card if travelling from a country that requires it.',
          'Tell your bank or Wise account before flying so direct payments at the hospital international counter go through smoothly.',
        ],
      },
      {
        heading: '3. Bengaluru Arrival & Hospital Papers After Treatment',
        bullets: [
          'Ask your airline for wheelchair help when booking if needed. Airport pickup can be arranged with Banyan Presence.',
          'Check current FRRO registration rules on indianfrro.gov.in; our desk helps with the paperwork alongside the hospital international counter.',
          "Before flying home, collect your physical implant warranty card, itemized hospital receipt, hospital papers after treatment, and the doctor's approval to travel.",
        ],
      },
      {
        heading: '4. If something goes wrong after treatment',
        paragraphs: [
          'We help you go back to hospital. We help you contact your travel insurance. We send your family a WhatsApp update every day until you are stable. We are not doctors. Treatment is by the hospital.',
          'Please take travel + medical insurance that covers treatment in India. Without insurance, extra hospital days are paid by you to the hospital directly.',
          'Visa depends on current government rules. Flight and insurance are booked by you. We help with papers.',
        ],
      },
      {
        heading: '5. What if hospital says I cannot have surgery?',
        paragraphs: [
          "We will share the hospital's reason in writing. We do not push you to travel. If you want, we can ask a second hospital for an opinion.",
        ],
      },
      {
        heading: '6. After you go home',
        paragraphs: [
          'After you go home, we help you share your hospital papers with your physio at home. Hospital gives hospital papers after treatment + physio plan + X-ray after surgery in English, for your physio at home.',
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
