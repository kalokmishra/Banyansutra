import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, MessageCircle } from 'lucide-react';
import { buildWhatsAppLink, publishedContent, siteConfig } from '../config/siteConfig';
import { renderWhatsAppPrefillMessage } from '../lib/contentSchema';
import type { LegalDocumentKey } from './LegalDocumentModal';

interface StartSectionProps {
  onOpenDocument: (key: LegalDocumentKey) => void;
  includePresence?: boolean;
  onChangeIncludePresence?: (next: boolean) => void;
}

const PRESENCE_INTEREST_LINE = 'Interested in: Banyan Presence (from ₹35,000)';

export function StartSection({
  onOpenDocument,
  includePresence = false,
  onChangeIncludePresence,
}: StartSectionProps) {
  const {
    form_title,
    form_subtitle,
    form_treatment_label,
    form_phone_placeholder,
    whatsapp_prefill_template,
  } = publishedContent.startForm;

  const [localIncludePresence, setLocalIncludePresence] = useState(includePresence);
  const [procedure, setProcedure] = useState(siteConfig.start.procedures[0]);
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [prepared, setPrepared] = useState<{
    message: string;
    url: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const isPresenceChecked = onChangeIncludePresence ? includePresence : localIncludePresence;

  const setPresenceChecked = (next: boolean) => {
    if (onChangeIncludePresence) {
      onChangeIncludePresence(next);
    } else {
      setLocalIncludePresence(next);
    }
  };

  const composeMessage = (proc: string, rawPhone: string, withPresence: boolean) => {
    const baseMessage = renderWhatsAppPrefillMessage(
      whatsapp_prefill_template,
      proc,
      rawPhone
    );
    return withPresence ? `${baseMessage}\n${PRESENCE_INTEREST_LINE}` : baseMessage;
  };

  // Keep an already-prepared message synchronized if Banyan Presence is toggled externally or via checkbox
  useEffect(() => {
    setPrepared((prev) => {
      if (!prev) return prev;
      const cleanedProcedure = procedure.trim();
      const cleanedPhone = phone.trim();
      if (!cleanedProcedure || !cleanedPhone) return prev;
      const message = composeMessage(cleanedProcedure, cleanedPhone, isPresenceChecked);
      return { message, url: buildWhatsAppLink(message) };
    });
  }, [isPresenceChecked]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanedProcedure = procedure.trim();
    const cleanedPhone = phone.trim();
    const normalizedPhone = cleanedPhone.replace(/[\s+().-]/g, '');

    if (!cleanedProcedure) {
      setError('Please choose a treatment.');
      setPrepared(null);
      return;
    }

    if (!/^\d{8,15}$/.test(normalizedPhone)) {
      setError(
        'Please enter a valid WhatsApp number with country code (8 to 15 digits, e.g. +254 700 000 000 or +44 7700 900123).'
      );
      setPrepared(null);
      return;
    }

    const message = composeMessage(cleanedProcedure, cleanedPhone, isPresenceChecked);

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
      <div className="max-w-[1120px] mx-auto px-5 md:px-8 pt-14 pb-[100px] md:py-[72px] print:pb-[100px]">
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

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="start-procedure"
                className="block text-[15px] font-medium text-[var(--ink)] mb-1.5"
              >
                {form_treatment_label}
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
                placeholder={form_phone_placeholder}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full min-h-[48px] px-4 py-2.5 rounded-[12px] border border-[var(--sand)] bg-[var(--bg)] text-[16px] text-[var(--ink)] placeholder:text-[var(--muted)] scroll-mb-28"
              />
            </div>

            <label
              htmlFor="start-include-presence"
              className={`flex items-start gap-3 min-h-[48px] rounded-[12px] border px-4 py-3 cursor-pointer transition-colors ${
                isPresenceChecked
                  ? 'border-[var(--green)]/40 bg-[#EEF5F0]'
                  : 'border-[var(--sand)] bg-[var(--bg)]/60 hover:bg-[var(--bg)]'
              }`}
            >
              <input
                id="start-include-presence"
                type="checkbox"
                checked={isPresenceChecked}
                onChange={(e) => setPresenceChecked(e.target.checked)}
                className="mt-0.5 h-5 w-5 rounded border-[var(--sand)] accent-[var(--green)] cursor-pointer shrink-0"
              />
              <span className="min-w-0 flex-1 text-[15px] leading-[1.45] text-[var(--ink)]">
                Include Banyan Presence (on-ground Bengaluru support from ₹35,000)
              </span>
            </label>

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
            Please don&apos;t send medical reports here. Please send scans only on WhatsApp to this
            number. I will delete them after your estimates are done, unless you ask me to keep
            them. I do not share your name with hospitals until you say yes.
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
            {siteConfig.footer.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
