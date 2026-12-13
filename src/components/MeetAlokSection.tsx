import { useEffect, useState } from 'react';
import { publishedContent } from '../config/siteConfig';

export function MeetAlokSection() {
  const { alok_photo, alok_name, alok_headline, alok_bio, alok_subtext } =
    publishedContent.meetAlok;
  const photoUrl = alok_photo.url.trim() || publishedContent.photos.advisor.url.trim();
  const photoAlt =
    alok_photo.alt.trim() ||
    publishedContent.photos.advisor.alt.trim() ||
    `${alok_name}, based in Bengaluru`;

  const [imgError, setImgError] = useState(false);
  useEffect(() => {
    setImgError(false);
  }, [photoUrl]);

  const hasPhoto = Boolean(photoUrl) && !imgError;
  const initial = alok_name.trim().charAt(0).toUpperCase() || 'A';

  return (
    <section
      id="meet-alok"
      aria-labelledby="meet-alok-heading"
      className="scroll-mt-20 border-b border-[var(--sand)]"
    >
      <div className="max-w-[1120px] mx-auto px-5 md:px-8 py-12 md:py-16">
        <div className="max-w-[780px] rounded-[20px] border border-[var(--sand)] bg-white p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8 text-center sm:text-left">
          <div className="w-[120px] h-[120px] rounded-full overflow-hidden border border-[var(--sand)] bg-[var(--sand)]/55 shrink-0 flex items-center justify-center">
            {hasPhoto ? (
              <img
                src={photoUrl}
                alt={photoAlt}
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <span
                aria-label={alok_name}
                className="font-serif font-medium text-[44px] leading-none text-[var(--green)] select-none"
              >
                {initial}
              </span>
            )}
          </div>

          <div className="space-y-3 min-w-0">
            <h2
              id="meet-alok-heading"
              className="font-serif font-medium text-[24px] md:text-[28px] leading-[1.25] tracking-[-0.01em] text-[var(--green)]"
            >
              {alok_headline}
            </h2>

            <p className="text-[16px] md:text-[17px] leading-[1.65] text-[var(--ink)]">
              {alok_bio}
            </p>

            {alok_subtext.trim() && (
              <p className="text-[14.5px] leading-[1.5] text-[var(--muted)] pt-0.5">
                {alok_subtext}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
