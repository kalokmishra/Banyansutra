import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { JourneyStepIcon } from './BanyanSutraIcons';

export function RecoveryTimelineSection() {
  const [activeStep, setActiveStep] = useState<string>(siteConfig.journeySteps[0].step);

  return (
    <section id="recovery-timeline" className="scroll-mt-20 border-b border-[#E5E2DC] bg-[#FFFFFF]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8 py-14 sm:py-20">
        {/* Asymmetric Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] tracking-[0.08em] text-[#9A3412] font-medium">
              HOW IT WORKS · 6 CLEAR STEPS FOR YOUR FAMILY
            </p>
            <h2 className="font-serif text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.12] tracking-[-0.02em] font-normal text-[#111827] mt-2.5">
              One calm step at a time—from sending scans to returning home.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.68] text-[#4B5563]">
              Each step below shows when it happens, what your family receives, and the small step you need to take. You decide whether to proceed after speaking with the surgeon.
            </p>
          </div>
        </div>

        {/* 6-Step Custom Icon Swiss Hairline Grid */}
        <div className="mt-9 bg-[#FAF9F6] border border-[#E5E2DC] rounded-[6px] overflow-hidden">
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
                  className={`text-left p-5 sm:p-6 flex flex-col justify-between transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#14532D] ${borderClasses} ${
                    isSelected ? 'bg-[#ECFDF5]/65' : 'bg-[#FFFFFF] hover:bg-[#FAF9F6]'
                  }`}
                >
                  <div>
                    {/* Top Row: Step Number, When It Happens, and Custom 2px SVG Icon */}
                    <div className="flex items-start justify-between gap-4 pb-3.5 border-b border-[#E5E2DC]">
                      <div>
                        <span
                          className={`font-mono text-[11.5px] font-semibold tabular-nums block ${
                            isSelected ? 'text-[#14532D]' : 'text-[#9A3412]'
                          }`}
                        >
                          STEP {phase.step} · {phase.when}
                        </span>
                        <span className="font-mono text-[10.5px] tracking-[0.04em] text-[#4B5563] mt-0.5 block">
                          {phase.mode}
                        </span>
                      </div>
                      <JourneyStepIcon iconKey={phase.iconKey} className="w-9 h-9 shrink-0" />
                    </div>

                    <h3 className="font-serif text-[20px] leading-snug font-medium text-[#111827] mt-4">
                      {phase.title}
                    </h3>

                    {/* What your family receives */}
                    <div className="mt-3.5">
                      <p className="font-mono text-[10px] font-semibold tracking-[0.06em] text-[#14532D]">
                        WHAT YOUR FAMILY RECEIVES
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {phase.whatYouReceive.map((item) => (
                          <li
                            key={item}
                            className="text-[13px] leading-[1.55] text-[#4B5563] flex items-start gap-2"
                          >
                            <span className="text-[#14532D] font-mono shrink-0" aria-hidden="true">
                              —
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* What you need to do */}
                  <div className="mt-5 pt-3.5 border-t border-[#E5E2DC]">
                    <p className="font-mono text-[10px] font-semibold tracking-[0.06em] text-[#9A3412]">
                      WHAT YOU NEED TO DO
                    </p>
                    <p className="text-[13px] font-medium text-[#111827] mt-1 leading-snug">
                      {phase.whatYouDo}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Qualified Visa, FRRO & Airport Transfer Notes */}
          <div className="border-t border-[#E5E2DC] bg-[#FAF9F6] px-5 sm:px-6 py-4 grid grid-cols-1 md:grid-cols-12 gap-3 text-[11.5px] font-mono text-[#4B5563]">
            <div className="md:col-span-7 leading-relaxed">
              {siteConfig.logisticsNotes.visaAndFrro}
            </div>
            <div className="md:col-span-5 md:border-l md:border-[#E5E2DC] md:pl-4 leading-relaxed">
              {siteConfig.logisticsNotes.airportTransfers}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
