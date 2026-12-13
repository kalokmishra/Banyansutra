import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { BanyanBackgroundMotif } from './BanyanSutraIcons';
import { buildWhatsAppLink, publishedContent, siteConfig } from '../config/siteConfig';
import { isSafeHttpUrl, isValidIsoDate } from '../lib/contentSchema';

const HERO_FALLBACK = '/images/hero-placeholder.jpg';

export function HeroSection() {
  const initialSrc = publishedContent.photos.hero.url || HERO_FALLBACK;
  const [imgSrc, setImgSrc] = useState(initialSrc);
  const [imgFailed, setImgFailed] = useState(false);

  const sendScansUrl = buildWhatsAppLink(siteConfig.whatsappMessages.sendScans);
  const askQuestionUrl = buildWhatsAppLink(siteConfig.whatsappMessages.askQuestion);

  const verifiedHospitals = publishedContent.accreditation.entries.filter((entry) =>
    isValidIsoDate(entry.dateVerified)
  );

  const handleImageError = () => {
    if (imgSrc !== HERO_FALLBACK) {
      setImgSrc(HERO_FALLBACK);
    } else {
      setImgFailed(true);
    }
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[var(--sand)]"
    >
      <BanyanBackgroundMotif className="pointer-events-none select-none absolute -top-10 -right-16 w-[320px] h-[320px] md:w-[440px] md:h-[440px] opacity-[0.06]" />

      <div className="relative max-w-[1120px] mx-auto px-5 md:px-8 pt-6 pb-14 md:py-[72px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4 md:space-y-5">
            <p className="text-[14px] md:text-[15px] font-medium text-[var(--green)]">
              {publishedContent.hero.hero_subtext || publishedContent.hero.eyebrow}
            </p>

            <h1
              id="hero-heading"
              className="font-serif font-medium text-[32px] leading-[1.14] sm:text-[40px] md:text-[48px] md:leading-[1.1] tracking-[-0.02em] text-[var(--green)]"
            >
              {publishedContent.hero.hero_brand_line
                .replace(/\s+[-–—]\s+/g, ' — ')
                .replace(/\s{2,}/g, ' ')}
            </h1>

            <p className="font-serif italic text-[17.5px] leading-[1.42] sm:text-[20px] md:text-[22px] text-[var(--muted)] max-w-[46ch]">
              {publishedContent.hero.hero_healing_line.replace(/\s{2,}/g, ' ')}
            </p>

            <p className="text-[16px] md:text-[17px] leading-[1.6] text-[var(--muted)] max-w-[54ch]">
              {publishedContent.hero.subline}
            </p>

            <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
              <a
                href={sendScansUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-[16px] font-medium transition-colors"
              >
                <MessageCircle size={18} strokeWidth={1.9} aria-hidden="true" />
                <span>Send my scans</span>
              </a>

              <a
                href={askQuestionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center sm:justify-start min-h-[44px] text-[15px] font-medium text-[var(--green)] underline underline-offset-4 decoration-[var(--green)]/50 hover:decoration-[var(--green)] transition-colors"
              >
                Ask a question on WhatsApp
              </a>
            </div>

            <div className="space-y-1 text-[14px] text-[var(--muted)]">
              <p>{publishedContent.hero.hero_no_fee_line}</p>
              <p className="font-medium text-[var(--ink)]">
                No waiting list. Send scans. In 24-48 hours, written estimates.
              </p>
            </div>

            <div className="pt-3 border-t border-[var(--sand)] space-y-2 text-[14px] leading-[1.6] text-[var(--muted)]">
              <p>{publishedContent.hero.hero_hospital_line}</p>

              <p className="text-[13.5px] leading-[1.55] text-[var(--muted)]">
                {'Verify any hospital directly on the official\u00A0'}
                <a
                  href={siteConfig.accreditationLinks.nabhUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--green)] underline underline-offset-2 decoration-[var(--green)]/50 hover:decoration-[var(--green)] transition-colors"
                >
                  NABH public list
                </a>
                {' or\u00A0'}
                <a
                  href={siteConfig.accreditationLinks.jciUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--green)] underline underline-offset-2 decoration-[var(--green)]/50 hover:decoration-[var(--green)] transition-colors"
                >
                  JCI public list
                </a>
                .
              </p>

              {verifiedHospitals.length > 0 && (
                <ul className="space-y-1.5 text-[13.5px] text-[var(--ink)]">
                  {verifiedHospitals.map((entry) => (
                    <li key={entry.id} className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="font-medium">{entry.displayName}</span>
                      <span className="text-[var(--muted)]">
                        ({entry.accreditor}
                        {entry.accreditationNumber ? ` #${entry.accreditationNumber}` : ''} ·{' '}
                        {entry.area} · verified {entry.dateVerified})
                      </span>
                      {isSafeHttpUrl(entry.publicListUrl) && (
                        <a
                          href={entry.publicListUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--green)] underline underline-offset-2 text-[13px]"
                        >
                          Verify listing
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="group hero-image-fade rounded-[20px] overflow-hidden border border-[var(--sand)] bg-[var(--sand)]/35 aspect-[4/5] md:aspect-[16/10] shadow-[0_4px_18px_rgba(17,24,39,0.05)] hover:shadow-[0_18px_40px_rgba(17,24,39,0.12)] transition-shadow duration-500 ease-out">
              {!imgFailed ? (
                <img
                  src={imgSrc}
                  alt={publishedContent.photos.hero.alt || 'Bengaluru planning help desk'}
                  onError={handleImageError}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-center text-[15px] text-[var(--green)]">
                  Bengaluru planning help desk
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
