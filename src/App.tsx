import { useState, useCallback } from 'react';
import { ProcedureId } from './config/siteConfig';
import { TopUtilityAndHeader } from './components/TopUtilityAndHeader';
import { HeroArbitrageSection } from './components/HeroArbitrageSection';
import { SampleQuotesSection } from './components/SampleQuotesSection';
import { FiduciaryManifestoSection } from './components/FiduciaryManifestoSection';
import { RecoveryTimelineSection } from './components/RecoveryTimelineSection';
import { IntakeDossierSection } from './components/IntakeDossierSection';
import { CandidFaqSection } from './components/CandidFaqSection';
import { EditorialFooter } from './components/EditorialFooter';

export default function App() {
  const [selectedProcedure, setSelectedProcedure] = useState<ProcedureId>('knee');

  const scrollToIntake = useCallback(() => {
    const target = document.getElementById('request-estimate');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleRequestProcedureQuote = useCallback(
    (procedure: ProcedureId) => {
      setSelectedProcedure(procedure);
      scrollToIntake();
    },
    [scrollToIntake]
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

        <SampleQuotesSection
          selectedProcedure={selectedProcedure}
          onSelectProcedure={setSelectedProcedure}
          onRequestProcedureQuote={handleRequestProcedureQuote}
        />

        <FiduciaryManifestoSection />

        <RecoveryTimelineSection />

        <IntakeDossierSection
          selectedProcedure={selectedProcedure}
          onSelectProcedure={setSelectedProcedure}
        />

        <CandidFaqSection />
      </main>

      <EditorialFooter />
    </div>
  );
}
