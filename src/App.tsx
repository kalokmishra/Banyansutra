import { lazy, Suspense, useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { TopUtilityAndHeader } from './components/TopUtilityAndHeader';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { CostSection } from './components/CostSection';
import { FaqSection } from './components/FaqSection';
import { PeopleSection } from './components/PeopleSection';
import { StartSection } from './components/StartSection';
import { EditorialFooter } from './components/EditorialFooter';
import {
  LegalDocumentModal,
  type LegalDocumentKey,
} from './components/LegalDocumentModal';
import { buildWhatsAppLink, siteConfig } from './config/siteConfig';

const AdminApp = lazy(() => import('./admin/AdminApp'));

export default function App() {
  const [activeDoc, setActiveDoc] = useState<LegalDocumentKey | null>(null);
  const [showMobileBar, setShowMobileBar] = useState(false);

  const isAdminRoute =
    typeof window !== 'undefined' && window.location.pathname.startsWith('/admin');

  useEffect(() => {
    if (isAdminRoute) return;
    const heroEl = document.getElementById('top');
    if (!heroEl || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowMobileBar(!entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, [isAdminRoute]);

  if (isAdminRoute) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] flex items-center justify-center p-6 text-[16px]">
            Loading admin…
          </div>
        }
      >
        <AdminApp />
      </Suspense>
    );
  }

  const sendScansUrl = buildWhatsAppLink(siteConfig.whatsappMessages.sendScans);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[var(--green)] focus:text-white focus:rounded-full focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      <TopUtilityAndHeader />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <HowItWorksSection />
        <CostSection />
        <FaqSection />
        <PeopleSection />
        <StartSection onOpenDocument={setActiveDoc} />
      </main>

      <EditorialFooter onOpenDocument={setActiveDoc} />

      {showMobileBar && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[var(--bg)]/95 backdrop-blur-sm border-t border-[var(--sand)] px-5 py-3">
          <a
            href={sendScansUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-[16px] font-medium transition-colors"
          >
            <MessageCircle size={18} strokeWidth={1.9} aria-hidden="true" />
            <span>Send my scans</span>
          </a>
        </div>
      )}

      <LegalDocumentModal
        documentKey={activeDoc}
        onClose={() => setActiveDoc(null)}
      />
    </div>
  );
}
