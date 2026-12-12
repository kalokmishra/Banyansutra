import { siteConfig } from '../config/siteConfig';
import { BanyanSutraLogoMark } from './BanyanSutraIcons';

export function FiduciaryManifestoSection() {
  return (
    <section className="border-b border-[#E5E2DC] bg-[#FFFFFF]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
        {/* Concise, Warm "Why BanyanSutra" Editorial Micro-Story Band */}
        <div
          id="why-banyansutra"
          className="scroll-mt-24 mb-14 bg-[#ECFDF5] border border-[#14532D]/20 rounded-[6px] p-6 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <BanyanSutraLogoMark className="w-11 h-11 shrink-0" />
                <div>
                  <p className="font-mono text-[11px] tracking-[0.08em] text-[#9A3412] font-semibold">
                    {siteConfig.whyBanyanSutra.kicker}
                  </p>
                  <p className="font-serif text-[20px] sm:text-[22px] text-[#111827] leading-snug mt-0.5">
                    {siteConfig.whyBanyanSutra.heading}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 lg:pl-8 lg:border-l border-[#14532D]/15">
              <p className="font-serif text-[18px] sm:text-[20px] leading-[1.6] text-[#111827]">
                “{siteConfig.whyBanyanSutra.story}”
              </p>
              <p className="text-[13.5px] leading-relaxed text-[#4B5563] mt-3">
                {siteConfig.whyBanyanSutra.audienceNote}
              </p>
            </div>
          </div>
        </div>

        {/* Two-Column Fee & Direct Settlement Manifesto */}
        <div
          id="how-we-get-paid"
          className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
        >
          {/* Left Column: Fee Thesis + Payment Flow Ledger */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.08em] text-[#9A3412] font-medium">
              {siteConfig.fiduciaryManifesto.kicker}
            </p>

            <h2 className="font-serif text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.12] tracking-[-0.02em] font-normal text-[#111827] mt-3">
              {siteConfig.fiduciaryManifesto.heading}
            </h2>

            <p className="text-[15px] leading-[1.68] text-[#4B5563] mt-5">
              {siteConfig.fiduciaryManifesto.intro}
            </p>

            {/* Tactile Settlement Verification Box */}
            <div className="mt-8 bg-[#FAF9F6] border border-[#E5E2DC] rounded-[6px] p-5">
              <div className="font-mono text-[10.5px] tracking-[0.07em] text-[#4B5563] pb-2.5 border-b border-[#E5E2DC] flex items-center justify-between">
                <span>SETTLEMENT RULE</span>
                <span className="text-[#14532D] font-medium">NO PATIENT FUNDS HANDLED</span>
              </div>

              <dl className="mt-3.5 space-y-3 text-[13px]">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#4B5563]">Patient coordination fee to {siteConfig.brand.name}</dt>
                  <dd className="font-mono tabular-nums font-semibold text-[#14532D] whitespace-nowrap">
                    ₹0 / $0.00
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 pt-3 border-t border-[#E5E2DC]">
                  <dt className="text-[#4B5563]">Clinical bill paid to hospital counter</dt>
                  <dd className="font-mono tabular-nums font-semibold text-[#111827] whitespace-nowrap">
                    100% Direct
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 pt-3 border-t border-[#E5E2DC]">
                  <dt className="text-[#4B5563]">Invoice parity vs. walk-in hospital rate</dt>
                  <dd className="font-mono tabular-nums font-semibold text-[#111827] whitespace-nowrap">
                    1:1 Identical
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Column: Two Candid Structured Blocks Separated by Hairline */}
          <div className="lg:col-span-7 border-t border-[#E5E2DC] lg:border-t-0 lg:border-l lg:border-[#E5E2DC] pt-8 lg:pt-0 lg:pl-12">
            <div className="divide-y divide-[#E5E2DC]">
              {siteConfig.fiduciaryManifesto.pillars.map((pillar, index) => (
                <article
                  key={pillar.number}
                  className={index === 0 ? 'pb-9' : 'pt-9'}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[13px] font-semibold text-[#9A3412] tabular-nums">
                      {pillar.number}.
                    </span>
                    <h3 className="font-serif text-[23px] sm:text-[25px] leading-snug font-normal text-[#111827]">
                      {pillar.title}
                    </h3>
                  </div>

                  <p className="text-[15.5px] leading-[1.72] text-[#4B5563] mt-3.5 max-w-[62ch]">
                    {pillar.body}
                  </p>

                  <p className="font-mono text-[11px] tracking-[0.06em] text-[#14532D] mt-5 pt-3 border-t border-[#E5E2DC] inline-block">
                    {pillar.ruleTag}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
