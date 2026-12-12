import { ArrowRight, ShieldCheck } from 'lucide-react';
import {
  siteConfig,
  ProcedureId,
  formatUsd,
  buildWhatsAppUrl,
} from '../config/siteConfig';

interface HeroArbitrageSectionProps {
  selectedProcedure: ProcedureId;
  onSelectProcedure: (procedure: ProcedureId) => void;
  onRequestProcedureQuote: (procedure: ProcedureId) => void;
}

export function HeroArbitrageSection({
  selectedProcedure,
  onSelectProcedure,
  onRequestProcedureQuote,
}: HeroArbitrageSectionProps) {
  const activeProfile =
    siteConfig.procedures.find((p) => p.id === selectedProcedure) ?? siteConfig.procedures[0];

  const bengaluruAllIn = activeProfile.bengaluruHospitalCost + activeProfile.travelStayCost;
  const netCashSaved = activeProfile.usCost - bengaluruAllIn;
  const percentSaved = Math.round((netCashSaved / activeProfile.usCost) * 100);

  const whatsappHeroUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.brand.advisorName} at ${siteConfig.brand.name} Bengaluru — I would like to compare 3 unedited hospital estimates in Bengaluru for ${activeProfile.fullName}.`
  );

  return (
    <section id="the-math" className="border-b border-[#E5E2DC]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column (58% / 7 cols): Editorial Value Thesis + Calm Fiduciary Trust Strip */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[11px] sm:text-[11.5px] tracking-[0.07em] text-[#9A3412] font-medium">
                {siteConfig.hero.kicker}
              </p>

              <h1 className="font-serif text-[clamp(2.25rem,3.9vw,3.5rem)] leading-[1.07] tracking-[-0.025em] font-normal text-[#111827] mt-4 max-w-[19ch]">
                {siteConfig.hero.headline}
              </h1>

              <p className="text-[15.5px] sm:text-[16.5px] leading-[1.7] text-[#4B5563] mt-6 max-w-[58ch]">
                {siteConfig.hero.subheadline}
              </p>

              {/* Primary + Secondary Actions */}
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7">
                <button
                  type="button"
                  onClick={() => onRequestProcedureQuote(activeProfile.id)}
                  className="inline-flex items-center justify-center bg-[#14532D] hover:bg-[#0F3F22] text-white text-[14px] font-medium px-6 py-3.5 rounded-[6px] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#14532D]"
                >
                  {siteConfig.hero.primaryCta}
                </button>

                <a
                  href={whatsappHeroUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[14px] font-medium text-[#111827] hover:text-[#9A3412] transition-colors group w-fit border-b border-[#111827]/25 hover:border-[#9A3412] pb-1 whitespace-nowrap"
                >
                  <span>{siteConfig.hero.secondaryCta}</span>
                  <ArrowRight
                    size={16}
                    strokeWidth={1.75}
                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </a>
              </div>

              {/* Prominent, Calm Fiduciary Trust Strip directly beneath Hero CTA */}
              <div className="mt-8 bg-[#ECFDF5] border border-[#14532D]/20 rounded-[6px] overflow-hidden">
                <div className="px-4 py-2.5 border-b border-[#14532D]/15 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={15} strokeWidth={2} className="text-[#14532D] shrink-0" />
                    <span className="font-mono text-[10.5px] font-semibold tracking-[0.07em] text-[#14532D]">
                      INDEPENDENT PATIENT FIDUCIARY PLEDGE
                    </span>
                  </div>
                  <span className="font-mono text-[10.5px] text-[#9A3412] font-medium hidden sm:inline">
                    NO BROKER MARKUPS
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#14532D]/15">
                  {siteConfig.hero.fiduciaryStrip.map((badge) => (
                    <div key={badge.label} className="px-4 py-3.5">
                      <div className="text-[13px] font-semibold text-[#14532D] leading-snug">
                        {badge.label}
                      </div>
                      <div className="text-[11.5px] text-[#4B5563] mt-1 leading-snug">
                        {badge.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quiet Advocacy Support Footnote */}
            <div className="mt-6 pt-5 border-t border-[#E5E2DC] flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-[#4B5563]">
              <span>24–48 HRS TO UNEDITED ESTIMATES</span>
              <span className="text-[#E5E2DC]" aria-hidden="true">•</span>
              <span>15-MIN SURGEON VIDEO CONSULT BEFORE BOOKING</span>
              <span className="text-[#E5E2DC]" aria-hidden="true">•</span>
              <span>BESIDE-YOU GROUND COMPANIONSHIP</span>
            </div>
          </div>

          {/* Right Column (42% / 5 cols): Interactive Real Cost Ledger */}
          <div className="lg:col-span-5">
            <div className="bg-[#FFFFFF] border border-[#E5E2DC] rounded-[6px] overflow-hidden">
              {/* Document Header Strip */}
              <div className="bg-[#FAF9F6] border-b border-[#E5E2DC] px-5 py-3 flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#4B5563]">
                  REAL COST LEDGER · USD BENCHMARK
                </span>
                <span className="font-mono text-[10px] font-medium tracking-[0.07em] text-[#9A3412] border border-[#9A3412]/35 px-2 py-0.5 rounded-[2px] whitespace-nowrap">
                  DIRECT BILLING
                </span>
              </div>

              {/* Procedure Tabs (2x2 Swiss hairline grid) */}
              <div
                role="tablist"
                aria-label="Select procedure cost comparison"
                className="grid grid-cols-2 border-b border-[#E5E2DC] bg-[#FAF9F6]/60"
              >
                {siteConfig.procedures.map((proc, index) => {
                  const isActive = proc.id === activeProfile.id;
                  const borderClasses = [
                    index % 2 === 0 ? 'border-r border-[#E5E2DC]' : '',
                    index < 2 ? 'border-b border-[#E5E2DC]' : '',
                  ].join(' ');

                  return (
                    <button
                      key={proc.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => onSelectProcedure(proc.id)}
                      className={`px-3.5 py-2.5 text-left text-[12px] sm:text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#14532D] ${borderClasses} ${
                        isActive
                          ? 'bg-[#FFFFFF] text-[#14532D] shadow-[inset_0_-2px_0_0_#14532D]'
                          : 'text-[#4B5563] hover:text-[#111827] hover:bg-[#FFFFFF]/70'
                      }`}
                    >
                      {proc.tabLabel}
                    </button>
                  );
                })}
              </div>

              {/* Ledger Breakdown Content */}
              <div className="p-5 sm:p-6">
                <div>
                  <h2 className="font-serif text-[20px] leading-snug font-medium text-[#111827]">
                    {activeProfile.fullName}
                  </h2>
                  <p className="text-[12.5px] text-[#4B5563] mt-1 leading-relaxed">
                    {activeProfile.clinicalNote}
                  </p>
                </div>

                {/* Line-item Ledger */}
                <dl className="mt-5 border-t border-[#E5E2DC] divide-y divide-[#E5E2DC]">
                  {/* Row 1: US Cost */}
                  <div className="py-3.5 flex items-start justify-between gap-4">
                    <div>
                      <dt className="text-[13.5px] font-medium text-[#111827]">
                        {activeProfile.usLabel}
                      </dt>
                      <dd className="text-[11.5px] text-[#4B5563] mt-0.5 leading-snug">
                        {activeProfile.usBenchmarkSource}
                      </dd>
                    </div>
                    <dd className="font-mono tabular-nums text-[15px] font-medium text-[#111827] whitespace-nowrap shrink-0">
                      {formatUsd(activeProfile.usCost)}
                    </dd>
                  </div>

                  {/* Row 2: Bengaluru Hospital */}
                  <div className="py-3.5 flex items-start justify-between gap-4">
                    <div>
                      <dt className="text-[13.5px] font-medium text-[#111827]">
                        {activeProfile.bengaluruHospitalLabel}
                      </dt>
                      <dd className="font-mono text-[11px] text-[#4B5563] mt-0.5 leading-snug">
                        {activeProfile.implantOrProtocol}
                      </dd>
                    </div>
                    <dd className="font-mono tabular-nums text-[15px] font-medium text-[#111827] whitespace-nowrap shrink-0">
                      {formatUsd(activeProfile.bengaluruHospitalCost)}
                    </dd>
                  </div>

                  {/* Row 3: Flight + Recovery Stay */}
                  <div className="py-3.5 flex items-start justify-between gap-4">
                    <div>
                      <dt className="text-[13.5px] font-medium text-[#111827]">
                        {activeProfile.travelStayLabel}
                      </dt>
                      <dd className="text-[11.5px] text-[#4B5563] mt-0.5 leading-snug">
                        Economy round-trip + restorative veranda stay 10 mins from ward
                      </dd>
                    </div>
                    <dd className="font-mono tabular-nums text-[15px] font-medium text-[#111827] whitespace-nowrap shrink-0">
                      {formatUsd(activeProfile.travelStayCost)}
                    </dd>
                  </div>

                  {/* Row 4: Bengaluru All-In Subtotal */}
                  <div className="py-3 flex items-center justify-between gap-4 bg-[#FAF9F6] -mx-5 sm:-mx-6 px-5 sm:px-6">
                    <dt className="font-mono text-[11.5px] tracking-[0.03em] text-[#4B5563]">
                      BENGALURU ALL-IN ESTIMATE ({activeProfile.typicalInpatientDays})
                    </dt>
                    <dd className="font-mono tabular-nums text-[14px] font-semibold text-[#111827] whitespace-nowrap shrink-0">
                      {formatUsd(bengaluruAllIn)}
                    </dd>
                  </div>
                </dl>

                {/* Net Cash Saved Double-Rule Summary on Soft Moss Tint */}
                <div className="mt-4 p-4 rounded-[4px] bg-[#ECFDF5] border border-[#14532D]/15 flex items-baseline justify-between gap-4">
                  <div>
                    <div className="text-[14px] font-semibold text-[#111827]">
                      Net Cash Saved
                    </div>
                    <div className="font-mono text-[11px] text-[#14532D] mt-0.5">
                      {percentSaved}% lower after flights &amp; {activeProfile.stayDurationDays}-day stay
                    </div>
                  </div>
                  <div className="font-mono tabular-nums text-[26px] sm:text-[28px] font-semibold tracking-tight text-[#14532D] whitespace-nowrap">
                    {formatUsd(netCashSaved)}
                  </div>
                </div>

                {/* Ledger Bottom Action */}
                <div className="mt-5 pt-4 border-t border-[#E5E2DC]">
                  <button
                    type="button"
                    onClick={() => onRequestProcedureQuote(activeProfile.id)}
                    className="w-full flex items-center justify-between gap-3 text-left text-[13.5px] font-medium text-[#14532D] hover:text-[#9A3412] transition-colors group cursor-pointer py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded-[4px]"
                  >
                    <span>Request unedited hospital estimates for this procedure</span>
                    <ArrowRight
                      size={16}
                      strokeWidth={1.75}
                      className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
