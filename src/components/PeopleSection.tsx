import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink, siteConfig } from '../config/siteConfig';

export function PeopleSection() {
  const [imgError, setImgError] = useState(false);
  const messageAlokUrl = buildWhatsAppLink(siteConfig.whatsappMessages.messageAlok);

  return (
    <section
      id="people"
      aria-labelledby="people-heading"
      className="scroll-mt-20 border-b border-[var(--sand)]"
    >
      <div className="max-w-[1120px] mx-auto px-5 md:px-8 py-14 md:py-[72px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          <div className="md:col-span-5">
            <div className="rounded-[20px] overflow-hidden border border-[var(--sand)] bg-[var(--sand)]/35 aspect-[4/3]">
              {!imgError ? (
                <img
                  src={siteConfig.people.photoSrc}
                  alt={siteConfig.people.photoAlt}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-6 text-center text-[15px] text-[var(--green)]">
                  {siteConfig.brand.advisorName} — Bengaluru Desk
                </div>
              )}
            </div>
          </div>

          <div className="md:col-span-7 space-y-5">
            <h2
              id="people-heading"
              className="font-serif font-medium text-[30px] md:text-[40px] leading-[1.18] tracking-[-0.015em] text-[var(--ink)]"
            >
              {siteConfig.people.heading}
            </h2>

            <p className="text-[17px] md:text-[18px] leading-[1.65] text-[var(--ink)] max-w-[50ch]">
              {siteConfig.people.note}
            </p>

            <div className="pt-1">
              <a
                href={messageAlokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3 rounded-full bg-[var(--green)] hover:bg-[var(--green-hover)] text-white text-[16px] font-medium transition-colors"
              >
                <MessageCircle size={18} strokeWidth={1.9} aria-hidden="true" />
                <span>{siteConfig.people.ctaLabel}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Add real, consented testimonials here only when available. */}
      </div>
    </section>
  );
}
