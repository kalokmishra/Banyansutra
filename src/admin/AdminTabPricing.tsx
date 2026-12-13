import type { SiteContent } from '../lib/contentSchema';

interface TabProps {
  draft: SiteContent;
  onChange: (next: SiteContent) => void;
}

const inputCls =
  'w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[var(--sand)] bg-[var(--bg)] text-[15px] text-[var(--ink)]';
const labelCls = 'block text-[14px] font-medium text-[var(--ink)] mb-1';

type ListFieldKey =
  | 'pricing_card1_items'
  | 'pricing_card2_items'
  | 'presence_not_included'
  | 'presence_ending';

export function PricingTab({ draft, onChange }: TabProps) {
  const { pricing, startForm } = draft;

  const updatePricing = (patch: Partial<SiteContent['pricing']>) =>
    onChange({ ...draft, pricing: { ...pricing, ...patch } });

  const updateListItem = (key: ListFieldKey, index: number, value: string) => {
    const next = pricing[key].map((item, i) => (i === index ? value : item));
    updatePricing({ [key]: next });
  };

  const addListItem = (key: ListFieldKey, max: number) => {
    if (pricing[key].length >= max) return;
    updatePricing({ [key]: [...pricing[key], ''] });
  };

  const removeListItem = (key: ListFieldKey, index: number) => {
    if (pricing[key].length <= 1) return;
    updatePricing({ [key]: pricing[key].filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-8">
      <p className="text-[14.5px] text-[var(--muted)]">
        Controls the 2-card Planning vs. Presence section above &quot;Send my scans&quot;, hover/tap tooltips, and the Banyan Presence details modal. Keep language warm (&quot;I&apos;ll be there with you&quot;, &quot;A familiar face with you in Bengaluru&quot;). Detailed pricing stays hidden inside the modal until clicked.
      </p>

      <div>
        <label htmlFor="pricing-section-title" className={labelCls}>
          Section heading (pricing_section_title)
        </label>
        <input
          id="pricing-section-title"
          type="text"
          maxLength={160}
          value={pricing.pricing_section_title}
          onChange={(e) => updatePricing({ pricing_section_title: e.target.value })}
          className={inputCls}
        />
      </div>

      {/* CARD 1 */}
      <fieldset className="rounded-[16px] border border-[var(--sand)] bg-[var(--bg)]/50 p-5 space-y-4">
        <legend className="font-serif text-[20px] font-medium text-[var(--green)] px-1">
          Card 1 — Banyan Planning (White)
        </legend>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="p-c1-title" className={labelCls}>
              Title (pricing_card1_title)
            </label>
            <input
              id="p-c1-title"
              type="text"
              maxLength={100}
              value={pricing.pricing_card1_title}
              onChange={(e) => updatePricing({ pricing_card1_title: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="p-c1-price" className={labelCls}>
              Subtitle / Price label (pricing_card1_price_label)
            </label>
            <input
              id="p-c1-price"
              type="text"
              maxLength={100}
              value={pricing.pricing_card1_price_label}
              onChange={(e) => updatePricing({ pricing_card1_price_label: e.target.value })}
              className={inputCls}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="p-c1-desc" className={labelCls}>
              Short description (pricing_card1_desc, max 2 lines)
            </label>
            <input
              id="p-c1-desc"
              type="text"
              maxLength={200}
              value={pricing.pricing_card1_desc}
              onChange={(e) => updatePricing({ pricing_card1_desc: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>

        <div className="space-y-2.5">
          <p className={labelCls}>Bullet items (pricing_card1_items)</p>
          {pricing.pricing_card1_items.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <input
                type="text"
                maxLength={160}
                aria-label={`Card 1 bullet ${idx + 1}`}
                value={item}
                onChange={(e) => updateListItem('pricing_card1_items', idx, e.target.value)}
                className={inputCls}
              />
              {pricing.pricing_card1_items.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeListItem('pricing_card1_items', idx)}
                  className="min-h-[44px] px-2.5 text-[13px] text-[var(--accent-hover)] underline cursor-pointer shrink-0"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          {pricing.pricing_card1_items.length < 8 && (
            <button
              type="button"
              onClick={() => addListItem('pricing_card1_items', 8)}
              className="min-h-[40px] px-4 py-1.5 rounded-full border border-[var(--sand)] bg-white text-[13.5px] font-medium text-[var(--green)] cursor-pointer"
            >
              + Add bullet
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label htmlFor="p-c1-footer" className={labelCls}>
              Bottom line (pricing_card1_footer)
            </label>
            <input
              id="p-c1-footer"
              type="text"
              maxLength={260}
              value={pricing.pricing_card1_footer}
              onChange={(e) => updatePricing({ pricing_card1_footer: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="p-c1-note" className={labelCls}>
              Italic note below button (pricing_card1_note)
            </label>
            <input
              id="p-c1-note"
              type="text"
              maxLength={180}
              value={pricing.pricing_card1_note}
              onChange={(e) => updatePricing({ pricing_card1_note: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="p-c1-tooltip" className={labelCls}>
              (i) Info tooltip text (pricing_card1_tooltip)
            </label>
            <input
              id="p-c1-tooltip"
              type="text"
              maxLength={300}
              value={pricing.pricing_card1_tooltip}
              onChange={(e) => updatePricing({ pricing_card1_tooltip: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>
      </fieldset>

      {/* CARD 2 */}
      <fieldset className="rounded-[16px] border border-[var(--green)]/30 bg-[#EEF5F0]/60 p-5 space-y-4">
        <legend className="font-serif text-[20px] font-medium text-[var(--green)] px-1">
          Card 2 — Banyan Presence (Light Green, Highlighted)
        </legend>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="p-c2-badge" className={labelCls}>
              Badge (pricing_card2_badge)
            </label>
            <input
              id="p-c2-badge"
              type="text"
              maxLength={80}
              value={pricing.pricing_card2_badge}
              onChange={(e) => updatePricing({ pricing_card2_badge: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="p-c2-title" className={labelCls}>
              Title (pricing_card2_title)
            </label>
            <input
              id="p-c2-title"
              type="text"
              maxLength={100}
              value={pricing.pricing_card2_title}
              onChange={(e) => updatePricing({ pricing_card2_title: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="p-c2-price" className={labelCls}>
              Subtitle / Price label (pricing_card2_price_label)
            </label>
            <input
              id="p-c2-price"
              type="text"
              maxLength={100}
              value={pricing.pricing_card2_price_label}
              onChange={(e) => updatePricing({ pricing_card2_price_label: e.target.value })}
              className={inputCls}
            />
          </div>
          <div className="sm:col-span-3">
            <label htmlFor="p-c2-desc" className={labelCls}>
              Short description (pricing_card2_desc, max 2 lines)
            </label>
            <input
              id="p-c2-desc"
              type="text"
              maxLength={200}
              value={pricing.pricing_card2_desc}
              onChange={(e) => updatePricing({ pricing_card2_desc: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>

        <div className="space-y-2.5">
          <p className={labelCls}>Bullet items (pricing_card2_items)</p>
          {pricing.pricing_card2_items.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <input
                type="text"
                maxLength={160}
                aria-label={`Card 2 bullet ${idx + 1}`}
                value={item}
                onChange={(e) => updateListItem('pricing_card2_items', idx, e.target.value)}
                className={inputCls}
              />
              {pricing.pricing_card2_items.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeListItem('pricing_card2_items', idx)}
                  className="min-h-[44px] px-2.5 text-[13px] text-[var(--accent-hover)] underline cursor-pointer shrink-0"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          {pricing.pricing_card2_items.length < 8 && (
            <button
              type="button"
              onClick={() => addListItem('pricing_card2_items', 8)}
              className="min-h-[40px] px-4 py-1.5 rounded-full border border-[var(--sand)] bg-white text-[13.5px] font-medium text-[var(--green)] cursor-pointer"
            >
              + Add bullet
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label htmlFor="p-c2-footer" className={labelCls}>
              Bottom line (pricing_card2_footer)
            </label>
            <input
              id="p-c2-footer"
              type="text"
              maxLength={260}
              value={pricing.pricing_card2_footer}
              onChange={(e) => updatePricing({ pricing_card2_footer: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="p-c2-note" className={labelCls}>
              Italic note below button (pricing_card2_note)
            </label>
            <input
              id="p-c2-note"
              type="text"
              maxLength={180}
              value={pricing.pricing_card2_note}
              onChange={(e) => updatePricing({ pricing_card2_note: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="p-c2-tooltip" className={labelCls}>
              Hover / (i) tooltip text (pricing_card2_tooltip)
            </label>
            <input
              id="p-c2-tooltip"
              type="text"
              maxLength={300}
              value={pricing.pricing_card2_tooltip}
              onChange={(e) => updatePricing({ pricing_card2_tooltip: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>
      </fieldset>

      {/* PRESENCE MODAL CONTENT */}
      <fieldset className="rounded-[16px] border border-[var(--sand)] bg-[var(--bg)]/50 p-5 space-y-5">
        <legend className="font-serif text-[20px] font-medium text-[var(--green)] px-1">
          Presence Details Modal / Mobile Bottom Sheet
        </legend>

        <div>
          <label htmlFor="p-modal-title" className={labelCls}>
            Modal title (presence_modal_title)
          </label>
          <input
            id="p-modal-title"
            type="text"
            maxLength={140}
            value={pricing.presence_modal_title}
            onChange={(e) => updatePricing({ presence_modal_title: e.target.value })}
            className={inputCls}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[var(--sand)]">
          <div>
            <label htmlFor="p-small-title" className={labelCls}>
              Small family label (presence_small_title)
            </label>
            <input
              id="p-small-title"
              type="text"
              maxLength={140}
              value={pricing.presence_small_title}
              onChange={(e) => updatePricing({ presence_small_title: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="p-small-price" className={labelCls}>
              Small family price (presence_small_price)
            </label>
            <input
              id="p-small-price"
              type="text"
              maxLength={140}
              value={pricing.presence_small_price}
              onChange={(e) => updatePricing({ presence_small_price: e.target.value })}
              className={`${inputCls} font-mono`}
            />
          </div>
          <div>
            <label htmlFor="p-large-title" className={labelCls}>
              Large family label (presence_large_title)
            </label>
            <input
              id="p-large-title"
              type="text"
              maxLength={140}
              value={pricing.presence_large_title}
              onChange={(e) => updatePricing({ presence_large_title: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="p-large-price" className={labelCls}>
              Large family price (presence_large_price)
            </label>
            <input
              id="p-large-price"
              type="text"
              maxLength={140}
              value={pricing.presence_large_price}
              onChange={(e) => updatePricing({ presence_large_price: e.target.value })}
              className={`${inputCls} font-mono`}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="p-extra-day" className={labelCls}>
              Extra days line (presence_extra_day)
            </label>
            <input
              id="p-extra-day"
              type="text"
              maxLength={240}
              value={pricing.presence_extra_day}
              onChange={(e) => updatePricing({ presence_extra_day: e.target.value })}
              className={inputCls}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="p-payment-note" className={labelCls}>
              Payment timing &amp; methods (presence_payment_note)
            </label>
            <input
              id="p-payment-note"
              type="text"
              maxLength={240}
              value={pricing.presence_payment_note}
              onChange={(e) => updatePricing({ presence_payment_note: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-[var(--sand)]">
          <p className={labelCls}>Section B — What Is NOT Included (presence_not_included)</p>
          {pricing.presence_not_included.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <textarea
                rows={2}
                maxLength={320}
                aria-label={`Not included item ${idx + 1}`}
                value={item}
                onChange={(e) => updateListItem('presence_not_included', idx, e.target.value)}
                className={inputCls}
              />
              {pricing.presence_not_included.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeListItem('presence_not_included', idx)}
                  className="min-h-[44px] px-2.5 text-[13px] text-[var(--accent-hover)] underline cursor-pointer shrink-0"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          {pricing.presence_not_included.length < 6 && (
            <button
              type="button"
              onClick={() => addListItem('presence_not_included', 6)}
              className="min-h-[40px] px-4 py-1.5 rounded-full border border-[var(--sand)] bg-white text-[13.5px] font-medium text-[var(--green)] cursor-pointer"
            >
              + Add line
            </button>
          )}
        </div>

        <div className="space-y-2.5 pt-2 border-t border-[var(--sand)]">
          <p className={labelCls}>Section C — When Does Banyan End? (presence_ending)</p>
          {pricing.presence_ending.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <textarea
                rows={2}
                maxLength={320}
                aria-label={`When Banyan ends item ${idx + 1}`}
                value={item}
                onChange={(e) => updateListItem('presence_ending', idx, e.target.value)}
                className={inputCls}
              />
              {pricing.presence_ending.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeListItem('presence_ending', idx)}
                  className="min-h-[44px] px-2.5 text-[13px] text-[var(--accent-hover)] underline cursor-pointer shrink-0"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          {pricing.presence_ending.length < 6 && (
            <button
              type="button"
              onClick={() => addListItem('presence_ending', 6)}
              className="min-h-[40px] px-4 py-1.5 rounded-full border border-[var(--sand)] bg-white text-[13.5px] font-medium text-[var(--green)] cursor-pointer"
            >
              + Add line
            </button>
          )}
        </div>

        <div className="pt-3 border-t border-[var(--sand)]">
          <label htmlFor="p-wa-presence" className={labelCls}>
            WhatsApp prefill message when user clicks &quot;Add Banyan Presence&quot; (whatsapp_prefill_presence)
          </label>
          <textarea
            id="p-wa-presence"
            rows={2}
            maxLength={800}
            value={startForm.whatsapp_prefill_presence}
            onChange={(e) =>
              onChange({
                ...draft,
                startForm: { ...startForm, whatsapp_prefill_presence: e.target.value },
              })
            }
            className={inputCls}
          />
        </div>
      </fieldset>
    </div>
  );
}
