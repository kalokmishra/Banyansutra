import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { JourneyStepIcon } from './BanyanSutraIcons';

export function RecoveryTimelineSection() {
  const [activeStep, setActiveStep] = useState<string>(siteConfig.journeySteps[0].step);

  return (
    <section id="recovery-timeline" className="border-b border-[#E5E2DC] bg-[#FAF9F6]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
        {/* Asymmetric Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] tracking-[0.08em] text-[#9A3412] font-medium">
              HOW IT WORKS · 6-STEP PATIENT JOURNEY
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.12] tracking-[-0.02em] font-normal text-[#111827] mt-3">
              One steady thread from your first scan to Fit-to-Fly clearance.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.68] text-[#4B5563]">
              Every unedited hospital estimate, surgeon video call, visa letter, airport transfer, and recovery check follows a transparent sequence—whether you are flying from abroad or arranging care for parents in India.
            </p>
          </div>
        </div>

        {/* 6-Step Custom Icon Swiss Hairline Grid (3x2 on desktop, 2x3 on tablet, stacked on mobile) */}
        <div className="mt-10 bg-[#FFFFFF] border border-[#E5E2DC] rounded-[6px] overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {siteConfig.journeySteps.map((phase, idx) => {
              const isSelected = activeStep === phase.step;
              const borderClasses = [
                idx < 5 ? 'border-b border-[#E5E2DC]' : '',
                idx % 2 === 0 ? 'md:border-r md:border-[#E5E2DC]' : '',
                idx >= 4 ? 'md:border-b-0' : '',
                idx % 3 !== 2 ? 'lg:border-r lg:border-[#E5E2DC]' : 'lg:border-r-0',
                idx < 3 ? 'lg:border-b lg:border-[#E5E2DC]' : 'lg:border-b-0',
              ].join(' ');

              return (
                <button
                  key={phase.step}
                  type="button"
                  onClick={() => setActiveStep(phase.step)}
                  aria-pressed={isSelected}
                  className={`text-left p-6 sm:p-7 flex flex-col justify-between transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#14532D] ${borderClasses} ${
                    isSelected ? 'bg-[#ECFDF5]/60' : 'bg-[#FFFFFF] hover:bg-[#FAF9F6]'
                  }`}
                >
                  <div>
                    {/* Top Row: Step Number + Custom 2px Stroke SVG Icon */}
                    <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E5E2DC]">
                      <div>
                        <span
                          className={`font-mono text-[12px] font-semibold tabular-nums block ${
                            isSelected ? 'text-[#14532D]' : 'text-[#9A3412]'
                          }`}
                        >
                          {phase.step} · {phase.window}
                        </span>
                        <span className="font-mono text-[10.5px] tracking-[0.05em] text-[#4B5563] mt-0.5 block">
                          {phase.mode}
                        </span>
                      </div>
                      <JourneyStepIcon iconKey={phase.iconKey} className="w-9 h-9 shrink-0" />
                    </div>

                    <h3 className="font-serif text-[21px] leading-snug font-medium text-[#111827] mt-4">
                      {phase.title}
                    </h3>

                    <p className="text-[13.5px] leading-[1.68] text-[#4B5563] mt-2.5">
                      {phase.summary}
                    </p>
                  </div>

                  {/* Operational Deliverables */}
                  <ul className="mt-6 pt-4 border-t border-[#E5E2DC] space-y-2">
                    {phase.deliverables.map((item) => (
                      <li
                        key={item}
                        className="font-mono text-[11px] leading-snug text-[#111827] flex items-start gap-2"
                      >
                        <span className="text-[#9A3412] shrink-0" aria-hidden="true">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>

          {/* Ground-Truth Bengaluru Logistics Strip */}
          <div className="border-t border-[#E5E2DC] bg-[#FAF9F6] px-5 sm:px-6 py-3.5 grid grid-cols-1 md:grid-cols-3 gap-3 text-[11.5px] font-mono text-[#4B5563]">
            <div>
              <span className="text-[#111827] font-medium">e-Medical Visa:</span> Typically issued in 48–72 hrs with hospital VIL
            </div>
            <div>
              <span className="text-[#111827] font-medium">BLR Airport Drives:</span> Hebbal 35m · Whitefield 55m · Bannerghatta Rd 70m
            </div>
            <div>
              <span className="text-[#111827] font-medium">FRRO Registration:</span> Mandatory for medical visas; handled by our desk
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
