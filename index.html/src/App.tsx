/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Language } from './data/content';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { CredentialsSection } from './components/CredentialsSection';
import { CareGallerySection } from './components/CareGallerySection';
import { AwarenessPostersSection } from './components/AwarenessPostersSection';
import { ChambersSection } from './components/ChambersSection';
import { OnlineAppointmentSection } from './components/OnlineAppointmentSection';
import { ParentFaqSection } from './components/ParentFaqSection';
import { FloatingContactActions } from './components/FloatingContactActions';
import { Footer } from './components/Footer';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [selectedConditionId, setSelectedConditionId] = useState('general');
  const [selectedLocation, setSelectedLocation] = useState<'berhampore' | 'kolkata'>(
    'berhampore'
  );
  const [selectionNonce, setSelectionNonce] = useState(0);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const scrollToAppointment = (
    conditionId = 'general',
    location: 'berhampore' | 'kolkata' = 'berhampore'
  ) => {
    setSelectedConditionId(conditionId);
    setSelectedLocation(location);
    setSelectionNonce((n) => n + 1);
    const el = document.getElementById('appointment');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className={`min-h-screen bg-white text-[#0F172A] ${
        lang === 'bn' ? 'lang-bn' : ''
      }`}
    >
      <Header
        lang={lang}
        onBookClick={() => scrollToAppointment('general', 'berhampore')}
      />

      <main>
        <HeroSection
          lang={lang}
          onLangChange={setLang}
          onBookClick={() => scrollToAppointment('general', 'berhampore')}
        />

        <AboutSection lang={lang} />

        <ExpertiseSection
          lang={lang}
          onBookCondition={(conditionId) =>
            scrollToAppointment(conditionId, 'berhampore')
          }
        />

        <CredentialsSection lang={lang} />

        <CareGallerySection lang={lang} />

        <AwarenessPostersSection lang={lang} />

        <ChambersSection
          lang={lang}
          onBookLocation={(location) => scrollToAppointment('general', location)}
        />

        <OnlineAppointmentSection
          lang={lang}
          preselectedConditionId={selectedConditionId}
          preselectedLocation={selectedLocation}
          selectionNonce={selectionNonce}
        />

        <ParentFaqSection lang={lang} />
      </main>

      <Footer
        lang={lang}
        onBookClick={() => scrollToAppointment('general', 'berhampore')}
      />

      <FloatingContactActions lang={lang} />
    </div>
  );
}
