import { useState, useCallback, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import { ProcedureId, siteConfig, buildWhatsAppUrl } from './config/siteConfig';
import { TopUtilityAndHeader } from './components/TopUtilityAndHeader';
import { HeroArbitrageSection } from './components/HeroArbitrageSection';
import { RecoveryTimelineSection } from './components/RecoveryTimelineSection';
import { SampleQuotesSection } from './components/SampleQuotesSection';
import { FiduciaryManifestoSection } from './components/FiduciaryManifestoSection';
import { IntakeDossierSection } from './components/IntakeDossierSection';
import { CandidFaqSection } from './components/CandidFaqSection';
import { EditorialFooter } from './components/EditorialFooter';
import { LegalDocumentModal, type LegalDocumentKey } from './components/LegalDocumentModal';

export default function App() {
  const [selectedProcedure, setSelectedProcedure] = useState<ProcedureId>('knee');
  const [activeDoc, setActiveDoc] = useState<LegalDocumentKey | null>(null);

  const getScrollBehavior = (): ScrollBehavior => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'auto';
    }
    return 'smooth';
  };

  // Ensure hash anchors (e.g., #hospital-quotes) scroll cleanly on fresh page load
  useEffect(() => {
    if (typeof window === 'undefined' || !window.location.hash) return;
    const id = window.location.hash.slice(1);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
    }
  }, []);

  const scrollToIntake = useCallback(() => {
    const target = document.getElementById('request-estimate');
    if (target) {
      target.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
    }
  }, []);

  const handleRequestProcedureQuote = useCallback(
    (procedure: ProcedureId) => {
      setSelectedProcedure(procedure);
      scrollToIntake();
    },
    [scrollToIntake]
  );

  const stickyWhatsappUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.brand.advisorName} at ${siteConfig.brand.name} Bengaluru — I have a question about hospital estimates in Bengaluru.`
  );

  return (
    <div id="top" className="min-h-screen bg-[#FAF9F6] text-[#111827]">
      <TopUtilityAndHeader onRequestEstimateClick={scrollToIntake} />

      <main>
        <HeroArbitrageSection
          selectedProcedure={selectedProcedure}
          onSelectProcedure={setSelectedProcedure}
          onRequestProcedureQuote={handleRequestProcedureQuote}
        />

        {/* Main visual structure: 6-step How It Works journey */}
        <RecoveryTimelineSection />

        <SampleQuotesSection
          selectedProcedure={selectedProcedure}
          onSelectProcedure={setSelectedProcedure}
          onRequestProcedureQuote={handleRequestProcedureQuote}
        />

        <FiduciaryManifestoSection />

        <IntakeDossierSection
          selectedProcedure={selectedProcedure}
          onSelectProcedure={setSelectedProcedure}
          onOpenDocument={setActiveDoc}
        />

        <CandidFaqSection />
      </main>

      <EditorialFooter onOpenDocument={setActiveDoc} />

      {/* Mobile Sticky Bottom Bar (Primary CTA + WhatsApp Link) */}
      <div
        role="region"
        aria-label="Quick actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-t border-[#E5E2DC] px-4 py-2.5 flex items-center gap-2.5"
      >
        <button
          type="button"
          onClick={scrollToIntake}
          className="flex-1 bg-[#14532D] hover:bg-[#0F3F22] text-white text-[13.5px] font-medium py-2.5 px-4 rounded-[6px] transition-colors cursor-pointer whitespace-nowrap"
        >
          {siteConfig.hero.primaryCta}
        </button>
        <a
          href={stickyWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 border border-[#14532D] text-[#14532D] bg-[#FFFFFF] hover:bg-[#ECFDF5] text-[13.5px] font-medium py-2.5 px-3.5 rounded-[6px] transition-colors whitespace-nowrap shrink-0"
        >
          <MessageCircle size={16} strokeWidth={1.75} />
          <span>WhatsApp</span>
        </a>
      </div>

      <LegalDocumentModal
        documentKey={activeDoc}
        onClose={() => setActiveDoc(null)}
      />
    </div>
  );
}
