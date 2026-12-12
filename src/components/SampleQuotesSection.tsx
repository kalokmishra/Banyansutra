import { useState } from 'react';
import { Check, Minus, FileText } from 'lucide-react';
import { siteConfig, ProcedureId } from '../config/siteConfig';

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
  const [showInclusionsExclusions, setShowInclusionsExclusions] = useState(false);

  const activeProfile =
    siteConfig.procedures.find((p) => p.id === selectedProcedure) ?? siteConfig.procedures[0];
  const quoteRows = siteConfig.sampleQuotesByProcedure[activeProfile.id];

  return (
    <section id="hospital-quotes" className="border-b border-[#E5E2DC] bg-[#FAF9F6]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
        {/* Asymmetric Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] tracking-[0.08em] text-[#9A3412] font-medium">
              PROOF OVER PROMISES · SAMPLE 24–48 HOUR DELIVERABLE
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.12] tracking-[-0.02em] font-normal text-[#111827] mt-3">
              What actually arrives in your inbox within 24–48 hours.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.68] text-[#4B5563]">
              Instead of a vague estimate from a middleman, you receive 3 original, unedited hospital billing desk PDFs from Bengaluru hospital clusters—plus a side-by-side comparison of implants, surgeon fellowships, and excluded contingencies.
            </p>
          </div>
        </div>

        {/* Document Container */}
        <div className="mt-10 bg-[#FFFFFF] border border-[#E5E2DC] rounded-[6px] overflow-hidden">
          {/* Top Document Bar + Procedure Switcher */}
          <div className="bg-[#FAF9F6] border-b border-[#E5E2DC] px-5 sm:px-6 py-3.5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <FileText size={16} strokeWidth={1.75} className="text-[#14532D] shrink-0" />
              <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#111827]">
                ANONYMIZED REAL-CASE BENCHMARKS · {activeProfile.fullName.toUpperCase()}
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

          {/* Desktop 6-Column Comparison Table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E5E2DC] bg-[#FAF9F6]/50">
                  <th className="py-3.5 pl-6 pr-4 font-mono text-[11px] font-medium tracking-[0.05em] text-[#4B5563] w-[20%]">
                    Hospital Cluster &amp; Accreditation
                  </th>
                  <th className="py-3.5 px-4 font-mono text-[11px] font-medium tracking-[0.05em] text-[#4B5563] w-[20%]">
                    Lead Surgeon Pedigree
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
                        {row.estimateInrApprox} direct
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

          {/* Mobile & Tablet Structured Dossier Rows */}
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
                      LEAD SURGEON PEDIGREE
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
              Request named hospital estimates for your scans →
            </button>
          </div>

          {/* Expandable Standard Inclusions & Exclusions Fiduciary Checklist */}
          {showInclusionsExclusions && (
            <div className="border-t border-[#E5E2DC] bg-[#FFFFFF] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E5E2DC]">
              <div className="p-5 sm:p-6 bg-[#ECFDF5]/45">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E5E2DC]">
                  <h3 className="font-mono text-[11.5px] font-semibold tracking-[0.06em] text-[#14532D]">
                    COVERED IN STANDARD HOSPITAL ESTIMATE
                  </h3>
                  <span className="font-mono text-[11px] text-[#4B5563]">
                    06 ITEMS
                  </span>
                </div>
                <ul className="mt-4 space-y-3">
                  {siteConfig.quoteChecklist.included.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-[#111827] leading-relaxed">
                      <Check
                        size={16}
                        strokeWidth={2}
                        className="text-[#14532D] shrink-0 mt-0.5"
                      />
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
                  <span className="font-mono text-[11px] text-[#4B5563]">
                    06 ITEMS
                  </span>
                </div>
                <ul className="mt-4 space-y-3">
                  {siteConfig.quoteChecklist.excluded.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-[#4B5563] leading-relaxed">
                      <Minus
                        size={16}
                        strokeWidth={2}
                        className="text-[#9A3412] shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Document Stamp Footnote */}
          <div className="border-t border-[#E5E2DC] px-5 sm:px-6 py-3 bg-[#FFFFFF] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p className="font-mono text-[11px] text-[#4B5563]">
              NOTE: Hospital names are anonymized on public pages to respect hospital trademark policies. Named letterhead PDFs are shared directly upon scan submission.
            </p>
            <span className="font-mono text-[10.5px] tracking-[0.06em] text-[#14532D] whitespace-nowrap shrink-0">
              UNEDITED HOSPITAL LETTERHEADS
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
