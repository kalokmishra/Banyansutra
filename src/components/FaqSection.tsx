import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { isValidIsoDate } from '../lib/contentSchema';
import { publishedContent } from '../config/siteConfig';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);
  const { faq } = publishedContent;
  const showReviewedDate = isValidIsoDate(faq.lastReviewed);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 border-b border-[var(--sand)]"
    >
      <div className="max-w-[1120px] mx-auto px-5 md:px-8 py-14 md:py-[72px]">
        <div className="max-w-[820px]">
          <h2
            id="faq-heading"
            className="font-serif font-medium text-[30px] md:text-[40px] leading-[1.18] tracking-[-0.015em] text-[var(--green)]"
          >
            Common questions
          </h2>

          {showReviewedDate && (
            <p className="mt-2 text-[14px] text-[var(--muted)]">
              Last reviewed: {faq.lastReviewed}
            </p>
          )}

          <div className="mt-7 divide-y divide-[var(--sand)] rounded-[20px] border border-[var(--sand)] bg-white overflow-hidden">
            {faq.items.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="w-full min-h-[56px] px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[var(--sand)]/20 transition-colors"
                    >
                      <span className="font-sans text-[17px] md:text-[18px] font-medium text-[var(--ink)]">
                        {item.question}
                      </span>
                      <ChevronDown
                        size={19}
                        strokeWidth={2}
                        aria-hidden="true"
                        className={`shrink-0 text-[var(--green)] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </h3>

                  <div id={panelId} hidden={!isOpen} className="px-6 pb-6 pt-1">
                    <p className="text-[16px] leading-[1.65] text-[var(--muted)]">
                      {item.answer}
                    </p>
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
