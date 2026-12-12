import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  computeCostPercentageRange,
  hasDisplayableCostNumbers,
  hasDisplayableFlights,
  hasValidBengaluruCitation,
  hasValidFxInfo,
  hasValidUsCitation,
  isPlaceholderText,
  isSafeHttpUrl,
  isValidPublishedCost,
} from '../lib/contentSchema';
import { buildWhatsAppLink, formatUsd, publishedContent, siteConfig } from '../config/siteConfig';

export function CostSection() {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const { cost, benchmarkDetails } = publishedContent;

  const hasNumbers = hasDisplayableCostNumbers(cost);
  const isFullySourced = isValidPublishedCost(cost);
  const hasUsCitation = hasValidUsCitation(cost);
  const hasBengaluruCitation = hasValidBengaluruCitation(cost);
  const hasFx = hasValidFxInfo(cost);
  const hasFlights = hasDisplayableFlights(cost);
  const flightsOriginLabel = !isPlaceholderText(cost.flightsOrigin) ? cost.flightsOrigin : null;
  const ratioRange = computeCostPercentageRange(cost);
  const whatsappUrl = buildWhatsAppLink(siteConfig.whatsappMessages.askQuestion);

  const totalLow =
    hasNumbers && hasFlights && cost.bengaluruLow !== null && cost.flightsLow !== null
      ? cost.bengaluruLow + cost.flightsLow
      : null;
  const totalHigh =
    hasNumbers && hasFlights && cost.bengaluruHigh !== null && cost.flightsHigh !== null
      ? cost.bengaluruHigh + cost.flightsHigh
      : null;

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
            className="font-serif font-medium text-[30px] md:text-[40px] leading-[1.18] tracking-[-0.015em] text-[var(--green)]"
          >
            What it costs your family
          </h2>

          {hasNumbers &&
          ratioRange &&
          cost.usLow !== null &&
          cost.usHigh !== null &&
          cost.bengaluruLow !== null &&
          cost.bengaluruHigh !== null ? (
            <div className="mt-7 rounded-[20px] border border-[var(--sand)] bg-[var(--sand)]/30 p-6 md:p-9 space-y-6">
              {!isFullySourced && (
                <div className="pb-4 border-b border-[var(--sand)] space-y-1">
                  <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
                    Indicative ballpark guide · Primary total knee replacement
                  </p>
                  <p className="text-[14px] leading-[1.55] text-[#414F48]">
                    Rough planning ranges only. Your exact written estimates come directly from
                    Bengaluru hospital billing desks after they review your scans.
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                <div>
                  <p className="text-[14px] font-medium text-[#414F48]">
                    {hasUsCitation ? 'US self-pay, all-in' : 'US self-pay, all-in (ballpark)'}
                  </p>
                  <p className="mt-2 font-mono tabular-nums text-[28px] md:text-[34px] font-medium leading-tight text-[var(--ink)]">
                    {formatUsd(cost.usLow)} to {formatUsd(cost.usHigh)}
                  </p>
                  {hasUsCitation ? (
                    <p className="mt-2 text-[13.5px] text-[#414F48]">
                      Source:{' '}
                      {isSafeHttpUrl(cost.usSourceUrl) ? (
                        <a
                          href={cost.usSourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--green)] underline underline-offset-2"
                        >
                          {cost.usSourceName}
                        </a>
                      ) : (
                        <span>{cost.usSourceName}</span>
                      )}
                      . Figures last updated: {cost.usDate}.
                    </p>
                  ) : (
                    <p className="mt-2 text-[13.5px] text-[#414F48]">
                      Illustrative US self-pay ballpark; varies widely by hospital and state.
                    </p>
                  )}
                </div>

                <div className="sm:border-l sm:border-[var(--sand)] sm:pl-8">
                  <p className="text-[14px] font-medium text-[var(--green)]">
                    {hasBengaluruCitation
                      ? 'Bengaluru hospital and surgeon fees, including implant'
                      : 'Bengaluru hospital and surgeon fees, incl. implant (ballpark)'}
                  </p>
                  <p className="mt-2 font-mono tabular-nums text-[28px] md:text-[34px] font-medium leading-tight text-[var(--green)]">
                    {formatUsd(cost.bengaluruLow)} to {formatUsd(cost.bengaluruHigh)}
                  </p>
                  {hasBengaluruCitation ? (
                    <p className="mt-2 text-[13.5px] text-[#414F48]">
                      Source:{' '}
                      {isSafeHttpUrl(cost.bengaluruSourceUrl) ? (
                        <a
                          href={cost.bengaluruSourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--green)] underline underline-offset-2"
                        >
                          {cost.bengaluruSourceName}
                        </a>
                      ) : (
                        <span>{cost.bengaluruSourceName}</span>
                      )}
                      . Figures last updated: {cost.bengaluruDate}.
                    </p>
                  ) : (
                    <p className="mt-2 text-[13.5px] text-[#414F48]">
                      Indicative ballpark range; varies by hospital, implant model, and room choice.
                    </p>
                  )}
                </div>
              </div>

              <p className="pt-5 border-t border-[var(--sand)] text-[17px] md:text-[18px] font-medium text-[var(--ink)]">
                {ratioRange.sentence}
              </p>

              <div className="space-y-2 text-[14.5px] text-[#414F48]">
                {hasFx ? (
                  <p>
                    Exchange rate used:{' '}
                    <span className="font-mono tabular-nums text-[var(--ink)]">
                      {cost.fxRate} INR per USD
                    </span>
                    , source: {cost.fxSource}, date: {cost.fxDate}.
                  </p>
                ) : (
                  <p>
                    Shown in USD as a rough guide. Hospital billing desks issue formal quotes based
                    on your scans and the prevailing INR/USD exchange rate.
                  </p>
                )}
                {hasFlights && cost.flightsLow !== null && cost.flightsHigh !== null && (
                  <p>
                    Flights and a 14-night recovery stay: estimated{' '}
                    <span className="font-mono tabular-nums text-[var(--ink)]">
                      {formatUsd(cost.flightsLow)} to {formatUsd(cost.flightsHigh)}
                    </span>
                    {flightsOriginLabel ? ` from ${flightsOriginLabel}` : ''}. Varies by origin,
                    season, and booking date.
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-7 rounded-[20px] border border-[var(--sand)] bg-[var(--sand)]/30 p-6 md:p-8 space-y-3">
              <p className="text-[17px] font-medium text-[var(--ink)]">
                Figures are being updated. Ask us on WhatsApp for current estimates.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] text-[15px] font-medium text-[var(--green)] underline underline-offset-4"
              >
                Ask a question on WhatsApp
              </a>
            </div>
          )}

          <p className="mt-6 text-[16px] leading-[1.65] text-[var(--ink)]">
            Partner hospitals pay BanyanSutra a facilitation fee from their international outreach
            budgets. You pay nothing to BanyanSutra.{' '}
            {cost.writtenPricingConfirmed
              ? 'We ask each partner hospital to quote the same price you would pay walking in.'
              : "Ask us to show you the hospital's written pricing policy."}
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
              className="mt-4 rounded-[20px] border border-[var(--sand)] bg-white p-6 md:p-7 space-y-5"
            >
              {hasNumbers && cost.bengaluruLow !== null && cost.bengaluruHigh !== null ? (
                <dl className="divide-y divide-[var(--sand)] text-[15.5px]">
                  <div className="pb-3 flex items-baseline justify-between gap-4">
                    <dt className="text-[var(--muted)]">
                      Bengaluru hospital and surgeon fees (incl. implant
                      {isFullySourced ? '' : ', ballpark'})
                    </dt>
                    <dd className="font-mono tabular-nums font-medium text-[var(--ink)]">
                      {formatUsd(cost.bengaluruLow)} – {formatUsd(cost.bengaluruHigh)}
                    </dd>
                  </div>
                  {hasFlights && cost.flightsLow !== null && cost.flightsHigh !== null && (
                    <div className="py-3 flex items-baseline justify-between gap-4">
                      <dt className="text-[var(--muted)]">
                        Flights and 14-night recovery stay
                        {flightsOriginLabel ? ` (estimated from ${flightsOriginLabel})` : ' (ballpark)'}
                      </dt>
                      <dd className="font-mono tabular-nums font-medium text-[var(--ink)]">
                        {formatUsd(cost.flightsLow)} – {formatUsd(cost.flightsHigh)}
                      </dd>
                    </div>
                  )}
                  {totalLow !== null && totalHigh !== null && (
                    <div className="pt-3 flex items-baseline justify-between gap-4">
                      <dt className="font-medium text-[var(--ink)]">Estimated all-in total</dt>
                      <dd className="font-mono tabular-nums text-[17px] font-semibold text-[var(--green)]">
                        {formatUsd(totalLow)} – {formatUsd(totalHigh)}
                      </dd>
                    </div>
                  )}
                </dl>
              ) : (
                <p className="text-[15px] text-[var(--muted)]">
                  Figures are being updated. Ask us on WhatsApp for current estimates.
                </p>
              )}

              {benchmarkDetails.cases.length > 0 && (
                <div className="space-y-4 pt-2 border-t border-[var(--sand)]">
                  {benchmarkDetails.cases.map((item) => (
                    <div key={item.id} className="space-y-1 text-[14.5px]">
                      <p className="font-medium text-[var(--ink)]">
                        {item.label}
                        {hasNumbers && item.hospitalAndSurgeonFeeUsd !== null && (
                          <span className="ml-2 font-mono tabular-nums text-[var(--green)]">
                            {formatUsd(item.hospitalAndSurgeonFeeUsd)}
                          </span>
                        )}
                      </p>
                      {item.implantAndProtocol && (
                        <p className="text-[var(--muted)]">
                          Implant &amp; protocol: {item.implantAndProtocol}
                        </p>
                      )}
                      {item.inpatientNights && (
                        <p className="text-[var(--muted)]">Stay: {item.inpatientNights}</p>
                      )}
                      {item.exclusions && (
                        <p className="text-[var(--muted)]">Exclusions: {item.exclusions}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <p className="text-[14.5px] leading-[1.6] text-[var(--ink)] pt-1">
                US figure excludes post-discharge care, travel, and rehab. Compare like with like.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
