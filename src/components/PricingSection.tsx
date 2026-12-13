import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Info, X } from 'lucide-react';
import { publishedContent } from '../config/siteConfig';

interface PricingSectionProps {
  onSelectPlanning: () => void;
  onAddPresence: () => void;
}

export function PricingSection({
  onSelectPlanning,
  onAddPresence,
}: PricingSectionProps) {
  const pricing = publishedContent.pricing;
  const [expandedCard, setExpandedCard] = useState<'card1' | 'card2' | null>(null);
  const [expandedFeeInfo, setExpandedFeeInfo] = useState<'earn' | 'pay' | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState<'card1' | 'card2' | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Close tooltips on outside click or Escape
  useEffect(() => {
    if (!activeTooltip) return;
    const handlePointer = (e: MouseEvent) => {
      if (sectionRef.current && !sectionRef.current.contains(e.target as Node)) {
        setActiveTooltip(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveTooltip(null);
    };
    document.addEventListener('mousedown', handlePointer);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handlePointer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeTooltip]);

  // Lock body scroll and listen for Escape while modal is open
  useEffect(() => {
    if (!modalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [modalOpen]);

  const toggleCard = (card: 'card1' | 'card2') => {
    setActiveTooltip(null);
    setExpandedCard((prev) => (prev === card ? null : card));
  };

  const handleConfirmPresence = () => {
    setModalOpen(false);
    onAddPresence();
  };

  const toggleFeeInfo = (item: 'earn' | 'pay') => {
    setExpandedFeeInfo((prev) => (prev === item ? null : item));
  };

  const card1Open = expandedCard === 'card1';
  const card2Open = expandedCard === 'card2';
  const earnOpen = expandedFeeInfo === 'earn';
  const payOpen = expandedFeeInfo === 'pay';

  return (
    <section
      ref={sectionRef}
      id="pricing"
      aria-labelledby="pricing-heading"
      className="scroll-mt-20 border-b border-[var(--sand)]"
    >
      <div className="max-w-[1120px] mx-auto px-5 md:px-8 py-14 md:py-[72px] print:pb-[100px]">
        <div className="max-w-[680px] mx-auto text-center">
          <h2
            id="pricing-heading"
            className="font-serif font-medium text-[30px] md:text-[40px] leading-[1.18] tracking-[-0.015em] text-[var(--green)]"
          >
            {pricing.pricing_section_title}
          </h2>
        </div>

        <div className="mt-8 md:mt-10 max-w-[820px] mx-auto space-y-4">
          {/* CARD 1 — Banyan Planning (White, Collapsible) */}
          <div className="rounded-[20px] border border-[var(--sand)] bg-white overflow-hidden print:overflow-visible transition-colors">
            <button
              type="button"
              aria-expanded={card1Open}
              aria-controls="pricing-card1-panel"
              onClick={() => toggleCard('card1')}
              className="w-full min-h-[68px] px-5 sm:px-7 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[var(--bg)]/60 transition-colors"
            >
              <span className="min-w-0 flex-1 break-words text-[16px] sm:text-[18px] leading-[1.45] text-[var(--ink)]">
                <span className="font-serif font-medium text-[20px] sm:text-[22px] text-[var(--green)]">
                  {pricing.pricing_card1_title}
                </span>
                {pricing.pricing_card1_note.trim() && (
                  <span className="text-[var(--muted)]">
                    {' '}
                    — {pricing.pricing_card1_note}
                  </span>
                )}
              </span>

              <ChevronDown
                size={20}
                strokeWidth={2}
                aria-hidden="true"
                className={`text-[var(--green)] shrink-0 transition-transform duration-300 ease-out ${
                  card1Open ? 'rotate-180' : ''
                }`}
              />
            </button>

            <div
              id="pricing-card1-panel"
              aria-hidden={!card1Open}
              className={`grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out ${
                card1Open
                  ? 'grid-rows-[1fr] opacity-100 visible'
                  : 'grid-rows-[0fr] opacity-0 invisible pointer-events-none'
              }`}
            >
              <div className="overflow-hidden min-h-0">
                <div
                  className={`px-5 sm:px-7 pb-6 sm:pb-8 pt-2 border-t border-[var(--sand)] space-y-5 transition-transform duration-300 ease-out ${
                    card1Open ? 'translate-y-0' : '-translate-y-1.5'
                  }`}
                >
                  <div className="space-y-3 pt-2">
                    <div className="relative inline-flex items-center gap-2">
                      <p className="text-[17px] font-semibold text-[var(--green)]">
                        {pricing.pricing_card1_price_label}
                      </p>
                      <button
                        type="button"
                        tabIndex={card1Open ? 0 : -1}
                        aria-label="How Banyan Planning stays free"
                        aria-expanded={activeTooltip === 'card1'}
                        onClick={() =>
                          setActiveTooltip((prev) => (prev === 'card1' ? null : 'card1'))
                        }
                        onMouseEnter={() => setActiveTooltip('card1')}
                        onMouseLeave={() =>
                          setActiveTooltip((prev) => (prev === 'card1' ? null : prev))
                        }
                        className="inline-flex items-center justify-center w-7 h-7 rounded-full text-[var(--muted)] hover:text-[var(--green)] hover:bg-[var(--sand)]/40 cursor-pointer transition-colors"
                      >
                        <Info size={16} strokeWidth={1.9} aria-hidden="true" />
                      </button>

                      {activeTooltip === 'card1' && (
                        <div
                          role="tooltip"
                          className="absolute left-0 top-full mt-2 z-30 w-[260px] sm:w-[300px] rounded-[12px] border border-[var(--sand)] bg-white p-3.5 text-[13.5px] leading-[1.5] text-[var(--ink)] shadow-[0_8px_24px_rgba(17,24,39,0.1)]"
                        >
                          {pricing.pricing_card1_tooltip}
                        </div>
                      )}
                    </div>

                    <p className="text-[16px] leading-[1.55] text-[var(--muted)]">
                      {pricing.pricing_card1_desc}
                    </p>

                    <ul className="pt-1 space-y-3 text-[15.5px] leading-[1.5] text-[var(--ink)]">
                      {pricing.pricing_card1_items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <Check
                            size={18}
                            strokeWidth={2}
                            aria-hidden="true"
                            className="mt-0.5 text-[var(--green)] shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-[var(--sand)] space-y-4">
                    <p className="text-[14px] leading-[1.55] text-[var(--muted)]">
                      {pricing.pricing_card1_footer}
                    </p>

                    <button
                      type="button"
                      tabIndex={card1Open ? 0 : -1}
                      onClick={onSelectPlanning}
                      className="w-full sm:w-auto inline-flex items-center justify-center min-h-[50px] px-7 py-3 rounded-full bg-[var(--green)] hover:bg-[var(--green-hover)] text-white text-[15.5px] font-medium cursor-pointer transition-colors"
                    >
                      Send My Scans — Free
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 2 — Banyan Presence (Light Green, Highlighted, Collapsible) */}
          <div className="rounded-[20px] border-2 border-[var(--green)]/30 bg-[#EEF5F0] overflow-hidden print:overflow-visible transition-colors">
            <button
              type="button"
              aria-expanded={card2Open}
              aria-controls="pricing-card2-panel"
              onClick={() => toggleCard('card2')}
              className="w-full min-h-[68px] px-5 sm:px-7 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#E5F0E8] transition-colors"
            >
              <span className="min-w-0 flex-1 break-words text-[16px] sm:text-[18px] leading-[1.45] text-[var(--ink)]">
                <span className="font-serif font-medium text-[20px] sm:text-[22px] text-[var(--green)]">
                  {pricing.pricing_card2_title}
                </span>
                {pricing.pricing_card2_note.trim() && (
                  <span className="text-[#37463F]">
                    {' '}
                    — {pricing.pricing_card2_note}
                  </span>
                )}
              </span>

              <ChevronDown
                size={20}
                strokeWidth={2}
                aria-hidden="true"
                className={`text-[var(--green)] shrink-0 transition-transform duration-300 ease-out ${
                  card2Open ? 'rotate-180' : ''
                }`}
              />
            </button>

            <div
              id="pricing-card2-panel"
              aria-hidden={!card2Open}
              className={`grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out ${
                card2Open
                  ? 'grid-rows-[1fr] opacity-100 visible'
                  : 'grid-rows-[0fr] opacity-0 invisible pointer-events-none'
              }`}
            >
              <div className="overflow-hidden min-h-0">
                <div
                  className={`px-5 sm:px-7 pb-6 sm:pb-8 pt-3 border-t border-[var(--green)]/15 space-y-5 transition-transform duration-300 ease-out ${
                    card2Open ? 'translate-y-0' : '-translate-y-1.5'
                  }`}
                >
                  <div className="space-y-3 pt-1">
                    <div className="flex flex-wrap items-center gap-3">
                      {pricing.pricing_card2_badge.trim() && (
                        <span className="inline-block px-3 py-1 rounded-full bg-[var(--green)] text-white text-[12.5px] font-medium tracking-[0.01em]">
                          {pricing.pricing_card2_badge}
                        </span>
                      )}

                      <div className="relative inline-flex items-center gap-2">
                        <p className="text-[17px] font-semibold text-[var(--green)]">
                          {pricing.pricing_card2_price_label}
                        </p>
                        <button
                          type="button"
                          tabIndex={card2Open ? 0 : -1}
                          aria-label="Quick summary of Banyan Presence"
                          aria-expanded={activeTooltip === 'card2'}
                          onClick={() =>
                            setActiveTooltip((prev) => (prev === 'card2' ? null : 'card2'))
                          }
                          onMouseEnter={() => setActiveTooltip('card2')}
                          onMouseLeave={() =>
                            setActiveTooltip((prev) => (prev === 'card2' ? null : prev))
                          }
                          className="inline-flex items-center justify-center w-7 h-7 rounded-full text-[var(--green)]/80 hover:text-[var(--green)] hover:bg-white/70 cursor-pointer transition-colors"
                        >
                          <Info size={16} strokeWidth={1.9} aria-hidden="true" />
                        </button>

                        {activeTooltip === 'card2' && (
                          <div
                            role="tooltip"
                            className="absolute left-0 top-full mt-2 z-30 w-[260px] sm:w-[300px] rounded-[12px] border border-[var(--sand)] bg-white p-3.5 text-[13.5px] leading-[1.5] text-[var(--ink)] shadow-[0_8px_24px_rgba(17,24,39,0.1)]"
                          >
                            {pricing.pricing_card2_tooltip}
                          </div>
                        )}
                      </div>
                    </div>

                    <p className="text-[16px] leading-[1.55] text-[#37463F]">
                      {pricing.pricing_card2_desc}
                    </p>

                    <ul className="pt-1 space-y-3 text-[15.5px] leading-[1.5] text-[var(--ink)]">
                      {pricing.pricing_card2_items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <Check
                            size={18}
                            strokeWidth={2}
                            aria-hidden="true"
                            className="mt-0.5 text-[var(--green)] shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-[var(--green)]/15 space-y-4">
                    <p className="text-[14px] leading-[1.55] text-[#37463F]">
                      {pricing.pricing_card2_footer}
                    </p>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
                      <div className="relative group inline-block w-full sm:w-auto">
                        <button
                          type="button"
                          tabIndex={card2Open ? 0 : -1}
                          onClick={() => {
                            setActiveTooltip(null);
                            onAddPresence();
                          }}
                          className="w-full sm:w-auto inline-flex items-center justify-center text-center whitespace-normal leading-snug min-h-[50px] px-7 py-3 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-[15.5px] font-medium cursor-pointer transition-colors"
                        >
                          See Details &amp; Add Presence
                        </button>

                        {/* Desktop hover tooltip */}
                        <div
                          role="tooltip"
                          className="pointer-events-none hidden md:block opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-150 absolute left-0 bottom-full mb-2.5 z-30 w-[300px] rounded-[12px] border border-[var(--sand)] bg-white p-3 text-[13px] leading-[1.45] text-[var(--ink)] shadow-[0_8px_24px_rgba(17,24,39,0.12)]"
                        >
                          {pricing.pricing_card2_tooltip}
                        </div>
                      </div>

                      <button
                        type="button"
                        tabIndex={card2Open ? 0 : -1}
                        onClick={() => {
                          setActiveTooltip(null);
                          setModalOpen(true);
                        }}
                        className="inline-flex items-center justify-center sm:justify-start min-h-[44px] text-[14.5px] font-medium text-[var(--green)] underline underline-offset-4 decoration-[var(--green)]/50 hover:decoration-[var(--green)] cursor-pointer transition-colors"
                      >
                        View full fee details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Grouped fine-sized collapsible fee & payment notes */}
          <div className="pt-2">
            <div className="rounded-[14px] border border-[var(--sand)]/85 bg-[var(--bg)]/60 divide-y divide-[var(--sand)]/70 overflow-hidden print:overflow-visible">
              {/* How we earn (Option A) */}
              <div>
                <button
                  type="button"
                  aria-expanded={earnOpen}
                  aria-controls="pricing-how-we-earn-panel"
                  onClick={() => toggleFeeInfo('earn')}
                  className="w-full min-h-[46px] px-4 sm:px-5 py-3 text-left flex items-center justify-between gap-3 cursor-pointer hover:bg-white/60 transition-colors"
                >
                  <span
                    className={`text-[14px] sm:text-[14.5px] font-medium transition-colors ${
                      earnOpen ? 'text-[var(--green)]' : 'text-[var(--muted)]'
                    }`}
                  >
                    How we earn
                  </span>
                  <ChevronDown
                    size={16}
                    strokeWidth={2}
                    aria-hidden="true"
                    className={`text-[var(--muted)] shrink-0 transition-transform duration-300 ease-out ${
                      earnOpen ? 'rotate-180 text-[var(--green)]' : ''
                    }`}
                  />
                </button>
                <div
                  id="pricing-how-we-earn-panel"
                  aria-hidden={!earnOpen}
                  className={`grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out print:grid-rows-[1fr] print:opacity-100 print:visible ${
                    earnOpen
                      ? 'grid-rows-[1fr] opacity-100 visible'
                      : 'grid-rows-[0fr] opacity-0 invisible pointer-events-none'
                  }`}
                >
                  <div className="overflow-hidden min-h-0">
                    <p className="px-4 sm:px-5 pb-3.5 text-[13.5px] sm:text-[14px] leading-[1.55] text-[var(--muted)]">
                      Planning is free. If you choose Banyan Presence, you pay BanyanSutra ₹35,000.
                      You pay hospital directly. We do not take commission from hospitals.
                    </p>
                  </div>
                </div>
              </div>

              {/* How you pay hospital (directly under How we earn) */}
              <div>
                <button
                  type="button"
                  aria-expanded={payOpen}
                  aria-controls="pricing-how-you-pay-panel"
                  onClick={() => toggleFeeInfo('pay')}
                  className="w-full min-h-[46px] px-4 sm:px-5 py-3 text-left flex items-center justify-between gap-3 cursor-pointer hover:bg-white/60 transition-colors"
                >
                  <span
                    className={`text-[14px] sm:text-[14.5px] font-medium transition-colors ${
                      payOpen ? 'text-[var(--green)]' : 'text-[var(--muted)]'
                    }`}
                  >
                    How you pay hospital
                  </span>
                  <ChevronDown
                    size={16}
                    strokeWidth={2}
                    aria-hidden="true"
                    className={`text-[var(--muted)] shrink-0 transition-transform duration-300 ease-out ${
                      payOpen ? 'rotate-180 text-[var(--green)]' : ''
                    }`}
                  />
                </button>
                <div
                  id="pricing-how-you-pay-panel"
                  aria-hidden={!payOpen}
                  className={`grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out print:grid-rows-[1fr] print:opacity-100 print:visible ${
                    payOpen
                      ? 'grid-rows-[1fr] opacity-100 visible'
                      : 'grid-rows-[0fr] opacity-0 invisible pointer-events-none'
                  }`}
                >
                  <div className="overflow-hidden min-h-0">
                    <p className="px-4 sm:px-5 pb-3.5 text-[13.5px] sm:text-[14px] leading-[1.55] text-[var(--muted)]">
                      You pay hospital directly by card / bank transfer. Hospital gives you receipt
                      + bill. We never touch your money. Ask hospital for their bank details in your
                      written estimate.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Banyan Presence Modal (Desktop) / Bottom Sheet (Mobile) */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="presence-modal-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-[var(--ink)]/50 backdrop-blur-[2px]"
          onClick={() => setModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-[560px] max-h-[88vh] flex flex-col rounded-t-[24px] sm:rounded-[20px] bg-white border border-[var(--sand)] shadow-[0_20px_50px_rgba(17,24,39,0.2)] overflow-hidden"
          >
            {/* Mobile drag-handle indicator */}
            <div className="sm:hidden pt-2.5 pb-1 flex justify-center shrink-0" aria-hidden="true">
              <span className="w-10 h-1 rounded-full bg-[var(--sand)]" />
            </div>

            {/* Modal header */}
            <div className="px-5 sm:px-7 py-4 border-b border-[var(--sand)] flex items-center justify-between gap-3 shrink-0">
              <h3
                id="presence-modal-title"
                className="font-serif font-medium text-[22px] sm:text-[25px] leading-[1.2] text-[var(--green)]"
              >
                {pricing.presence_modal_title}
              </h3>

              <button
                type="button"
                aria-label="Close details"
                onClick={() => setModalOpen(false)}
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] -mr-2 rounded-full text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--sand)]/40 cursor-pointer transition-colors"
              >
                <X size={20} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable details body */}
            <div className="px-5 sm:px-7 py-5 overflow-y-auto space-y-6 text-[15px] leading-[1.6] text-[var(--ink)]">
              {/* Section A — Pricing */}
              <div className="space-y-3">
                <h4 className="font-serif font-medium text-[19px] text-[var(--green)]">
                  Pricing
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-[14px] border border-[var(--sand)] bg-[var(--bg)] p-4 space-y-1">
                    <p className="text-[14px] font-medium text-[var(--ink)]">
                      {pricing.presence_small_title}
                    </p>
                    <p className="font-mono text-[15px] font-medium text-[var(--green)]">
                      {pricing.presence_small_price}
                    </p>
                  </div>
                  <div className="rounded-[14px] border border-[var(--sand)] bg-[var(--bg)] p-4 space-y-1">
                    <p className="text-[14px] font-medium text-[var(--ink)]">
                      {pricing.presence_large_title}
                    </p>
                    <p className="font-mono text-[15px] font-medium text-[var(--green)]">
                      {pricing.presence_large_price}
                    </p>
                  </div>
                </div>
                <p className="text-[14px] text-[var(--muted)]">{pricing.presence_extra_day}</p>
                <p className="text-[14px] text-[var(--muted)]">{pricing.presence_payment_note}</p>
              </div>

              {/* Section B — What Is NOT Included */}
              <div className="pt-4 border-t border-[var(--sand)] space-y-2.5">
                <h4 className="font-serif font-medium text-[19px] text-[var(--green)]">
                  What Is NOT Included
                </h4>
                <ul className="space-y-2 text-[14.5px] text-[var(--muted)]">
                  {pricing.presence_not_included.map((line, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-[8px] w-1.5 h-1.5 rounded-full bg-[var(--muted)] shrink-0"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Section C — When Does Banyan End? */}
              <div className="pt-4 border-t border-[var(--sand)] space-y-2.5">
                <h4 className="font-serif font-medium text-[19px] text-[var(--green)]">
                  When Does Banyan End?
                </h4>
                <ul className="space-y-2 text-[14.5px] text-[var(--muted)]">
                  {pricing.presence_ending.map((line, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-[8px] w-1.5 h-1.5 rounded-full bg-[var(--green)] shrink-0"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sticky footer CTA */}
            <div className="px-5 sm:px-7 py-4 border-t border-[var(--sand)] bg-[var(--bg)]/70 shrink-0">
              <button
                type="button"
                onClick={handleConfirmPresence}
                className="w-full inline-flex items-center justify-center min-h-[50px] px-6 py-3 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-[15.5px] font-medium cursor-pointer transition-colors"
              >
                Add Banyan Presence
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
