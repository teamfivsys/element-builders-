/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PortfolioSection } from './components/PortfolioSection';
import { VideoShowcaseSection } from './components/VideoShowcaseSection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { QuickContactDock } from './components/QuickContactDock';

export default function App() {
  const [prefilledScope, setPrefilledScope] = useState('');
  const [prefilledArea, setPrefilledArea] = useState<number | undefined>(undefined);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);

    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const scrollToContact = (scopeText?: string, area?: number) => {
    if (scopeText) {
      setPrefilledScope(scopeText);
      setPrefilledArea(area);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      contactEl.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
        {mapsQuotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}
        <Header onRequestEstimate={() => scrollToContact()} />

        <main className="flex-1">
          <Hero onRequestEstimate={() => scrollToContact()} />
          <PortfolioSection
            onSelectProjectForInquiry={(projectTitle, areaSqFt) =>
              scrollToContact(projectTitle, areaSqFt)
            }
          />
          <VideoShowcaseSection />
          <ServicesSection />
          <ProcessSection />
          <FaqSection />
          <ContactSection
            prefilledScope={prefilledScope}
            prefilledArea={prefilledArea}
          />
        </main>

        <Footer />
        <QuickContactDock />
      </div>
    </MotionConfig>
  );
}
