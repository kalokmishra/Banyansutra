import { StepIcon } from './BanyanSutraIcons';
import { siteConfig } from '../config/siteConfig';

export function HowItWorksSection() {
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

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {siteConfig.howItWorks.steps.map((step) => (
            <li
              key={step.number}
              className="rounded-[20px] border border-[var(--sand)] bg-white p-6 md:p-7 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="w-12 h-12 rounded-full bg-[var(--sand)]/45 border border-[var(--sand)] inline-flex items-center justify-center shrink-0">
                  <StepIcon icon={step.icon} className="w-7 h-7" />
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
        </ol>

        <p className="mt-7 text-[15px] md:text-[16px] text-[var(--muted)]">
          {siteConfig.howItWorks.afterNote}
        </p>
      </div>
    </section>
  );
}
