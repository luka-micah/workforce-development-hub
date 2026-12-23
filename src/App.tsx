/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { AboutMeSection } from './components/AboutMeSection';
import { ApproachSection } from './components/ApproachSection';
import { CommitmentContactSection } from './components/CommitmentContactSection';
import { Footer } from './components/Footer';
import { FoundationSection } from './components/FoundationSection';
import { HeroSection } from './components/HeroSection';
import { ImpactSection } from './components/ImpactSection';
import { Navbar } from './components/Navbar';
import { ProgrammesSection } from './components/ProgrammesSection';
import { FLAGSHIP_PROGRAMMES, type ProgrammeId } from './data/brochureContent';

function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function App() {
  const [selectedInterest, setSelectedInterest] = useState('General Partnership');

  const handlePartnerClick = useCallback(() => {
    scrollToSection('contact');
  }, []);

  const handleExploreProgrammes = useCallback(() => {
    scrollToSection('programmes');
  }, []);

  const handleEnquireProgramme = useCallback((programmeId: ProgrammeId) => {
    const match = FLAGSHIP_PROGRAMMES.find((item) => item.id === programmeId);
    if (match) {
      setSelectedInterest(match.inquiryLabel);
    }
    scrollToSection('contact');
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#0E2949]">
      <Navbar onPartnerClick={handlePartnerClick} />

      <main>
        <HeroSection onExploreProgrammes={handleExploreProgrammes} />
        <AboutMeSection />
        <ApproachSection />
        <FoundationSection />
        <ProgrammesSection onEnquireProgramme={handleEnquireProgramme} />
        <ImpactSection />
        <CommitmentContactSection
          selectedProgrammeInterest={selectedInterest}
          onProgrammeInterestChange={setSelectedInterest}
        />
      </main>

      <Footer />
    </div>
  );
}
