import { useState } from 'react';
import {
  ALLOWED_BENGALURU_AREAS,
  validateForPublish,
  type AccreditationEntry,
  type BenchmarkCase,
  type SiteContent,
} from '../lib/contentSchema';
import type { AuditEntry, PublishedVersionSummary } from './adminApi';

const inputCls =
  'w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[var(--sand)] bg-[var(--bg)] text-[15px] text-[var(--ink)]';
const labelCls = 'block text-[14px] font-medium text-[var(--ink)] mb-1';

interface TabProps {
  draft: SiteContent;
  onChange: (next: SiteContent) => void;
}

export function AccreditationTab({ draft, onChange }: TabProps) {
  const entries = draft.accreditation.entries;

  const updateEntry = (index: number, patch: Partial<AccreditationEntry>) => {
    const next = entries.map((item, idx) => (idx === index ? { ...item, ...patch } : item));
    onChange({ ...draft, accreditation: { entries: next } });
  };

  const addEntry = () => {
    const nextEntry: AccreditationEntry = {
      id: `hosp-${Date.now()}`,
      displayName: `Hospital ${String.fromCharCode(65 + entries.length)}`,
      accreditor: 'NABH',
      accreditationNumber: '',
      area: 'South Bengaluru',
      dateVerified: '',
      publicListUrl: '',
    };
    onChange({ ...draft, accreditation: { entries: [...entries, nextEntry] } });
  };

  const removeEntry = (index: number) => {
    onChange({
      ...draft,
      accreditation: { entries: entries.filter((_, idx) => idx !== index) },
    });
  };

  return (
    <div className="space-y-5">
      <p className="text-[14.5px] text-[var(--muted)]">
        Use general city areas only (South, North, East, or West Bengaluru). Every entry requires a verified date before publishing.
      </p>

      {entries.map((entry, idx) => (
        <div
          key={entry.id}
          className="rounded-[16px] border border-[var(--sand)] p-5 space-y-4 bg-[var(--bg)]/50"
        >
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-serif text-[19px] font-medium text-[var(--green)]">
              Partner hospital {idx + 1}
            </h3>
            <button
              type="button"
              onClick={() => removeEntry(idx)}
              className="min-h-[44px] px-3 text-[13.5px] text-[var(--accent-hover)] underline cursor-pointer"
            >
              Remove
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={`acc-name-${idx}`} className={labelCls}>Display name (or Hospital A/B/C)</label>
              <input
                id={`acc-name-${idx}`}
                type="text"
                value={entry.displayName}
                onChange={(e) => updateEntry(idx, { displayName: e.target.value })}
                className={inputCls}
              />
            </div>

            <div>
              <label htmlFor={`acc-body-${idx}`} className={labelCls}>Accreditor</label>
              <select
                id={`acc-body-${idx}`}
                value={entry.accreditor}
                onChange={(e) => updateEntry(idx, { accreditor: e.target.value as 'NABH' | 'JCI' })}
                className={inputCls}
              >
                <option value="NABH">NABH</option>
                <option value="JCI">JCI</option>
              </select>
            </div>

            <div>
              <label htmlFor={`acc-num-${idx}`} className={labelCls}>Accreditation number (optional)</label>
              <input
                id={`acc-num-${idx}`}
                type="text"
                value={entry.accreditationNumber ?? ''}
                onChange={(e) => updateEntry(idx, { accreditationNumber: e.target.value })}
                className={`${inputCls} font-mono`}
              />
            </div>

            <div>
              <label htmlFor={`acc-area-${idx}`} className={labelCls}>Area of Bengaluru</label>
              <select
                id={`acc-area-${idx}`}
                value={entry.area}
                onChange={(e) =>
                  updateEntry(idx, { area: e.target.value as AccreditationEntry['area'] })
                }
                className={inputCls}
              >
                {ALLOWED_BENGALURU_AREAS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`acc-date-${idx}`} className={labelCls}>Date verified (YYYY-MM-DD)</label>
              <input
                id={`acc-date-${idx}`}
                type="date"
                value={/^\d{4}-\d{2}-\d{2}$/.test(entry.dateVerified) ? entry.dateVerified : ''}
                onChange={(e) => updateEntry(idx, { dateVerified: e.target.value })}
                className={inputCls}
              />
            </div>

            <div>
              <label htmlFor={`acc-url-${idx}`} className={labelCls}>Public list link</label>
              <input
                id={`acc-url-${idx}`}
                type="url"
                value={entry.publicListUrl}
                onChange={(e) => updateEntry(idx, { publicListUrl: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={addEntry}
        className="min-h-[44px] px-5 py-2 rounded-full bg-[var(--green)] hover:bg-[var(--green-hover)] text-white text-[14.5px] font-medium cursor-pointer"
      >
        Add partner hospital
      </button>
    </div>
  );
}

export function BenchmarkDetailsTab({ draft, onChange }: TabProps) {
  const cases = draft.benchmarkDetails.cases;

  const updateCase = (index: number, patch: Partial<BenchmarkCase>) => {
    const next = cases.map((item, idx) => (idx === index ? { ...item, ...patch } : item));
    onChange({ ...draft, benchmarkDetails: { cases: next } });
  };

  const addCase = () => {
    if (cases.length >= 3) return;
    onChange({
      ...draft,
      benchmarkDetails: {
        cases: [
          ...cases,
          {
            id: `case-${Date.now()}`,
            label: `Option ${String.fromCharCode(65 + cases.length)}`,
            hospitalAndSurgeonFeeUsd: null,
            implantAndProtocol: '',
            inpatientNights: '',
            exclusions: '',
          },
        ],
      },
    });
  };

  const removeCase = (index: number) => {
    onChange({
      ...draft,
      benchmarkDetails: { cases: cases.filter((_, idx) => idx !== index) },
    });
  };

  return (
    <div className="space-y-5">
      <p className="text-[14.5px] text-[var(--muted)]">
        Up to three benchmark cases shown inside &quot;See the details&quot;. Do not enter surgeon years of experience or personal credentials.
      </p>

      {cases.map((item, idx) => (
        <div
          key={item.id}
          className="rounded-[16px] border border-[var(--sand)] p-5 space-y-4 bg-[var(--bg)]/50"
        >
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-serif text-[19px] font-medium text-[var(--green)]">
              Benchmark case {idx + 1}
            </h3>
            <button
              type="button"
              onClick={() => removeCase(idx)}
              className="min-h-[44px] px-3 text-[13.5px] text-[var(--accent-hover)] underline cursor-pointer"
            >
              Remove
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={`bench-label-${idx}`} className={labelCls}>Case label</label>
              <input
                id={`bench-label-${idx}`}
                type="text"
                value={item.label}
                onChange={(e) => updateCase(idx, { label: e.target.value })}
                className={inputCls}
              />
            </div>

            <div>
              <label htmlFor={`bench-fee-${idx}`} className={labelCls}>Hospital and surgeon fee ($ USD)</label>
              <input
                id={`bench-fee-${idx}`}
                type="number"
                step={1}
                value={item.hospitalAndSurgeonFeeUsd ?? ''}
                onChange={(e) => {
                  const raw = e.target.value.trim();
                  updateCase(idx, {
                    hospitalAndSurgeonFeeUsd: raw ? Number(raw) : null,
                  });
                }}
                className={`${inputCls} font-mono`}
              />
            </div>

            <div>
              <label htmlFor={`bench-nights-${idx}`} className={labelCls}>Inpatient nights</label>
              <input
                id={`bench-nights-${idx}`}
                type="text"
                value={item.inpatientNights}
                onChange={(e) => updateCase(idx, { inpatientNights: e.target.value })}
                className={inputCls}
              />
            </div>

            <div>
              <label htmlFor={`bench-implant-${idx}`} className={labelCls}>Implant and protocol</label>
              <input
                id={`bench-implant-${idx}`}
                type="text"
                value={item.implantAndProtocol}
                onChange={(e) => updateCase(idx, { implantAndProtocol: e.target.value })}
                className={inputCls}
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor={`bench-excl-${idx}`} className={labelCls}>Exclusions</label>
              <textarea
                id={`bench-excl-${idx}`}
                rows={2}
                value={item.exclusions}
                onChange={(e) => updateCase(idx, { exclusions: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>
        </div>
      ))}

      {cases.length < 3 && (
        <button
          type="button"
          onClick={addCase}
          className="min-h-[44px] px-5 py-2 rounded-full bg-[var(--green)] hover:bg-[var(--green-hover)] text-white text-[14.5px] font-medium cursor-pointer"
        >
          Add benchmark case
        </button>
      )}
    </div>
  );
}

export function FaqTab({ draft, onChange }: TabProps) {
  const { faq } = draft;

  return (
    <div className="space-y-5">
      <p className="text-[14.5px] text-[var(--muted)]">
        Saving FAQ changes requires a fresh 6-digit authenticator code. Answers are capped at 600 characters.
      </p>

      <div className="max-w-[260px]">
        <label htmlFor="faq-reviewed" className={labelCls}>Section last reviewed (YYYY-MM-DD)</label>
        <input
          id="faq-reviewed"
          type="date"
          value={/^\d{4}-\d{2}-\d{2}$/.test(faq.lastReviewed) ? faq.lastReviewed : ''}
          onChange={(e) => onChange({ ...draft, faq: { ...faq, lastReviewed: e.target.value } })}
          className={inputCls}
        />
      </div>

      {faq.items.map((item, idx) => (
        <div
          key={item.id}
          className="rounded-[16px] border border-[var(--sand)] p-5 space-y-3 bg-[var(--bg)]/50"
        >
          <div>
            <label htmlFor={`faq-q-${idx}`} className={labelCls}>Question {idx + 1}</label>
            <input
              id={`faq-q-${idx}`}
              type="text"
              value={item.question}
              onChange={(e) => {
                const items = faq.items.map((f, i) =>
                  i === idx ? { ...f, question: e.target.value } : f
                );
                onChange({ ...draft, faq: { ...faq, items } });
              }}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor={`faq-a-${idx}`} className={labelCls}>Answer ({item.answer.length}/600)</label>
            <textarea
              id={`faq-a-${idx}`}
              rows={3}
              maxLength={600}
              value={item.answer}
              onChange={(e) => {
                const items = faq.items.map((f, i) =>
                  i === idx ? { ...f, answer: e.target.value } : f
                );
                onChange({ ...draft, faq: { ...faq, items } });
              }}
              className={inputCls}
            />
          </div>
          <div className="max-w-[240px]">
            <label htmlFor={`faq-d-${idx}`} className={labelCls}>Item last reviewed</label>
            <input
              id={`faq-d-${idx}`}
              type="date"
              value={/^\d{4}-\d{2}-\d{2}$/.test(item.lastReviewed) ? item.lastReviewed : ''}
              onChange={(e) => {
                const items = faq.items.map((f, i) =>
                  i === idx ? { ...f, lastReviewed: e.target.value } : f
                );
                onChange({ ...draft, faq: { ...faq, items } });
              }}
              className={inputCls}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

interface PublishTabProps {
  draft: SiteContent;
  published: SiteContent;
  history: PublishedVersionSummary[];
  auditLog: AuditEntry[];
  onPublish: (totp: string) => Promise<void>;
  onRevert: (versionId: string, totp: string) => Promise<void>;
  busy: boolean;
}

const DIFF_SECTIONS: Array<keyof SiteContent> = [
  'cost',
  'accreditation',
  'benchmarkDetails',
  'faq',
  'advisor',
  'ownerNote',
  'hero',
  'contact',
  'photos',
];

export function PublishTab({
  draft,
  published,
  history,
  auditLog,
  onPublish,
  onRevert,
  busy,
}: PublishTabProps) {
  const [totp, setTotp] = useState('');
  const [confirmMode, setConfirmMode] = useState<'none' | 'publish' | string>('none');

  const changedSections = DIFF_SECTIONS.filter(
    (key) => JSON.stringify(draft[key]) !== JSON.stringify(published[key])
  );
  const publishCheck = validateForPublish(draft);

  return (
    <div className="space-y-8">
      <div className="rounded-[16px] border border-[var(--sand)] p-5 space-y-4 bg-[var(--bg)]/60">
        <h3 className="font-serif text-[20px] font-medium text-[var(--green)]">
          Draft vs. Published
        </h3>

        {changedSections.length > 0 ? (
          <p className="text-[15px] text-[var(--ink)]">
            Changed sections:{' '}
            <span className="font-mono text-[var(--green)]">{changedSections.join(', ')}</span>
          </p>
        ) : (
          <p className="text-[15px] text-[var(--muted)]">Draft matches the published site.</p>
        )}

        {!publishCheck.valid && (
          <ul className="text-[14px] text-[var(--accent-hover)] list-disc pl-5 space-y-1">
            {publishCheck.errors.map((err) => (
              <li key={err}>{err}</li>
            ))}
          </ul>
        )}

        <div className="max-w-[260px]">
          <label htmlFor="publish-totp" className={labelCls}>
            Fresh 6-digit authenticator code
          </label>
          <input
            id="publish-totp"
            type="text"
            inputMode="numeric"
            value={totp}
            onChange={(e) => setTotp(e.target.value)}
            className={`${inputCls} font-mono`}
          />
        </div>

        {confirmMode === 'publish' ? (
          <div className="rounded-[12px] border border-[var(--sand)] bg-white p-4 space-y-3">
            <p className="text-[15px] font-medium text-[var(--ink)]">
              Publish these changes to the live site? The site will rebuild in about a minute.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                disabled={busy}
                onClick={async () => {
                  await onPublish(totp);
                  setConfirmMode('none');
                  setTotp('');
                }}
                className="min-h-[44px] px-5 py-2 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-[14.5px] font-medium cursor-pointer"
              >
                {busy ? 'Publishing…' : 'Confirm publish'}
              </button>
              <button
                type="button"
                onClick={() => setConfirmMode('none')}
                className="min-h-[44px] px-4 py-2 rounded-full border border-[var(--sand)] bg-white text-[14px] cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            disabled={!publishCheck.valid || busy}
            onClick={() => setConfirmMode('publish')}
            className="min-h-[48px] px-6 py-2.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-50 text-white text-[15px] font-medium cursor-pointer"
          >
            Publish to live site
          </button>
        )}
      </div>

      <div className="space-y-3">
        <h3 className="font-serif text-[20px] font-medium text-[var(--green)]">
          Last 10 published versions
        </h3>
        {history.length === 0 ? (
          <p className="text-[14.5px] text-[var(--muted)]">No published versions recorded yet.</p>
        ) : (
          <ul className="divide-y divide-[var(--sand)] rounded-[16px] border border-[var(--sand)] bg-white overflow-hidden">
            {history.map((v) => (
              <li key={v.versionId} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-[14px]">
                  <p className="font-mono text-[var(--ink)]">{v.versionId}</p>
                  <p className="text-[var(--muted)]">
                    {v.publishedAt} · {v.changedKeys.join(', ') || 'initial'}
                  </p>
                </div>
                {confirmMode === v.versionId ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[13px] text-[var(--ink)]">
                      Publish these changes to the live site? The site will rebuild in about a minute.
                    </span>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={async () => {
                        await onRevert(v.versionId, totp);
                        setConfirmMode('none');
                        setTotp('');
                      }}
                      className="min-h-[44px] px-4 py-1.5 rounded-full bg-[var(--green)] text-white text-[13.5px] cursor-pointer"
                    >
                      Confirm revert
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmMode('none')}
                      className="min-h-[44px] px-3 py-1.5 text-[13.5px] underline cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmMode(v.versionId)}
                    className="min-h-[44px] px-4 py-1.5 rounded-full border border-[var(--sand)] text-[14px] text-[var(--green)] hover:bg-[var(--sand)]/30 cursor-pointer shrink-0"
                  >
                    Revert
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="space-y-3">
        <h3 className="font-serif text-[20px] font-medium text-[var(--green)]">
          Audit log (last 100 entries, IP retained 90 days)
        </h3>
        <div className="overflow-x-auto rounded-[16px] border border-[var(--sand)] bg-white">
          <table className="w-full text-left text-[13.5px]">
            <thead className="bg-[var(--bg)] border-b border-[var(--sand)] text-[var(--muted)]">
              <tr>
                <th className="py-2.5 px-3 font-medium">Timestamp</th>
                <th className="py-2.5 px-3 font-medium">Action</th>
                <th className="py-2.5 px-3 font-medium">Factor</th>
                <th className="py-2.5 px-3 font-medium">IP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--sand)]">
              {auditLog.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-4 px-3 text-[var(--muted)]">
                    No audit events yet.
                  </td>
                </tr>
              ) : (
                auditLog.map((entry, idx) => (
                  <tr key={`${entry.timestamp}-${idx}`}>
                    <td className="py-2 px-3 font-mono whitespace-nowrap">{entry.timestamp}</td>
                    <td className="py-2 px-3">
                      {entry.action}
                      {entry.detail ? ` (${entry.detail})` : ''}
                    </td>
                    <td className="py-2 px-3 font-mono">{entry.factor}</td>
                    <td className="py-2 px-3 font-mono">{entry.ip}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
