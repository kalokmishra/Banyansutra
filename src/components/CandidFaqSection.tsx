import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function CandidFaqSection() {
  const [openId, setOpenId] = useState<string | null>(siteConfig.faqs[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="scroll-mt-20 border-b border-[#E5E2DC] bg-[#FAF9F6]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column */}
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.08em] text-[#9A3412] font-medium">
              CANDID OBJECTIONS · PLAIN ANSWERS
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3vw,2.5rem)] leading-[1.12] tracking-[-0.02em] font-normal text-[#111827] mt-3">
              The four questions families and physicians ask first.
            </h2>
            <p className="text-[14.5px] leading-[1.68] text-[#4B5563] mt-4">
              Plain-spoken answers on surgical contingencies, coordinating care from abroad for parents, verifying hospital accreditations, and our ₹0 patient fee policy.
            </p>
          </div>

          {/* Right Column: Hairline-Separated Editorial Accordion (all 4 answers always present in DOM for prerendering) */}
          <div className="lg:col-span-8 border-t border-[#E5E2DC] divide-y divide-[#E5E2DC]">
            {siteConfig.faqs.map((faq, index) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    onClick={() => toggleItem(faq.id)}
                    className="w-full py-5 text-left flex items-start justify-between gap-6 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded-[4px]"
                  >
                    <div className="flex items-baseline gap-3.5">
                      <span className="font-mono text-[12px] text-[#9A3412] tabular-nums shrink-0">
                        0{index + 1}
                      </span>
                      <span className="font-serif text-[19px] sm:text-[21px] leading-snug text-[#111827] group-hover:text-[#14532D] transition-colors">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      size={18}
                      strokeWidth={1.75}
                      className={`text-[#4B5563] shrink-0 mt-1.5 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#14532D]' : ''
                      }`}
                    />
                  </button>

                  <div
                    id={`faq-panel-${faq.id}`}
                    hidden={!isOpen}
                    className="pb-6 pl-8 sm:pl-9 pr-4 sm:pr-8"
                  >
                    <p className="text-[15px] leading-[1.72] text-[#4B5563] max-w-[64ch]">
                      {faq.answer}
                    </p>
                    {faq.verificationNote && (
                      <p className="mt-3.5 font-mono text-[11.5px] text-[#14532D]">
                        {faq.verificationNote}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
