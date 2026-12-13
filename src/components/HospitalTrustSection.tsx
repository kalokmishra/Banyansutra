import { publishedContent } from '../config/siteConfig';

export function HospitalTrustSection() {
  const { hospital_section_title, hospital_section_text, hospital_logos } =
    publishedContent.hospitalTrust;
  const visibleLogos = hospital_logos.filter((logo) => Boolean(logo.url.trim()));

  return (
    <section
      id="hospitals"
      aria-labelledby="hospitals-heading"
      className="scroll-mt-20 border-b border-[var(--sand)]"
    >
      <div className="max-w-[1120px] mx-auto px-5 md:px-8 py-14 md:py-[72px]">
        <div className="max-w-[760px] space-y-5">
          <h2
            id="hospitals-heading"
            className="font-serif font-medium text-[30px] md:text-[40px] leading-[1.18] tracking-[-0.015em] text-[var(--green)]"
          >
            {hospital_section_title}
          </h2>

          <p className="text-[17px] md:text-[18px] leading-[1.65] text-[var(--ink)]">
            {hospital_section_text}
          </p>

          {visibleLogos.length > 0 && (
            <ul
              aria-label="Partner hospital logos"
              className="pt-2 flex flex-wrap items-center gap-6 sm:gap-8"
            >
              {visibleLogos.map((logo) => (
                <li
                  key={logo.id}
                  className="rounded-[12px] border border-[var(--sand)] bg-white px-4 py-3 flex items-center justify-center"
                >
                  <img
                    src={logo.url}
                    alt={logo.alt || 'Accredited hospital logo'}
                    loading="lazy"
                    className="h-10 sm:h-12 w-auto max-w-[150px] object-contain grayscale opacity-80 hover:opacity-100 transition-opacity"
                  />
                </li>
              ))}
            </ul>
          )}

          <p className="text-[14px] md:text-[14.5px] leading-[1.6] text-[var(--muted)] pt-1">
            Hospital names and surgeon profiles are shared in your personal estimates. We do not
            publish them publicly until a formal partnership is confirmed.
          </p>
        </div>
      </div>
    </section>
  );
}
