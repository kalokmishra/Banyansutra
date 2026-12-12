import { useCallback, useEffect, useMemo, useState } from 'react';
import { BanyanSutraLogoMark } from '../components/BanyanSutraIcons';
import type { SiteContent } from '../lib/contentSchema';
import { AdminLogin } from './AdminLogin';
import {
  checkSession,
  fetchAdminContent,
  logoutAdmin,
  logoutAllAdmin,
  publishAdminDraft,
  revertAdminVersion,
  saveAdminDraft,
  type AuditEntry,
  type PublishedVersionSummary,
} from './adminApi';
import { ContactTab, CostTab, OwnerNoteTab, PhotosTab } from './AdminTabsPrimary';
import {
  AccreditationTab,
  BenchmarkDetailsTab,
  FaqTab,
  PublishTab,
} from './AdminTabsSecondary';

type TabKey =
  | 'cost'
  | 'contact'
  | 'photos'
  | 'ownerNote'
  | 'accreditation'
  | 'benchmark'
  | 'faq'
  | 'publish';

const TABS: Array<{ key: TabKey; label: string }> = [
  { key: 'cost', label: 'Cost figures' },
  { key: 'contact', label: 'Contact & brand' },
  { key: 'photos', label: 'Photos' },
  { key: 'ownerNote', label: 'Owner note' },
  { key: 'accreditation', label: 'Accreditation' },
  { key: 'benchmark', label: 'Benchmark details' },
  { key: 'faq', label: 'FAQ' },
  { key: 'publish', label: 'Publish & history' },
];

