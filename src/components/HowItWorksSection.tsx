import { JourneyAccentIcon, StepIcon } from './BanyanSutraIcons';
import { publishedContent, siteConfig } from '../config/siteConfig';

export function HowItWorksSection() {
  const { step4_title, step4_items } = publishedContent.step4;

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-20 border-b border-[var(--sand)]"
    >
      <div className="max-w-[1120px] mx-auto px-5 md:px-8 py-14 md:py-[72px]">
        <h2
          id="how-it-works-heading"
          className="font-serif font-medium text-[30px] md:text-[40px] leading-[1.18] tracking-[-0.015em] text-[var(--green)] mb-8 md:mb-10"
        >
          {siteConfig.howItWorks.heading}
        </h2>

        <ol className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {siteConfig.howItWorks.steps.map((step) => (
            <li
              key={step.number}
              className="rounded-[20px] border border-[var(--sand)] bg-white p-6 md:p-7 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="w-16 h-16 rounded-2xl bg-[var(--bg)] border border-[var(--sand)] inline-flex items-center justify-center shrink-0 p-2">
                  <StepIcon icon={step.icon} className="w-full h-full" />
                </span>
                <span className="font-mono text-[13px] font-medium text-[var(--green)]">
                  {step.number}
                </span>
              </div>

              <h3 className="font-serif font-medium text-[22px] leading-[1.25] text-[var(--ink)]">
                {step.title}
              </h3>

              <p className="text-[16px] leading-[1.6] text-[var(--muted)]">
                {step.sentence}
              </p>
            </li>
          ))}

          <li className="rounded-[20px] border border-[var(--sand)] bg-white p-6 md:p-7 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <span className="w-16 h-16 rounded-2xl bg-[var(--bg)] border border-[var(--sand)] inline-flex items-center justify-center shrink-0 p-2">
                <JourneyAccentIcon icon="recovery" className="w-full h-full" />
              </span>
              <span className="font-mono text-[13px] font-medium text-[var(--green)]">
                04
              </span>
            </div>

            <h3 className="font-serif font-medium text-[22px] leading-[1.25] text-[var(--ink)]">
              {step4_title}
            </h3>

            <ul className="space-y-2 text-[15px] leading-[1.45] text-[var(--muted)]">
              {step4_items.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-[7px] w-1.5 h-1.5 rounded-full bg-[var(--green)] shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </li>
        </ol>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <div className="inline-flex items-center gap-2.5 shrink-0" aria-hidden="true">
            <span className="w-10 h-10 rounded-xl bg-white border border-[var(--sand)] inline-flex items-center justify-center p-1.5">
              <JourneyAccentIcon icon="visa" className="w-full h-full" />
            </span>
            <span className="w-10 h-10 rounded-xl bg-white border border-[var(--sand)] inline-flex items-center justify-center p-1.5">
              <JourneyAccentIcon icon="arrival" className="w-full h-full" />
            </span>
            <span className="w-10 h-10 rounded-xl bg-white border border-[var(--sand)] inline-flex items-center justify-center p-1.5">
              <JourneyAccentIcon icon="recovery" className="w-full h-full" />
            </span>
          </div>
          <p className="text-[15px] md:text-[16px] text-[var(--muted)]">
            {siteConfig.howItWorks.afterNote}
          </p>
        </div>
      </div>
    </section>
  );
}
