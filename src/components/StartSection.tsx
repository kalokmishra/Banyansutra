import { useState, type FormEvent } from 'react';
import { Check, Copy, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppLink, publishedContent, siteConfig } from '../config/siteConfig';
import { renderWhatsAppPrefillMessage } from '../lib/contentSchema';
import type { LegalDocumentKey } from './LegalDocumentModal';

interface StartSectionProps {
  onOpenDocument: (key: LegalDocumentKey) => void;
  includePresence?: boolean;
  onChangeIncludePresence?: (next: boolean) => void;
}

export function StartSection({
  onOpenDocument,
  includePresence = false,
  onChangeIncludePresence,
}: StartSectionProps) {
  const {
    form_title,
    form_subtitle,
    whatsapp_prefill_template,
    whatsapp_prefill_presence,
  } = publishedContent.startForm;

  const [procedure, setProcedure] = useState(siteConfig.start.procedures[0]);
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [prepared, setPrepared] = useState<{
    message: string;
    url: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const directPresenceUrl = buildWhatsAppLink(whatsapp_prefill_presence);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanedProcedure = procedure.trim();
    const cleanedPhone = phone.trim();
    const normalizedPhone = cleanedPhone.replace(/[\s+().-]/g, '');

    if (!cleanedProcedure) {
      setError('Please choose a procedure.');
      setPrepared(null);
      return;
    }

    if (!/^\d{8,15}$/.test(normalizedPhone)) {
      setError(
        'Please enter a valid WhatsApp number with country code (8 to 15 digits, e.g. +44 7700 900123).'
      );
      setPrepared(null);
      return;
    }

    const baseMessage = renderWhatsAppPrefillMessage(
      whatsapp_prefill_template,
      cleanedProcedure,
      cleanedPhone
    );

    const message = includePresence
      ? `${whatsapp_prefill_presence.trim()}\n\n${baseMessage}`
      : baseMessage;

    setError('');
    setPrepared({ message, url: buildWhatsAppLink(message) });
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
      <div className="max-w-[1120px] mx-auto px-5 md:px-8 pt-14 pb-20 md:py-[72px]">
        <div className="max-w-[660px] rounded-[20px] border border-[var(--sand)] bg-white p-6 sm:p-8 md:p-10">
          <h2
            id="start-heading"
            className="font-serif font-medium text-[30px] md:text-[40px] leading-[1.18] tracking-[-0.015em] text-[var(--green)]"
          >
            {form_title}
          </h2>

          {form_subtitle.trim() && (
            <p className="mt-3 text-[16px] leading-[1.6] text-[var(--muted)]">
              {form_subtitle}
            </p>
          )}

          {includePresence && (
            <div
              role="status"
              aria-live="polite"
              className="mt-5 rounded-[14px] border border-[var(--green)]/30 bg-[#EEF5F0] p-4 space-y-2.5"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-[14.5px] font-medium text-[var(--green)]">
                  Banyan Presence added — your WhatsApp message will include this request
                </p>
                {onChangeIncludePresence && (
                  <button
                    type="button"
                    aria-label="Remove Banyan Presence from message"
                    onClick={() => onChangeIncludePresence(false)}
                    className="inline-flex items-center justify-center w-7 h-7 rounded-full text-[var(--green)] hover:bg-white/70 cursor-pointer shrink-0"
                  >
                    <X size={16} strokeWidth={2} aria-hidden="true" />
                  </button>
                )}
              </div>
              <p className="text-[13.5px] leading-[1.5] text-[#37463F]">
                &ldquo;{whatsapp_prefill_presence}&rdquo;
              </p>
              <a
                href={directPresenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--green)] underline underline-offset-4 hover:text-[var(--green-hover)]"
              >
                <MessageCircle size={15} strokeWidth={2} aria-hidden="true" />
                <span>Or open WhatsApp now about Banyan Presence</span>
              </a>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="start-procedure"
                className="block text-[15px] font-medium text-[var(--ink)] mb-1.5"
              >
                Procedure
              </label>
              <select
                id="start-procedure"
                required
                value={procedure}
                onChange={(e) => setProcedure(e.target.value)}
                className="w-full min-h-[48px] px-4 py-2.5 rounded-[12px] border border-[var(--sand)] bg-[var(--bg)] text-[16px] text-[var(--ink)] scroll-mb-28"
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
                htmlFor="start-whatsapp"
                className="block text-[15px] font-medium text-[var(--ink)] mb-1.5"
              >
                WhatsApp number (with country code)
              </label>
              <input
                id="start-whatsapp"
                type="tel"
                required
                inputMode="tel"
                autoComplete="tel"
                placeholder="e.g. +44 7700 900123 or +1 415 555 0198"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full min-h-[48px] px-4 py-2.5 rounded-[12px] border border-[var(--sand)] bg-[var(--bg)] text-[16px] text-[var(--ink)] placeholder:text-[var(--muted)] scroll-mb-28"
              />
            </div>

            <div aria-live="polite">
              {error && (
                <p role="alert" className="text-[14.5px] font-medium text-[var(--accent-hover)]">
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-[16px] font-medium cursor-pointer transition-colors scroll-mb-28"
            >
              <MessageCircle size={18} strokeWidth={1.9} aria-hidden="true" />
              <span>{siteConfig.start.submitLabel}</span>
            </button>
          </form>

          <p className="mt-4 text-[14.5px] leading-[1.6] text-[var(--muted)]">
            Please don&apos;t send medical reports here. We&apos;ll ask for scans on WhatsApp.
          </p>

          {prepared && (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 rounded-[16px] border border-[var(--sand)] bg-[var(--sand)]/30 p-5 space-y-4"
            >
              <p className="text-[15px] font-medium text-[var(--ink)]">
                Your WhatsApp message is ready
              </p>
              <p className="text-[14px] leading-[1.55] text-[var(--muted)] bg-white/80 rounded-[12px] border border-[var(--sand)] p-3.5 whitespace-pre-line break-words">
                {prepared.message}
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
