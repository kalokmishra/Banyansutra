import { useState, type ChangeEvent } from 'react';
import {
  computeCostPercentageRange,
  getCostWarnings,
  hasDisplayableCostNumbers,
  isPlaceholderWhatsApp,
  isValidPublishedCost,
  validateForPublish,
  type SiteContent,
} from '../lib/contentSchema';
import { buildWhatsAppLink } from '../config/siteConfig';
import {
  removeAdminPhoto,
  resizeImageFileToBase64,
  uploadAdminPhoto,
} from './adminApi';

interface TabProps {
  draft: SiteContent;
  onChange: (next: SiteContent) => void;
}

const inputCls =
  'w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[var(--sand)] bg-[var(--bg)] text-[15px] text-[var(--ink)]';
const labelCls = 'block text-[14px] font-medium text-[var(--ink)] mb-1';

function parseNullableInt(val: string): number | null {
  const trimmed = val.trim();
  if (!trimmed) return null;
  const num = Number(trimmed);
  return Number.isInteger(num) && num >= 0 ? num : null;
}

export function CostTab({ draft, onChange }: TabProps) {
  const { cost } = draft;
  const updateCost = (patch: Partial<SiteContent['cost']>) =>
    onChange({ ...draft, cost: { ...cost, ...patch } });

  const ratio = computeCostPercentageRange(cost);
  const warnings = getCostWarnings(cost);
  const publishCheck = validateForPublish(draft);
  const fullySourced = isValidPublishedCost(cost);
  const hasEstimates = hasDisplayableCostNumbers(cost);

  return (
    <div className="space-y-6">
      <div className="rounded-[16px] border border-[var(--sand)] bg-[var(--sand)]/25 p-5 space-y-2">
        <p className="text-[14px] font-medium text-[var(--green)]">
          Live public status:{' '}
          {fullySourced
            ? 'Shown on homepage with verified sources & exchange rate'
            : hasEstimates
              ? 'Shown on homepage as Price Estimates (add sources, dates & FX rate anytime)'
              : 'Hidden until US and Bengaluru dollar ranges are entered'}
        </p>
        <p className="text-[15.5px] text-[var(--ink)]">
          {ratio
            ? cost.cost_section_subtitle
            : 'Figures are being updated. Ask us on WhatsApp for current estimates.'}
        </p>
        {warnings.length > 0 && (
          <ul className="text-[13.5px] text-[var(--accent-hover)] list-disc pl-5 space-y-1">
            {warnings.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        )}
        {!publishCheck.valid && (
          <p className="text-[13px] text-[var(--muted)]">
            {publishCheck.errors[0]}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 pb-4 border-b border-[var(--sand)]">
        <div>
          <label htmlFor="cost-section-title" className={labelCls}>
            Section heading (cost_section_title)
          </label>
          <input
            id="cost-section-title"
            type="text"
            maxLength={160}
            value={cost.cost_section_title}
            onChange={(e) => updateCost({ cost_section_title: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="cost-section-subtitle" className={labelCls}>
            Section subtitle (cost_section_subtitle)
          </label>
          <textarea
            id="cost-section-subtitle"
            rows={2}
            maxLength={320}
            value={cost.cost_section_subtitle}
            onChange={(e) => updateCost({ cost_section_subtitle: e.target.value })}
            className={inputCls}
          />
        </div>
      </div>

      <fieldset className="space-y-4">
        <legend className="font-serif text-[20px] font-medium text-[var(--green)]">
          US self-pay estimate (whole USD)
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="cost-us-low" className={labelCls}>US low ($)</label>
            <input
              id="cost-us-low"
              type="number"
              step={1}
              value={cost.usLow ?? ''}
              onChange={(e) => updateCost({ usLow: parseNullableInt(e.target.value) })}
              className={`${inputCls} font-mono`}
            />
          </div>
          <div>
            <label htmlFor="cost-us-high" className={labelCls}>US high ($)</label>
            <input
              id="cost-us-high"
              type="number"
              step={1}
              value={cost.usHigh ?? ''}
              onChange={(e) => updateCost({ usHigh: parseNullableInt(e.target.value) })}
              className={`${inputCls} font-mono`}
            />
          </div>
          <div>
            <label htmlFor="cost-us-source" className={labelCls}>Source name</label>
            <input
              id="cost-us-source"
              type="text"
              value={cost.usSourceName}
              onChange={(e) => updateCost({ usSourceName: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="cost-us-url" className={labelCls}>Source URL</label>
            <input
              id="cost-us-url"
              type="url"
              value={cost.usSourceUrl}
              onChange={(e) => updateCost({ usSourceUrl: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="cost-us-date" className={labelCls}>Data date (YYYY-MM-DD)</label>
            <input
              id="cost-us-date"
              type="date"
              value={/^\d{4}-\d{2}-\d{2}$/.test(cost.usDate) ? cost.usDate : ''}
              onChange={(e) => updateCost({ usDate: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-4 pt-4 border-t border-[var(--sand)]">
        <legend className="font-serif text-[20px] font-medium text-[var(--green)]">
          Bengaluru hospital &amp; surgeon fees, incl. implant (whole USD)
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="cost-blr-low" className={labelCls}>Bengaluru low ($)</label>
            <input
              id="cost-blr-low"
              type="number"
              step={1}
              value={cost.bengaluruLow ?? ''}
              onChange={(e) => updateCost({ bengaluruLow: parseNullableInt(e.target.value) })}
              className={`${inputCls} font-mono`}
            />
          </div>
          <div>
            <label htmlFor="cost-blr-high" className={labelCls}>Bengaluru high ($)</label>
            <input
              id="cost-blr-high"
              type="number"
              step={1}
              value={cost.bengaluruHigh ?? ''}
              onChange={(e) => updateCost({ bengaluruHigh: parseNullableInt(e.target.value) })}
              className={`${inputCls} font-mono`}
            />
          </div>
          <div>
            <label htmlFor="cost-blr-source" className={labelCls}>Source name</label>
            <input
              id="cost-blr-source"
              type="text"
              value={cost.bengaluruSourceName}
              onChange={(e) => updateCost({ bengaluruSourceName: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="cost-blr-url" className={labelCls}>Source URL</label>
            <input
              id="cost-blr-url"
              type="url"
              value={cost.bengaluruSourceUrl}
              onChange={(e) => updateCost({ bengaluruSourceUrl: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="cost-blr-date" className={labelCls}>Data date (YYYY-MM-DD)</label>
            <input
              id="cost-blr-date"
              type="date"
              value={/^\d{4}-\d{2}-\d{2}$/.test(cost.bengaluruDate) ? cost.bengaluruDate : ''}
              onChange={(e) => updateCost({ bengaluruDate: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-4 pt-4 border-t border-[var(--sand)]">
        <legend className="font-serif text-[20px] font-medium text-[var(--green)]">
          Exchange rate &amp; flights estimate
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="cost-fx-rate" className={labelCls}>INR per USD (50–150)</label>
            <input
              id="cost-fx-rate"
              type="number"
              step="0.01"
              value={typeof cost.fxRate === 'number' ? cost.fxRate : ''}
              onChange={(e) => {
                const n = Number(e.target.value);
                updateCost({ fxRate: e.target.value.trim() ? (Number.isFinite(n) ? n : e.target.value) : '[RATE]' });
              }}
              className={`${inputCls} font-mono`}
            />
          </div>
          <div>
            <label htmlFor="cost-fx-source" className={labelCls}>FX source</label>
            <input
              id="cost-fx-source"
              type="text"
              value={cost.fxSource}
              onChange={(e) => updateCost({ fxSource: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="cost-fx-date" className={labelCls}>FX date</label>
            <input
              id="cost-fx-date"
              type="date"
              value={/^\d{4}-\d{2}-\d{2}$/.test(cost.fxDate) ? cost.fxDate : ''}
              onChange={(e) => updateCost({ fxDate: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="cost-fl-low" className={labelCls}>Flights &amp; 14-night stay low ($)</label>
            <input
              id="cost-fl-low"
              type="number"
              step={1}
              value={cost.flightsLow ?? ''}
              onChange={(e) => updateCost({ flightsLow: parseNullableInt(e.target.value) })}
              className={`${inputCls} font-mono`}
            />
          </div>
          <div>
            <label htmlFor="cost-fl-high" className={labelCls}>Flights &amp; 14-night stay high ($)</label>
            <input
              id="cost-fl-high"
              type="number"
              step={1}
              value={cost.flightsHigh ?? ''}
              onChange={(e) => updateCost({ flightsHigh: parseNullableInt(e.target.value) })}
              className={`${inputCls} font-mono`}
            />
          </div>
          <div>
            <label htmlFor="cost-fl-origin" className={labelCls}>Origin assumption</label>
            <input
              id="cost-fl-origin"
              type="text"
              value={cost.flightsOrigin}
              onChange={(e) => updateCost({ flightsOrigin: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="cost-fl-date" className={labelCls}>Date estimated</label>
            <input
              id="cost-fl-date"
              type="date"
              value={/^\d{4}-\d{2}-\d{2}$/.test(cost.flightsDate) ? cost.flightsDate : ''}
              onChange={(e) => updateCost({ flightsDate: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>

        <label className="flex items-start gap-3 pt-2 cursor-pointer">
          <input
            type="checkbox"
            checked={cost.writtenPricingConfirmed}
            onChange={(e) => updateCost({ writtenPricingConfirmed: e.target.checked })}
            className="mt-1 w-4 h-4 accent-[var(--green)]"
          />
          <span className="text-[14.5px] text-[var(--ink)]">
            Written pricing confirmed by partner hospitals (controls walk-in pricing sentence on homepage)
          </span>
        </label>
      </fieldset>
    </div>
  );
}

export function ContactTab({ draft, onChange }: TabProps) {
  const { contact, advisor } = draft;
  const isPlaceholder = isPlaceholderWhatsApp(contact.whatsappNumber);
  const previewLink = buildWhatsAppLink(
    `Hello ${advisor.name}, I'd like to send my scans for hospital estimates.`,
    contact.whatsappNumber
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-wa-num" className={labelCls}>
            WhatsApp number (digits only, 8–15, no &quot;+&quot;)
          </label>
          <input
            id="contact-wa-num"
            type="text"
            inputMode="numeric"
            value={contact.whatsappNumber}
            onChange={(e) =>
              onChange({
                ...draft,
                contact: { ...contact, whatsappNumber: e.target.value.replace(/\D/g, '') },
              })
            }
            className={`${inputCls} font-mono`}
          />
          {isPlaceholder && (
            <p role="alert" className="mt-1.5 text-[13.5px] font-medium text-[var(--accent-hover)]">
              Warning: This number matches a known placeholder and cannot be published.
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-wa-display" className={labelCls}>Display format</label>
          <input
            id="contact-wa-display"
            type="text"
            value={contact.whatsappDisplay}
            onChange={(e) =>
              onChange({
                ...draft,
                contact: { ...contact, whatsappDisplay: e.target.value },
              })
            }
            className={`${inputCls} font-mono`}
          />
        </div>
      </div>

      <div className="rounded-[14px] border border-[var(--sand)] bg-[var(--sand)]/25 p-4 text-[13.5px] break-all">
        <span className="font-medium text-[var(--green)]">Live link preview: </span>
        <a
          href={previewLink}
          target="_blank"
          rel="noopener noreferrer"
          className="underline text-[var(--ink)]"
        >
          {previewLink}
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[var(--sand)]">
        <div>
          <label htmlFor="advisor-name" className={labelCls}>Advisor name</label>
          <input
            id="advisor-name"
            type="text"
            value={advisor.name}
            onChange={(e) =>
              onChange({ ...draft, advisor: { ...advisor, name: e.target.value } })
            }
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor="advisor-office" className={labelCls}>
            Office location (city and general area only)
          </label>
          <input
            id="advisor-office"
            type="text"
            value={advisor.officeLocation}
            onChange={(e) =>
              onChange({ ...draft, advisor: { ...advisor, officeLocation: e.target.value } })
            }
            className={inputCls}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="advisor-hours" className={labelCls}>Desk hours note</label>
          <input
            id="advisor-hours"
            type="text"
            value={advisor.deskHoursNote}
            onChange={(e) =>
              onChange({ ...draft, advisor: { ...advisor, deskHoursNote: e.target.value } })
            }
            className={inputCls}
          />
        </div>
      </div>
    </div>
  );
}

export function PhotosTab({ draft, onChange }: TabProps) {
  const [status, setStatus] = useState('');
  const [busySlot, setBusySlot] = useState<'hero' | 'advisor' | null>(null);

  const handleUpload = async (slot: 'hero' | 'advisor', e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setStatus('');
    setBusySlot(slot);
    try {
      const dataBase64 = await resizeImageFileToBase64(file);
      const res = await uploadAdminPhoto({
        slot,
        dataBase64,
        alt: draft.photos[slot].alt,
      });
      if (!res.ok || !res.data.photos) {
        setStatus(res.data.error || 'Upload failed.');
      } else {
        onChange({ ...draft, photos: res.data.photos });
        setStatus(`${slot === 'hero' ? 'Hero' : 'Advisor'} photo uploaded to Vercel Blob.`);
      }
    } catch (err) {
      setStatus(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setBusySlot(null);
    }
  };

  const handleRemove = async (slot: 'hero' | 'advisor') => {
    setStatus('');
    setBusySlot(slot);
    try {
      const res = await removeAdminPhoto(slot);
      if (!res.ok || !res.data.photos) {
        setStatus(res.data.error || 'Could not remove photo.');
      } else {
        onChange({ ...draft, photos: res.data.photos });
        setStatus('Reverted to neutral fallback.');
      }
    } finally {
      setBusySlot(null);
    }
  };

  return (
    <div className="space-y-8">
      <div aria-live="polite">
        {status && (
          <p className="text-[14.5px] font-medium text-[var(--green)]">{status}</p>
        )}
      </div>

      {(['hero', 'advisor'] as const).map((slot) => {
        const photo = draft.photos[slot];
        return (
          <div
            key={slot}
            className="rounded-[16px] border border-[var(--sand)] p-5 space-y-4 bg-[var(--bg)]/60"
          >
            <h3 className="font-serif text-[20px] font-medium text-[var(--green)]">
              {slot === 'hero' ? 'Hero image' : 'Advisor photo'}
            </h3>

            <div>
              <label htmlFor={`photo-alt-${slot}`} className={labelCls}>Alt text</label>
              <input
                id={`photo-alt-${slot}`}
                type="text"
                value={photo.alt}
                onChange={(e) =>
                  onChange({
                    ...draft,
                    photos: { ...draft.photos, [slot]: { ...photo, alt: e.target.value } },
                  })
                }
                className={inputCls}
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center min-h-[44px] px-5 py-2 rounded-full bg-[var(--green)] hover:bg-[var(--green-hover)] text-white text-[14.5px] font-medium cursor-pointer">
                <span>{busySlot === slot ? 'Uploading…' : 'Upload JPG, PNG, or WebP (max 5 MB)'}</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) => handleUpload(slot, e)}
                  className="sr-only"
                />
              </label>

              <button
                type="button"
                onClick={() => handleRemove(slot)}
                disabled={busySlot === slot}
                className="min-h-[44px] px-4 py-2 rounded-full border border-[var(--sand)] bg-white text-[14px] text-[var(--ink)] hover:bg-[var(--sand)]/30 cursor-pointer"
              >
                Remove photo
              </button>
            </div>

            {photo.url && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <p className="text-[12.5px] text-[var(--muted)] mb-1">Mobile crop preview (4:5)</p>
                  <div className="aspect-[4/5] max-w-[200px] rounded-[12px] overflow-hidden border border-[var(--sand)]">
                    <img src={photo.url} alt={photo.alt} className="w-full h-full object-cover" />
                  </div>
                </div>
                <div>
                  <p className="text-[12.5px] text-[var(--muted)] mb-1">Desktop crop preview (16:10)</p>
                  <div className="aspect-[16/10] max-w-[320px] rounded-[12px] overflow-hidden border border-[var(--sand)]">
                    <img src={photo.url} alt={photo.alt} className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function OwnerNoteTab({ draft, onChange }: TabProps) {
  const { ownerNote } = draft;
  return (
    <div className="space-y-4">
      <label className="flex items-center gap-3 cursor-pointer min-h-[44px]">
        <input
          type="checkbox"
          checked={ownerNote.show}
          onChange={(e) =>
            onChange({ ...draft, ownerNote: { ...ownerNote, show: e.target.checked } })
          }
          className="w-4 h-4 accent-[var(--green)]"
        />
        <span className="text-[15px] font-medium text-[var(--ink)]">
          Show owner note on the homepage (default off)
        </span>
      </label>

      <div>
        <label htmlFor="owner-note-text" className={labelCls}>
          Owner note (plain text, up to 400 characters, no HTML)
        </label>
        <textarea
          id="owner-note-text"
          rows={5}
          maxLength={400}
          value={ownerNote.text}
          onChange={(e) =>
            onChange({ ...draft, ownerNote: { ...ownerNote, text: e.target.value } })
          }
          className={inputCls}
        />
        <p className="mt-1 text-[13px] text-[var(--muted)]">
          {ownerNote.text.length} / 400 characters
        </p>
      </div>
    </div>
  );
}
