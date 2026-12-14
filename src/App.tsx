/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useRef, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { OverviewSection } from './components/OverviewSection';
import { AriaDemoSection } from './components/AriaDemoSection';
import { KeyboardPlaygroundSection } from './components/KeyboardPlaygroundSection';
import { TabsDemoSection } from './components/TabsDemoSection';
import { ContrastCheckerSection } from './components/ContrastCheckerSection';
import { ChecklistSection } from './components/ChecklistSection';
import { LighthouseSection } from './components/LighthouseSection';
import { BestPracticesSection } from './components/BestPracticesSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';

export default function App() {
  const [announcement, setAnnouncement] = useState<string>('');
  const announceTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (announceTimerRef.current !== null) {
        window.clearTimeout(announceTimerRef.current);
      }
    };
  }, []);

  const announce = useCallback((msg: string) => {
    setAnnouncement('');
    if (announceTimerRef.current !== null) {
      window.clearTimeout(announceTimerRef.current);
    }
    announceTimerRef.current = window.setTimeout(() => {
      setAnnouncement(msg);
    }, 30);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Skip to main content link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-gutter-md focus:py-gutter-sm focus:rounded focus:bg-light-secondary focus:text-light-on-secondary focus:font-label focus:text-label-lg focus:outline-none focus:ring-2 focus:ring-light-primary focus:ring-offset-2"
      >
        Skip to main content
      </a>

      {/* Live region for screen reader announcements */}
      <div id="sr-announcer" className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <Header />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <OverviewSection />
        <AriaDemoSection announce={announce} />
        <KeyboardPlaygroundSection announce={announce} />
        <TabsDemoSection />
        <ContrastCheckerSection announce={announce} />
        <ChecklistSection announce={announce} />
        <LighthouseSection />
        <BestPracticesSection />
        <FaqSection />
      </main>

      <Footer />
    </div>
  );
}
