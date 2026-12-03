import { useCallback, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FdeRoleSection } from './components/FdeRoleSection';
import { OutcomesSection } from './components/OutcomesSection';
import { TestDriveSection } from './components/TestDriveSection';
import { DecisionSimulatorSection } from './components/DecisionSimulatorSection';
import { SyllabusSection } from './components/SyllabusSection';
import { CapstoneSection } from './components/CapstoneSection';
import { CareersSection } from './components/CareersSection';
import { AudienceToolsSection } from './components/AudienceToolsSection';
import { ProgramDetailsSection } from './components/ProgramDetailsSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaFooter } from './components/FinalCtaFooter';
import { LeadModal } from './components/LeadModal';
import { PrintableSyllabusModal } from './components/PrintableSyllabusModal';
import { BATCH_CONFIG } from './data/batchData';
import { trackEvent } from './lib/analytics';

export default function App() {
  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [leadSource, setLeadSource] = useState('hero');
  const [printableSyllabusOpen, setPrintableSyllabusOpen] = useState(false);

  const handleOpenLeadModal = useCallback((source: string) => {
    setLeadSource(source);
    setLeadModalOpen(true);
  }, []);

  const handleDownloadSyllabus = useCallback((location: string) => {
    trackEvent('syllabus_download', {
      location,
      format: BATCH_CONFIG.syllabusPdfUrl ? 'pdf_link' : 'print_friendly',
    });

    if (BATCH_CONFIG.syllabusPdfUrl) {
      const link = document.createElement('a');
      link.href = BATCH_CONFIG.syllabusPdfUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.click();
      return;
    }

    setPrintableSyllabusOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header onOpenLeadModal={handleOpenLeadModal} />

      <main id="main-content" className="no-print">
        <HeroSection onOpenLeadModal={handleOpenLeadModal} />
        <FdeRoleSection />
        <OutcomesSection />
        <TestDriveSection />
        <DecisionSimulatorSection />
        <SyllabusSection onDownloadSyllabus={handleDownloadSyllabus} />
        <CapstoneSection />
        <CareersSection />
        <AudienceToolsSection />
        <ProgramDetailsSection onOpenLeadModal={handleOpenLeadModal} />
        <FaqSection />
      </main>

      <FinalCtaFooter
        onOpenLeadModal={handleOpenLeadModal}
        onDownloadSyllabus={handleDownloadSyllabus}
      />

      <LeadModal
        isOpen={leadModalOpen}
        triggerSource={leadSource}
        onClose={() => setLeadModalOpen(false)}
      />

      <PrintableSyllabusModal
        isOpen={printableSyllabusOpen}
        onClose={() => setPrintableSyllabusOpen(false)}
      />
    </div>
  );
}
