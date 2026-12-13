import { BanyanSutraLogoMark } from './BanyanSutraIcons';
import { siteConfig } from '../config/siteConfig';
import type { LegalDocumentKey } from './LegalDocumentModal';

interface EditorialFooterProps {
  onOpenDocument: (key: LegalDocumentKey) => void;
}

export function EditorialFooter({ onOpenDocument }: EditorialFooterProps) {
  return (
    <footer className="border-t border-[var(--sand)] bg-[var(--bg)] pb-[100px] md:pb-12 print:pb-[100px]">
      <div className="max-w-[1120px] mx-auto px-5 md:px-8 pt-10 md:pt-12 space-y-6">
        <div className="flex items-center gap-3">
          <BanyanSutraLogoMark className="w-9 h-9 shrink-0" />
          <p className="font-serif text-[19px] font-medium text-[var(--ink)]">
            {`${siteConfig.brand.name} — ${siteConfig.brand.subLabel}`}
          </p>
        </div>

        <p className="text-[14px] leading-[1.65] text-[var(--muted)] max-w-[78ch]">
          {siteConfig.footer.disclaimer}
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px]">
          <button
            type="button"
            onClick={() => onOpenDocument('privacy')}
            className="min-h-[44px] inline-flex items-center text-[var(--green)] underline underline-offset-4 decoration-[var(--green)]/45 hover:decoration-[var(--green)] cursor-pointer transition-colors"
          >
            Privacy &amp; Medical Data Policy
          </button>
          <button
            type="button"
            onClick={() => onOpenDocument('fiduciary')}
            className="min-h-[44px] inline-flex items-center text-[var(--green)] underline underline-offset-4 decoration-[var(--green)]/45 hover:decoration-[var(--green)] cursor-pointer transition-colors"
          >
            Terms &amp; How Fees Work
          </button>
          <button
            type="button"
            onClick={() => onOpenDocument('checklist')}
            className="min-h-[44px] inline-flex items-center text-[var(--green)] underline underline-offset-4 decoration-[var(--green)]/45 hover:decoration-[var(--green)] cursor-pointer transition-colors"
          >
            Before You Travel Checklist
          </button>
        </div>

        <p className="pt-4 border-t border-[var(--sand)] text-[13.5px] text-[var(--muted)]">
          {`© ${siteConfig.brand.copyrightYear} ${siteConfig.brand.name} — Treatment in India, Planned For You`}
        </p>
      </div>
    </footer>
  );
}
