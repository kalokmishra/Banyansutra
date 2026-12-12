import { useState, type FormEvent } from 'react';
import { Check, Copy, MessageCircle } from 'lucide-react';
import { buildWhatsAppLink, publishedContent, siteConfig } from '../config/siteConfig';
import type { LegalDocumentKey } from './LegalDocumentModal';

interface StartSectionProps {
  onOpenDocument: (key: LegalDocumentKey) => void;
}

export function StartSection({ onOpenDocument }: StartSectionProps) {
  const [procedure, setProcedure] = useState(siteConfig.start.procedures[0]);
  const [location, setLocation] = useState('');
  const [companions, setCompanions] = useState(siteConfig.start.companionCounts[1]);
  const [timeline, setTimeline] = useState(siteConfig.start.timelines[1]);
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [prepared, setPrepared] = useState<{
    refId: string;
    message: string;
    url: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanedLocation = location.trim();
    const normalizedPhone = phone.replace(/[\s+]/g, '');

    if (!cleanedLocation) {
      setError('Please enter the city and country you are writing from.');
      setPrepared(null);
      return;
    }

    if (!/^\d{8,15}$/.test(normalizedPhone)) {
      setError(
        'Please enter a valid WhatsApp number with country code (8 to 15 digits, numbers only).'
      );
      setPrepared(null);
      return;
    }

    const refId = `${siteConfig.brand.casePrefix}-${Math.floor(100 + Math.random() * 900)}`;
    const message = [
      `Hello ${publishedContent.advisor.name},`,
      `Reference: ${refId}`,
      `Procedure: ${procedure}`,
      `Writing from: ${cleanedLocation}`,
      `Family members travelling: ${companions}`,
      `Preferred timeline: ${timeline}`,
      `WhatsApp: ${phone.trim()}`,
      '',
      "I'd like to share my scans to receive written estimates from three Bengaluru hospitals.",
    ].join('\n');

    setError('');
    setPrepared({ refId, message, url: buildWhatsAppLink(message) });
  };

  const handleCopy = async () => {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="start" aria-labelledby="start-heading" className="scroll-mt-20">
      <div className="max-w-[1120px] mx-auto px-5 md:px-8 py-14 md:py-[72px]">
        <div className="max-w-[660px] rounded-[20px] border border-[var(--sand)] bg-white p-6 sm:p-8 md:p-10">
          <h2
            id="start-heading"
            className="font-serif font-medium text-[30px] md:text-[40px] leading-[1.18] tracking-[-0.015em] text-[var(--green)]"
          >
            {siteConfig.start.heading}
          </h2>

          <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
            <div>
              <label
                htmlFor="start-procedure"
                className="block text-[15px] font-medium text-[var(--ink)] mb-1.5"
              >
                Procedure
              </label>
              <select
                id="start-procedure"
                value={procedure}
                onChange={(e) => setProcedure(e.target.value)}
                className="w-full min-h-[48px] px-4 py-2.5 rounded-[12px] border border-[var(--sand)] bg-[var(--bg)] text-[16px] text-[var(--ink)]"
              >
                {siteConfig.start.procedures.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="start-location"
                className="block text-[15px] font-medium text-[var(--ink)] mb-1.5"
              >
                Where you&apos;re writing from
              </label>
              <input
                id="start-location"
                type="text"
                autoComplete="country-name"
                placeholder="City and country (e.g. Nairobi, Kenya)"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full min-h-[48px] px-4 py-2.5 rounded-[12px] border border-[var(--sand)] bg-[var(--bg)] text-[16px] text-[var(--ink)] placeholder:text-[var(--muted)]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="start-companions"
                  className="block text-[15px] font-medium text-[var(--ink)] mb-1.5"
                >
                  Family members travelling with the patient
                </label>
                <select
                  id="start-companions"
                  value={companions}
                  onChange={(e) => setCompanions(e.target.value)}
                  className="w-full min-h-[48px] px-4 py-2.5 rounded-[12px] border border-[var(--sand)] bg-[var(--bg)] text-[16px] text-[var(--ink)]"
                >
                  {siteConfig.start.companionCounts.map((count) => (
                    <option key={count} value={count}>
                      {count}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="start-timeline"
                  className="block text-[15px] font-medium text-[var(--ink)] mb-1.5"
                >
                  Preferred timeline
                </label>
                <select
                  id="start-timeline"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full min-h-[48px] px-4 py-2.5 rounded-[12px] border border-[var(--sand)] bg-[var(--bg)] text-[16px] text-[var(--ink)]"
                >
                  {siteConfig.start.timelines.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="start-whatsapp"
                className="block text-[15px] font-medium text-[var(--ink)] mb-1.5"
              >
                WhatsApp number
              </label>
              <input
                id="start-whatsapp"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="With country code (e.g. +44 7700 900123)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full min-h-[48px] px-4 py-2.5 rounded-[12px] border border-[var(--sand)] bg-[var(--bg)] text-[16px] text-[var(--ink)] placeholder:text-[var(--muted)]"
              />
            </div>

            <div aria-live="polite">
              {error && (
                <p role="alert" className="text-[14.5px] font-medium text-[var(--accent-hover)]">
                  {error}
                </p>
              )}
            </div>

            <p className="text-[14.5px] text-[var(--muted)] pt-1">
              {siteConfig.start.reassurance}
            </p>

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-[16px] font-medium cursor-pointer transition-colors"
            >
              <MessageCircle size={18} strokeWidth={1.9} aria-hidden="true" />
              <span>{siteConfig.start.submitLabel}</span>
            </button>
          </form>

          {prepared && (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 rounded-[16px] border border-[var(--sand)] bg-[var(--sand)]/30 p-5 space-y-4"
            >
              <p className="text-[15px] font-medium text-[var(--ink)]">
                Your message is ready — Reference{' '}
                <span className="font-mono text-[var(--green)]">{prepared.refId}</span>
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <a
                  href={prepared.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-2.5 rounded-full bg-[var(--green)] hover:bg-[var(--green-hover)] text-white text-[15px] font-medium transition-colors"
                >
                  <MessageCircle size={17} strokeWidth={1.9} aria-hidden="true" />
                  <span>Open in WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 text-[14.5px] font-medium text-[var(--green)] hover:text-[var(--green-hover)] cursor-pointer transition-colors"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  <span>{copied ? 'Message copied' : 'Copy message'}</span>
                </button>
              </div>
            </div>
          )}

          <p className="mt-5 text-[14px] leading-[1.6] text-[var(--muted)]">
            {siteConfig.start.belowButtonPrefix}{' '}
            <button
              type="button"
              onClick={() => onOpenDocument('privacy')}
              className="text-[var(--green)] underline underline-offset-4 decoration-[var(--green)]/50 hover:decoration-[var(--green)] cursor-pointer font-medium"
            >
              {siteConfig.start.privacyLinkLabel}
            </button>
            .
          </p>
          <p className="mt-3 text-[13.5px] leading-[1.6] text-[var(--muted)]">
            BanyanSutra is a non-clinical concierge desk. We do not provide medical advice,
            diagnosis, clinical clearance, or treatment. Clinical decisions and billing are
            delivered by licensed physicians at accredited partner hospitals.
          </p>
        </div>
      </div>
    </section>
  );
}
