import { useState } from 'react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { BanyanSutraLogoMark } from './BanyanSutraIcons';
import { LegalDocumentModal, type LegalDocumentKey } from './LegalDocumentModal';

export function EditorialFooter() {
  const [activeDoc, setActiveDoc] = useState<LegalDocumentKey | null>(null);

  const directWhatsappUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.brand.advisorName} at ${siteConfig.brand.name} Bengaluru — I have a question about arranging specialist care in Bengaluru.`
  );

  return (
    <>
      <footer className="bg-[#FAF9F6] text-[#4B5563]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: BanyanSutra Emblem, Wordmark & Bengaluru Desk Location */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <BanyanSutraLogoMark className="w-9 h-9 shrink-0" />
                <div>
                  <div className="font-serif text-[23px] font-medium tracking-[-0.02em] text-[#111827] leading-none">
                    {siteConfig.brand.name}
                  </div>
                  <p className="text-[12px] text-[#4B5563] font-medium mt-1 leading-none">
                    {siteConfig.brand.subLabel}
                  </p>
                </div>
              </div>

              <p className="text-[13.5px] text-[#4B5563] mt-4">
                {siteConfig.brand.officeLocation}
              </p>

              <div className="mt-5 pt-4 border-t border-[#E5E2DC] flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] font-mono">
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#14532D] hover:text-[#9A3412] underline underline-offset-4 transition-colors"
                >
                  WhatsApp Alok ({siteConfig.brand.whatsappDisplay})
                </a>
                <span className="text-[#D6D2C9]" aria-hidden="true">
                  ·
                </span>
                <a href="#the-math" className="hover:text-[#111827] transition-colors">
                  The Math
                </a>
                <a href="#hospital-quotes" className="hover:text-[#111827] transition-colors">
                  Estimates
                </a>
                <a href="#how-we-get-paid" className="hover:text-[#111827] transition-colors">
                  Why BanyanSutra
                </a>
              </div>
            </div>

            {/* Right Column: Explicit Non-Clinical Disclaimer + Essential Documents */}
            <div className="lg:col-span-7 lg:pl-10 lg:border-l border-[#E5E2DC]">
              <p className="font-mono text-[10.5px] font-semibold tracking-[0.07em] text-[#9A3412]">
                NON-CLINICAL PATIENT CONCIERGE &amp; ADVOCACY DISCLOSURE
              </p>
              <p className="text-[13.5px] leading-[1.7] text-[#4B5563] mt-2.5">
                {siteConfig.footer.legalDisclaimer}
              </p>

              {/* Essential Patient & Fiduciary Document Links */}
              <div className="mt-5 pt-4 border-t border-[#E5E2DC] flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] font-medium text-[#111827]">
                <button
                  type="button"
                  onClick={() => setActiveDoc('privacy')}
                  className="hover:text-[#14532D] underline underline-offset-4 decoration-[#E5E2DC] hover:decoration-[#14532D] cursor-pointer transition-colors"
                >
                  Privacy &amp; Medical Data Policy
                </button>
                <span className="text-[#D6D2C9]" aria-hidden="true">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => setActiveDoc('fiduciary')}
                  className="hover:text-[#14532D] underline underline-offset-4 decoration-[#E5E2DC] hover:decoration-[#14532D] cursor-pointer transition-colors"
                >
                  Fiduciary Charter &amp; Terms
                </button>
                <span className="text-[#D6D2C9]" aria-hidden="true">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => setActiveDoc('checklist')}
                  className="hover:text-[#14532D] underline underline-offset-4 decoration-[#E5E2DC] hover:decoration-[#14532D] cursor-pointer transition-colors"
                >
                  Patient Pre-Travel Checklist
                </button>
              </div>

              <p className="font-mono text-[11px] text-[#4B5563] mt-4">
                © {new Date().getFullYear()} {siteConfig.brand.name} · {siteConfig.footer.copyrightNote}
              </p>
            </div>
          </div>
        </div>
      </footer>

      <LegalDocumentModal
        documentKey={activeDoc}
        onClose={() => setActiveDoc(null)}
      />
    </>
  );
}
