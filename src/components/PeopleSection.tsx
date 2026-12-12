import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { BanyanSutraLogoMark } from './BanyanSutraIcons';
import { buildWhatsAppLink, publishedContent, siteConfig } from '../config/siteConfig';

export function PeopleSection() {
  const [imgError, setImgError] = useState(false);
  const { advisor, ownerNote, photos } = publishedContent;
  const hasPhoto = Boolean(photos.advisor.url) && !imgError;
  const showOwnerNote = ownerNote.show && ownerNote.text.trim().length > 0;
  const messageAdvisorUrl = buildWhatsAppLink(siteConfig.whatsappMessages.messageAdvisor);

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
              {hasPhoto ? (
                <img
                  src={photos.advisor.url}
                  alt={photos.advisor.alt || `${advisor.name} at the Bengaluru concierge desk`}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="w-full h-full flex items-center justify-center p-8"
                >
                  <BanyanSutraLogoMark className="w-16 h-16 opacity-60" />
                </div>
              )}
            </div>
          </div>

          <div className="md:col-span-7 space-y-5">
            <h2
              id="people-heading"
              className="font-serif font-medium text-[30px] md:text-[40px] leading-[1.18] tracking-[-0.015em] text-[var(--green)]"
            >
              Someone who will reply
            </h2>

            <p className="text-[18px] font-medium text-[var(--ink)]">{advisor.name}</p>

            {showOwnerNote && (
              <p className="text-[17px] md:text-[18px] leading-[1.65] text-[var(--muted)] max-w-[52ch]">
                {ownerNote.text}
              </p>
            )}

            <div className="pt-1">
              <a
                href={messageAdvisorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3 rounded-full bg-[var(--green)] hover:bg-[var(--green-hover)] text-white text-[16px] font-medium transition-colors"
              >
                <MessageCircle size={18} strokeWidth={1.9} aria-hidden="true" />
                <span>Message {advisor.name} on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
