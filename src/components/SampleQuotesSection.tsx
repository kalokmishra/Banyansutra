import { useState } from 'react';
import { Check, Minus, ChevronDown, FileText } from 'lucide-react';
import {
  siteConfig,
  ProcedureId,
  formatUsd,
  computeProcedureMetrics,
} from '../config/siteConfig';

interface SampleQuotesSectionProps {
  selectedProcedure: ProcedureId;
  onSelectProcedure: (procedure: ProcedureId) => void;
  onRequestProcedureQuote: (procedure: ProcedureId) => void;
}

export function SampleQuotesSection({
  selectedProcedure,
  onSelectProcedure,
  onRequestProcedureQuote,
}: SampleQuotesSectionProps) {
  const [showDetailTable, setShowDetailTable] = useState(true);
  const [showInclusionsExclusions, setShowInclusionsExclusions] = useState(false);

  const activeProfile =
    siteConfig.procedures.find((p) => p.id === selectedProcedure) ?? siteConfig.procedures[0];
  const quoteRows = siteConfig.sampleQuotesByProcedure[activeProfile.id];
  const { bengaluruAllIn, netCashSaved, percentSaved, surgicalRatioPhrase } =
    computeProcedureMetrics(activeProfile);

  return (
    <section id="hospital-quotes" className="scroll-mt-20 border-b border-[#E5E2DC] bg-[#FAF9F6]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8 py-14 sm:py-20">
        {/* Asymmetric Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] tracking-[0.08em] text-[#9A3412] font-medium">
              WE EXPLAIN EACH LINE · 24–48 HOUR HOSPITAL ESTIMATES
            </p>
            <h2 className="font-serif text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.12] tracking-[-0.02em] font-normal text-[#111827] mt-2.5">
              Here is what a hospital estimate looks like.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.68] text-[#4B5563]">
              {siteConfig.benchmarkDisclosure.hospitalIssuedExplanation} You receive three written billing estimates side by side—with implant brands, surgeon training, and exclusions clearly listed.
            </p>
          </div>
        </div>

        {/* Document Container */}
        <div className="mt-9 bg-[#FFFFFF] border border-[#E5E2DC] rounded-[6px] overflow-hidden">
          {/* Top Document Bar + Procedure Switcher */}
          <div className="bg-[#FAF9F6] border-b border-[#E5E2DC] px-5 sm:px-6 py-3.5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <FileText size={16} strokeWidth={1.75} className="text-[#14532D] shrink-0" />
              <span className="font-mono text-[11px] font-medium tracking-[0.05em] text-[#111827]">
                ANONYMIZED BENCHMARKS · LAST UPDATED: {siteConfig.benchmarkDisclosure.dataAsOf}
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Filter sample hospital estimates by procedure"
              className="flex flex-wrap items-center gap-1.5"
            >
              {siteConfig.procedures.map((proc) => {
                const isActive = proc.id === activeProfile.id;
                return (
                  <button
                    key={proc.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectProcedure(proc.id)}
                    className={`px-3 py-1.5 text-[12px] font-medium rounded-[4px] border transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                      isActive
                        ? 'bg-[#14532D] text-white border-[#14532D]'
                        : 'bg-white text-[#4B5563] border-[#E5E2DC] hover:text-[#111827] hover:border-[#C8C3B9]'
                    }`}
                  >
                    {proc.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Simple Two-Column Benchmark Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E5E2DC] border-b border-[#E5E2DC]">
            <div className="p-5 sm:p-6">
              <p className="font-mono text-[10.5px] tracking-[0.06em] text-[#4B5563]">
                US SELF-PAY BENCHMARK ({siteConfig.benchmarkDisclosure.usBenchmarkSource})
              </p>
              <div className="mt-2 flex items-baseline justify-between gap-4">
                <span className="text-[14px] font-medium text-[#111827]">
                  Hospital and surgeon fees
                </span>
                <span className="font-mono tabular-nums text-[22px] font-semibold text-[#111827]">
                  {formatUsd(activeProfile.usCost)}
                </span>
              </div>
              <p className="text-[12.5px] text-[#4B5563] mt-2 leading-relaxed">
                {siteConfig.benchmarkDisclosure.likeForLikeNote}
              </p>
            </div>

            <div className="p-5 sm:p-6 bg-[#ECFDF5]/40">
              <p className="font-mono text-[10.5px] tracking-[0.06em] text-[#14532D]">
                BENGALURU INDICATIVE ALL-IN ({surgicalRatioPhrase.toUpperCase()} THE US SURGICAL BILL)
              </p>
              <dl className="mt-2 space-y-1.5 text-[13.5px]">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#4B5563]">Hospital and surgeon fees</dt>
                  <dd className="font-mono tabular-nums font-medium text-[#111827]">
                    {formatUsd(activeProfile.bengaluruHospitalCost)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#4B5563]">Flights and recovery stay (estimated)</dt>
                  <dd className="font-mono tabular-nums font-medium text-[#111827]">
                    {formatUsd(activeProfile.travelStayCost)}
                  </dd>
                </div>
                <div className="pt-2 mt-2 border-t border-[#14532D]/15 flex items-baseline justify-between gap-4">
                  <dt className="font-semibold text-[#111827]">
                    All-in estimate ({percentSaved}% lower · {formatUsd(netCashSaved)} difference)
                  </dt>
                  <dd className="font-mono tabular-nums text-[19px] font-semibold text-[#14532D]">
                    {formatUsd(bengaluruAllIn)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Expand / Collapse Bar for Detailed 3-Hospital Breakdown Table */}
          <div className="border-b border-[#E5E2DC] bg-[#FAF9F6] px-5 sm:px-6 py-3 flex items-center justify-between gap-4">
            <button
              type="button"
              aria-expanded={showDetailTable}
              aria-controls="hospital-benchmark-detail-table"
              onClick={() => setShowDetailTable((prev) => !prev)}
              className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#111827] hover:text-[#14532D] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded-[4px]"
            >
              <ChevronDown
                size={16}
                strokeWidth={1.75}
                className={`transition-transform duration-150 ${showDetailTable ? 'rotate-180 text-[#14532D]' : ''}`}
              />
              <span>
                {showDetailTable
                  ? 'Hide detailed 3-hospital comparison table'
                  : 'Show detailed 3-hospital comparison table'}
              </span>
            </button>

            <span className="font-mono text-[10.5px] text-[#4B5563] hidden sm:inline">
              3 ANONYMIZED BENGALURU HOSPITAL CLUSTERS
            </span>
          </div>

          {/* Detailed 3-Hospital Table (kept in DOM via hidden attribute so prerendered HTML contains all benchmark rows) */}
          <div id="hospital-benchmark-detail-table" hidden={!showDetailTable}>
            {/* Desktop 6-Column Comparison Table */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E5E2DC] bg-[#FAF9F6]/50">
                    <th className="py-3.5 pl-6 pr-4 font-mono text-[11px] font-medium tracking-[0.05em] text-[#4B5563] w-[20%]">
                      Hospital Area &amp; Accreditation
                    </th>
                    <th className="py-3.5 px-4 font-mono text-[11px] font-medium tracking-[0.05em] text-[#4B5563] w-[20%]">
                      Lead Surgeon Training
                    </th>
                    <th className="py-3.5 px-4 font-mono text-[11px] font-medium tracking-[0.05em] text-[#4B5563] w-[18%]">
                      Implant / Protocol
                    </th>
                    <th className="py-3.5 px-4 font-mono text-[11px] font-medium tracking-[0.05em] text-[#4B5563] w-[12%]">
                      Inpatient Stay
                    </th>
                    <th className="py-3.5 px-4 font-mono text-[11px] font-medium tracking-[0.05em] text-[#4B5563] w-[13%] text-right">
                      Hospital Desk Estimate
                    </th>
                    <th className="py-3.5 pl-4 pr-6 font-mono text-[11px] font-medium tracking-[0.05em] text-[#4B5563] w-[17%]">
                      Exclusions / Contingencies
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E2DC]">
                  {quoteRows.map((row) => (
                    <tr
                      key={row.optionCode}
                      className="align-top hover:bg-[#FAF9F6]/60 transition-colors"
                    >
                      <td className="py-5 pl-6 pr-4">
                        <div className="font-mono text-[11px] text-[#14532D] font-medium tracking-[0.04em]">
                          {row.optionCode} ·{' '}
                          <span className="text-[#9A3412]">{row.accreditations.join(' / ')}</span>
                        </div>
                        <div className="text-[14px] font-medium text-[#111827] mt-1 leading-snug">
                          {row.clusterName}
                        </div>
                      </td>
                      <td className="py-5 px-4 text-[13px] text-[#4B5563] leading-relaxed">
                        {row.surgeonPedigree}
                      </td>
                      <td className="py-5 px-4 text-[13px] text-[#111827] leading-relaxed">
                        {row.implantProtocol}
                      </td>
                      <td className="py-5 px-4 text-[13px] text-[#4B5563] leading-relaxed">
                        {row.inpatientStay}
                      </td>
                      <td className="py-5 px-4 text-right whitespace-nowrap">
                        <div className="font-mono tabular-nums text-[17px] font-semibold text-[#111827]">
                          {row.estimateUsd}
                        </div>
                        <div className="font-mono tabular-nums text-[11px] text-[#4B5563] mt-0.5">
                          {row.estimateInrApprox}
                        </div>
                      </td>
                      <td className="py-5 pl-4 pr-6 text-[12.5px] text-[#4B5563] leading-relaxed">
                        {row.exclusionsContingencies}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile & Tablet Structured Rows */}
            <div className="lg:hidden divide-y divide-[#E5E2DC]">
              {quoteRows.map((row) => (
                <div key={row.optionCode} className="p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-mono text-[11px] text-[#14532D] font-medium tracking-[0.04em]">
                        {row.optionCode} ·{' '}
                        <span className="text-[#9A3412]">{row.accreditations.join(' / ')}</span>
                      </div>
                      <h3 className="text-[15px] font-medium text-[#111827] mt-1">
                        {row.clusterName}
                      </h3>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-mono tabular-nums text-[18px] font-semibold text-[#111827]">
                        {row.estimateUsd}
                      </div>
                      <div className="font-mono tabular-nums text-[11px] text-[#4B5563]">
                        {row.estimateInrApprox}
                      </div>
                    </div>
                  </div>

                  <dl className="mt-4 pt-4 border-t border-[#E5E2DC] grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-[13px]">
                    <div>
                      <dt className="font-mono text-[10.5px] text-[#4B5563] tracking-[0.04em]">
                        LEAD SURGEON TRAINING
                      </dt>
                      <dd className="text-[#111827] mt-0.5 leading-relaxed">{row.surgeonPedigree}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10.5px] text-[#4B5563] tracking-[0.04em]">
                        IMPLANT / PROTOCOL
                      </dt>
                      <dd className="text-[#111827] mt-0.5 leading-relaxed">{row.implantProtocol}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10.5px] text-[#4B5563] tracking-[0.04em]">
                        INPATIENT STAY
                      </dt>
                      <dd className="text-[#4B5563] mt-0.5 leading-relaxed">{row.inpatientStay}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10.5px] text-[#4B5563] tracking-[0.04em]">
                        EXCLUSIONS / CONTINGENCIES
                      </dt>
                      <dd className="text-[#4B5563] mt-0.5 leading-relaxed">
                        {row.exclusionsContingencies}
                      </dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Toggle Bar: Show Standard Inclusions & Exclusions */}
          <div className="border-t border-[#E5E2DC] bg-[#FAF9F6] px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <button
                type="button"
                role="switch"
                id="toggle-inclusions"
                aria-checked={showInclusionsExclusions}
                onClick={() => setShowInclusionsExclusions((prev) => !prev)}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#14532D] ${
                  showInclusionsExclusions
                    ? 'bg-[#14532D] border-[#14532D]'
                    : 'bg-[#E5E2DC] border-[#D6D2C9]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-block h-4 w-4 rounded-full bg-white transition-transform duration-150 ${
                    showInclusionsExclusions ? 'translate-x-5.5' : 'translate-x-1'
                  }`}
                />
              </button>
              <label
                htmlFor="toggle-inclusions"
                className="text-[13.5px] font-medium text-[#111827] cursor-pointer select-none"
              >
                Show Standard Inclusions &amp; Exclusions
              </label>
            </div>

            <button
              type="button"
              onClick={() => onRequestProcedureQuote(activeProfile.id)}
              className="text-left sm:text-right font-mono text-[12px] font-medium text-[#14532D] hover:text-[#9A3412] underline underline-offset-4 cursor-pointer"
            >
              Send my scans for named hospital estimates →
            </button>
          </div>

          {/* Expandable Standard Inclusions & Exclusions Checklist */}
          <div
            hidden={!showInclusionsExclusions}
            className="border-t border-[#E5E2DC] bg-[#FFFFFF] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E5E2DC]"
          >
            <div className="p-5 sm:p-6 bg-[#ECFDF5]/45">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E5E2DC]">
                <h3 className="font-mono text-[11.5px] font-semibold tracking-[0.06em] text-[#14532D]">
                  TYPICALLY COVERED IN HOSPITAL ESTIMATE
                </h3>
                <span className="font-mono text-[11px] text-[#4B5563]">06 ITEMS</span>
              </div>
              <ul className="mt-4 space-y-3">
                {siteConfig.quoteChecklist.included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-[#111827] leading-relaxed">
                    <Check size={16} strokeWidth={2} className="text-[#14532D] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E5E2DC]">
                <h3 className="font-mono text-[11.5px] font-semibold tracking-[0.06em] text-[#9A3412]">
                  EXCLUDED / BILLED AT ACTUALS ONLY IF NEEDED
                </h3>
                <span className="font-mono text-[11px] text-[#4B5563]">06 ITEMS</span>
              </div>
              <ul className="mt-4 space-y-3">
                {siteConfig.quoteChecklist.excluded.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-[#4B5563] leading-relaxed">
                    <Minus size={16} strokeWidth={2} className="text-[#9A3412] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Benchmark Data & Anonymization Footnote */}
          <div className="border-t border-[#E5E2DC] px-5 sm:px-6 py-3.5 bg-[#FFFFFF] space-y-1.5">
            <p className="font-mono text-[11px] text-[#111827]">
              {siteConfig.benchmarkDisclosure.summaryLine}
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="font-mono text-[11px] text-[#4B5563]">
                Hospital areas and surgeon details above are anonymized. Named hospital letterhead PDFs are shared directly after scan review.
              </p>
              <span className="font-mono text-[10.5px] tracking-[0.06em] text-[#14532D] whitespace-nowrap shrink-0">
                HOSPITAL-ISSUED ORIGINALS
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
