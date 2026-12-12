import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { formatUsd, siteConfig } from '../config/siteConfig';

export function CostSection() {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const { cost } = siteConfig;

  return (
    <section
      id="cost"
      aria-labelledby="cost-heading"
      className="scroll-mt-20 border-b border-[var(--sand)]"
    >
      <div className="max-w-[1120px] mx-auto px-5 md:px-8 py-14 md:py-[72px]">
        <div className="max-w-[820px]">
          <h2
            id="cost-heading"
            className="font-serif font-medium text-[30px] md:text-[40px] leading-[1.18] tracking-[-0.015em] text-[var(--ink)]"
          >
            {cost.heading}
          </h2>
          <p className="mt-2.5 text-[15px] md:text-[16px] text-[var(--muted)]">
            {cost.procedureLabel}
          </p>

          <div className="mt-7 rounded-[20px] border border-[var(--sand)] bg-[var(--sand)]/30 p-6 md:p-9">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              <div>
                <p className="text-[14px] font-medium text-[#414F48]">
                  {cost.usLabel}
                </p>
                <p className="mt-2 font-mono tabular-nums text-[36px] md:text-[44px] font-medium leading-none text-[var(--ink)]">
                  {formatUsd(cost.usBenchmark)}
                </p>
                <p className="mt-2 text-[13.5px] text-[#414F48]">
                  {cost.usCaption}
                </p>
              </div>

              <div className="sm:border-l sm:border-[var(--sand)] sm:pl-8">
                <p className="text-[14px] font-medium text-[var(--green)]">
                  {cost.bengaluruLabel}
                </p>
                <p className="mt-2 font-mono tabular-nums text-[36px] md:text-[44px] font-medium leading-none text-[var(--green)]">
                  {formatUsd(cost.bengaluruSurgicalFee)}
                </p>
                <p className="mt-2 text-[13.5px] text-[#414F48]">
                  {cost.bengaluruCaption}
                </p>
              </div>
            </div>

            <p className="mt-6 pt-5 border-t border-[var(--sand)] text-[17px] md:text-[18px] font-medium text-[var(--ink)]">
              {cost.ratioSentence}
            </p>
          </div>

          <p className="mt-6 text-[16px] leading-[1.65] text-[var(--ink)]">
            {cost.fundingDisclosure}
          </p>

          <div className="mt-5">
            <button
              type="button"
              aria-expanded={detailsOpen}
              aria-controls="cost-details-panel"
              onClick={() => setDetailsOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 min-h-[44px] text-[15px] font-medium text-[var(--green)] underline underline-offset-4 decoration-[var(--green)]/50 hover:decoration-[var(--green)] cursor-pointer transition-colors"
            >
              <span>See the details</span>
              <ChevronDown
                size={17}
                strokeWidth={2}
                aria-hidden="true"
                className={`transition-transform ${detailsOpen ? 'rotate-180' : ''}`}
              />
            </button>

            <div
              id="cost-details-panel"
              hidden={!detailsOpen}
              className="mt-4 rounded-[20px] border border-[var(--sand)] bg-white p-6 md:p-7 space-y-4"
            >
              <dl className="divide-y divide-[var(--sand)] text-[15.5px]">
                <div className="pb-3 flex items-baseline justify-between gap-4">
                  <dt className="text-[var(--muted)]">{cost.bengaluruLabel}</dt>
                  <dd className="font-mono tabular-nums font-medium text-[var(--ink)]">
                    {formatUsd(cost.bengaluruSurgicalFee)}
                  </dd>
                </div>
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <dt className="text-[var(--muted)]">{cost.flightsAndStayLabel}</dt>
                  <dd className="font-mono tabular-nums font-medium text-[var(--ink)]">
                    {formatUsd(cost.flightsAndStay)}
                  </dd>
                </div>
                <div className="pt-3 flex items-baseline justify-between gap-4">
                  <dt className="font-medium text-[var(--ink)]">
                    Estimated all-in total in Bengaluru
                  </dt>
                  <dd className="font-mono tabular-nums text-[18px] font-semibold text-[var(--green)]">
                    {formatUsd(cost.allInTotal)}
                  </dd>
                </div>
              </dl>

              <p className="text-[14.5px] leading-[1.6] text-[var(--ink)] pt-1">
                {cost.likeForLikeNote}
              </p>

              <p className="text-[13.5px] leading-[1.6] text-[var(--muted)]">
                {cost.detailsFootnote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
