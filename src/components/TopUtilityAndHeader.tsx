import { BanyanSutraLogoMark } from './BanyanSutraIcons';
import { buildWhatsAppLink, siteConfig } from '../config/siteConfig';

export function TopUtilityAndHeader() {
  const sendScansUrl = buildWhatsAppLink(siteConfig.whatsappMessages.sendScans);

  return (
    <header className="sticky top-0 z-40 bg-[var(--bg)]/95 backdrop-blur-sm border-b border-[var(--sand)]">
      <div className="max-w-[1120px] mx-auto px-5 md:px-8 h-[68px] md:h-[76px] flex items-center justify-between gap-4">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 min-h-[44px] group"
          aria-label={`${siteConfig.brand.name} — Home`}
        >
          <BanyanSutraLogoMark className="w-10 h-10 md:w-11 md:h-11 shrink-0" />
          <span className="font-serif text-[22px] md:text-[24px] font-medium tracking-[-0.015em] text-[var(--ink)] group-hover:text-[var(--green)] transition-colors">
            {siteConfig.brand.name}
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-6"
        >
          <a
            href="#how-it-works"
            className="hidden md:inline-flex items-center min-h-[44px] text-[15px] font-medium text-[var(--ink)] hover:text-[var(--green)] transition-colors"
          >
            How it works
          </a>
          <a
            href={sendScansUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-[15px] font-medium transition-colors"
          >
            Send my scans
          </a>
        </nav>
      </div>
    </header>
  );
}