export default function AdminApp() {
  const [authState, setAuthState] = useState<'loading' | 'unauthenticated' | 'authenticated'>('loading');
  const [recoveryRemaining, setRecoveryRemaining] = useState<number>(10);
  const [activeTab, setActiveTab] = useState<TabKey>('cost');

  const [draft, setDraft] = useState<SiteContent | null>(null);
  const [savedDraft, setSavedDraft] = useState<SiteContent | null>(null);
  const [published, setPublished] = useState<SiteContent | null>(null);
  const [history, setHistory] = useState<PublishedVersionSummary[]>([]);
  const [auditLog, setAuditLog] = useState<AuditEntry[]>([]);

  const [saveTotp, setSaveTotp] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [busy, setBusy] = useState(false);

  // Inject <meta name="robots" content="noindex"> while on /admin
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  const loadContent = useCallback(async () => {
    const res = await fetchAdminContent();
    if (res.status === 401) {
      setAuthState('unauthenticated');
      return;
    }
    if (res.ok && res.data.draft) {
      setDraft(res.data.draft);
      setSavedDraft(res.data.draft);
      setPublished(res.data.published);
      setHistory(res.data.history ?? []);
      setAuditLog(res.data.auditLog ?? []);
      setRecoveryRemaining(res.data.recoveryCodesRemaining ?? 0);
    } else {
      setErrorMessage(res.data.error || 'Could not load admin content.');
    }
  }, []);

  useEffect(() => {
    checkSession()
      .then((res) => {
        if (res.ok && res.data.authenticated) {
          setRecoveryRemaining(res.data.recoveryCodesRemaining ?? 0);
          setAuthState('authenticated');
          return loadContent();
        }
        setAuthState('unauthenticated');
      })
      .catch(() => setAuthState('unauthenticated'));
  }, [loadContent]);

  const hasUnsavedChanges = useMemo(() => {
    if (!draft || !savedDraft) return false;
    return JSON.stringify(draft) !== JSON.stringify(savedDraft);
  }, [draft, savedDraft]);

  const needsTotpToSave = useMemo(() => {
    if (!draft || !savedDraft) return false;
    return (
      draft.contact.whatsappNumber !== savedDraft.contact.whatsappNumber ||
      JSON.stringify(draft.photos.advisor) !== JSON.stringify(savedDraft.photos.advisor) ||
      JSON.stringify(draft.faq) !== JSON.stringify(savedDraft.faq)
    );
  }, [draft, savedDraft]);

  const handleSaveDraft = async () => {
    if (!draft) return;
    setBusy(true);
    setErrorMessage('');
    setStatusMessage('');
    try {
      const res = await saveAdminDraft(draft, saveTotp);
      if (res.status === 401) {
        setAuthState('unauthenticated');
        return;
      }
      if (!res.ok || !res.data.draft) {
        setErrorMessage(
          res.data.details?.join(' • ') || res.data.error || 'Could not save draft.'
        );
      } else {
        setDraft(res.data.draft);
        setSavedDraft(res.data.draft);
        setSaveTotp('');
        setStatusMessage('Draft saved.');
        await loadContent();
      }
    } finally {
      setBusy(false);
    }
  };

  const handlePublish = async (totp: string) => {
    setBusy(true);
    setErrorMessage('');
    setStatusMessage('');
    try {
      const res = await publishAdminDraft(totp);
      if (res.status === 401) {
        setAuthState('unauthenticated');
        return;
      }
      if (!res.ok) {
        setErrorMessage(res.data.details?.join(' • ') || res.data.error || 'Publish failed.');
      } else {
        setStatusMessage(
          res.data.deployTriggered
            ? 'Published. Rebuild triggered on Vercel (takes about a minute).'
            : 'Published to store.'
        );
        await loadContent();
      }
    } finally {
      setBusy(false);
    }
  };

  const handleRevert = async (versionId: string, totp: string) => {
    setBusy(true);
    setErrorMessage('');
    setStatusMessage('');
    try {
      const res = await revertAdminVersion(versionId, totp);
      if (res.status === 401) {
        setAuthState('unauthenticated');
        return;
      }
      if (!res.ok) {
        setErrorMessage(res.data.error || 'Revert failed.');
      } else {
        setStatusMessage('Reverted and triggered rebuild.');
        await loadContent();
      }
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    await logoutAdmin();
    setAuthState('unauthenticated');
    setDraft(null);
  };

  const handleLogoutAll = async () => {
    await logoutAllAdmin();
    setAuthState('unauthenticated');
    setDraft(null);
  };

  if (authState === 'loading') {
    return (
      <main className="min-h-screen bg-[var(--bg)] flex items-center justify-center p-6 text-[16px]">
        Checking session…
      </main>
    );
  }

  if (authState === 'unauthenticated') {
    return (
      <AdminLogin
        onSignedIn={(remaining) => {
          setRecoveryRemaining(remaining);
          setAuthState('authenticated');
          loadContent();
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <header className="sticky top-0 z-30 bg-[var(--bg)]/95 backdrop-blur-sm border-b border-[var(--sand)]">
        <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <BanyanSutraLogoMark className="w-8 h-8 shrink-0" />
            <h1 className="font-serif text-[22px] font-medium text-[var(--green)]">
              BanyanSutra Admin
            </h1>
            {hasUnsavedChanges && (
              <span className="px-2.5 py-0.5 rounded-full bg-[var(--sand)] text-[12.5px] font-medium text-[var(--ink)]">
                Unsaved changes
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleLogout}
              className="min-h-[44px] px-4 py-1.5 rounded-full border border-[var(--sand)] bg-white text-[14px] cursor-pointer"
            >
              Sign out
            </button>
            <button
              type="button"
              onClick={handleLogoutAll}
              className="min-h-[44px] px-4 py-1.5 rounded-full border border-[var(--sand)] bg-white text-[14px] text-[var(--accent-hover)] cursor-pointer"
            >
              Sign out all sessions
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1120px] mx-auto px-4 md:px-8 py-6 space-y-6">
        {recoveryRemaining < 3 && (
          <div
            role="alert"
            className="rounded-[16px] border border-[var(--accent)] bg-white p-4 text-[14.5px] text-[var(--accent-hover)] font-medium"
          >
            Warning: Only {recoveryRemaining} recovery code(s) remain. Generate fresh recovery codes soon.
          </div>
        )}

        <div aria-live="polite" className="space-y-1">
          {errorMessage && (
            <p role="alert" className="text-[14.5px] font-medium text-[var(--accent-hover)]">
              {errorMessage}
            </p>
          )}
          {statusMessage && (
            <p className="text-[14.5px] font-medium text-[var(--green)]">{statusMessage}</p>
          )}
        </div>

        <div
          role="tablist"
          aria-label="Admin sections"
          className="flex flex-wrap gap-2 border-b border-[var(--sand)] pb-4"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.key)}
                className={`min-h-[44px] px-4 py-2 rounded-full text-[14px] font-medium cursor-pointer transition-colors ${
                  active
                    ? 'bg-[var(--green)] text-white'
                    : 'bg-white border border-[var(--sand)] text-[var(--ink)] hover:bg-[var(--sand)]/35'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {draft && published && (
          <div className="rounded-[20px] border border-[var(--sand)] bg-white p-5 sm:p-7 space-y-6">
            {activeTab === 'cost' && <CostTab draft={draft} onChange={setDraft} />}
            {activeTab === 'contact' && <ContactTab draft={draft} onChange={setDraft} />}
            {activeTab === 'photos' && <PhotosTab draft={draft} onChange={setDraft} />}
            {activeTab === 'ownerNote' && <OwnerNoteTab draft={draft} onChange={setDraft} />}
            {activeTab === 'accreditation' && (
              <AccreditationTab draft={draft} onChange={setDraft} />
            )}
            {activeTab === 'benchmark' && (
              <BenchmarkDetailsTab draft={draft} onChange={setDraft} />
            )}
            {activeTab === 'faq' && <FaqTab draft={draft} onChange={setDraft} />}
            {activeTab === 'publish' && (
              <PublishTab
                draft={draft}
                published={published}
                history={history}
                auditLog={auditLog}
                onPublish={handlePublish}
                onRevert={handleRevert}
                busy={busy}
              />
            )}

            {activeTab !== 'publish' && (
              <div className="pt-5 border-t border-[var(--sand)] flex flex-col sm:flex-row sm:items-end gap-4">
                {needsTotpToSave && (
                  <div className="max-w-[260px]">
                    <label
                      htmlFor="save-sensitive-totp"
                      className="block text-[13.5px] font-medium text-[var(--ink)] mb-1"
                    >
                      Fresh 6-digit code (sensitive change)
                    </label>
                    <input
                      id="save-sensitive-totp"
                      type="text"
                      inputMode="numeric"
                      value={saveTotp}
                      onChange={(e) => setSaveTotp(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[var(--sand)] bg-[var(--bg)] font-mono text-[15px]"
                    />
                  </div>
                )}

                <button
                  type="button"
                  disabled={busy || !hasUnsavedChanges}
                  onClick={handleSaveDraft}
                  className="min-h-[48px] px-6 py-2.5 rounded-full bg-[var(--green)] hover:bg-[var(--green-hover)] disabled:opacity-50 text-white text-[15px] font-medium cursor-pointer"
                >
                  {busy ? 'Saving…' : 'Save draft'}
                </button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
