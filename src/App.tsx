import { lazy, Suspense, useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { TopUtilityAndHeader } from './components/TopUtilityAndHeader';
import { HeroSection } from './components/HeroSection';
import { WhyFamiliesTrustUsSection } from './components/WhyFamiliesTrustUsSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { CostSection } from './components/CostSection';
import { HospitalTrustSection } from './components/HospitalTrustSection';
import { HealingSection } from './components/HealingSection';
import { FaqSection } from './components/FaqSection';
import { MeetAlokSection } from './components/MeetAlokSection';
import { PeopleSection } from './components/PeopleSection';
import { PricingSection } from './components/PricingSection';
import { BeforeYouTravelSection } from './components/BeforeYouTravelSection';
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
  const [includePresence, setIncludePresence] = useState(false);
  const [heroOutOfView, setHeroOutOfView] = useState(false);
  const [pricingInView, setPricingInView] = useState(false);
  const [startInView, setStartInView] = useState(false);

  const isAdminRoute =
    typeof window !== 'undefined' && window.location.pathname.startsWith('/admin');

  useEffect(() => {
    if (isAdminRoute) return;
    if (typeof IntersectionObserver === 'undefined') return;

    const heroEl = document.getElementById('top');
    const pricingEl = document.getElementById('pricing');
    const startEl = document.getElementById('start');

    const heroObserver = heroEl
      ? new IntersectionObserver(
          ([entry]) => {
            setHeroOutOfView(!entry.isIntersecting);
          },
          { threshold: 0.05 }
        )
      : null;

    const pricingObserver = pricingEl
      ? new IntersectionObserver(
          ([entry]) => {
            setPricingInView(entry.isIntersecting);
          },
          { threshold: 0.05 }
        )
      : null;

    const startObserver = startEl
      ? new IntersectionObserver(
          ([entry]) => {
            setStartInView(entry.isIntersecting);
          },
          { threshold: 0.05 }
        )
      : null;

    if (heroEl && heroObserver) heroObserver.observe(heroEl);
    if (pricingEl && pricingObserver) pricingObserver.observe(pricingEl);
    if (startEl && startObserver) startObserver.observe(startEl);

    return () => {
      heroObserver?.disconnect();
      pricingObserver?.disconnect();
      startObserver?.disconnect();
    };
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
  const showMobileBar = heroOutOfView && !pricingInView && !startInView;

  const scrollToStart = () => {
    const startEl = document.getElementById('start');
    startEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectPlanning = () => {
    setIncludePresence(false);
    scrollToStart();
  };

  const handleAddPresence = () => {
    setIncludePresence(true);
    scrollToStart();
  };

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
        <WhyFamiliesTrustUsSection />
        <HowItWorksSection />
        <HospitalTrustSection />
        <HealingSection />
        <CostSection />
        <FaqSection />
        <MeetAlokSection />
        <PeopleSection />
        <PricingSection
          onSelectPlanning={handleSelectPlanning}
          onAddPresence={handleAddPresence}
        />
        <BeforeYouTravelSection />
        <StartSection
          onOpenDocument={setActiveDoc}
          includePresence={includePresence}
          onChangeIncludePresence={setIncludePresence}
        />
      </main>

      <EditorialFooter onOpenDocument={setActiveDoc} />

      {showMobileBar && (
        <div className="md:hidden print:hidden fixed bottom-0 inset-x-0 z-40 bg-[var(--bg)]/95 backdrop-blur-sm border-t border-[var(--sand)] px-5 py-3">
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
