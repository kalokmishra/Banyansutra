import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { BanyanBackgroundMotif } from './BanyanSutraIcons';
import { buildWhatsAppLink, siteConfig } from '../config/siteConfig';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);
  const sendScansUrl = buildWhatsAppLink(siteConfig.whatsappMessages.sendScans);
  const askQuestionUrl = buildWhatsAppLink(siteConfig.whatsappMessages.askQuestion);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[var(--sand)]"
    >
      <BanyanBackgroundMotif
        className="pointer-events-none select-none absolute -top-10 -right-16 w-[320px] h-[320px] md:w-[440px] md:h-[440px] opacity-[0.06]"
      />

      <div className="relative max-w-[1120px] mx-auto px-5 md:px-8 pt-8 pb-14 md:py-[72px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5 md:space-y-6">
            <p className="text-[14px] md:text-[15px] font-medium text-[var(--green)]">
              {siteConfig.hero.eyebrow}
            </p>

            <h1
              id="hero-heading"
              className="font-serif font-medium text-[40px] leading-[1.12] md:text-[56px] md:leading-[1.08] tracking-[-0.02em] text-[var(--ink)]"
            >
              {siteConfig.hero.heading}
            </h1>

            <p className="text-[17px] md:text-[18px] leading-[1.6] text-[var(--muted)] max-w-[54ch]">
              {siteConfig.hero.subline}
            </p>

            <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-6">
              <a
                href={sendScansUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-[16px] font-medium transition-colors"
              >
                <MessageCircle size={18} strokeWidth={1.9} aria-hidden="true" />
                <span>{siteConfig.hero.primaryCta}</span>
              </a>

              <a
                href={askQuestionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center sm:justify-start min-h-[44px] text-[15px] font-medium text-[var(--green)] underline underline-offset-4 decoration-[var(--green)]/50 hover:decoration-[var(--green)] transition-colors"
              >
                {siteConfig.hero.secondaryCta}
              </a>
            </div>

            <p className="text-[14px] text-[var(--muted)] pt-0.5">
              {siteConfig.hero.microcopy}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="group hero-image-fade rounded-[20px] overflow-hidden border border-[var(--sand)] bg-[var(--sand)]/35 aspect-[4/5] md:aspect-[16/10] shadow-[0_4px_18px_rgba(17,24,39,0.05)] hover:shadow-[0_18px_40px_rgba(17,24,39,0.12)] transition-shadow duration-500 ease-out">
              {!imgError ? (
                <img
                  src={siteConfig.hero.photoSrc}
                  alt={siteConfig.hero.photoAlt}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-center text-[15px] text-[var(--green)]">
                  Bengaluru concierge desk
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
