import { useState } from 'react';
import { HERO_IMAGE_URL } from '../data/auditData';

export function HeroSection() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="top" className="border-b border-light-outline-variant bg-light-surface">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl md:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="inline-flex items-center gap-gutter-xs self-start px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container">
            <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
              verified_user
            </span>
            <span className="font-label text-label-sm">
              WCAG 2.2 AA Interactive Audit Platform
            </span>
          </div>

          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            Make the Web Accessible to Everyone.
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            Audit, improve, and build inclusive digital experiences. Test live color contrast,
            practice keyboard-first navigation, inspect ARIA patterns, and track WCAG 2.2
            conformance in one place.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <a
              href="#contrast-checker"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-11 rounded bg-light-primary text-light-on-primary font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change hover:bg-light-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                fact_check
              </span>
              <span>Start Accessibility Audit</span>
            </a>

            <a
              href="#overview"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-11 rounded border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2"
            >
              <span>Explore Guidelines</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-gutter-md">
            {!imageFailed ? (
              <img
                src={HERO_IMAGE_URL}
                alt="Editorial vector illustration showing inclusive web interface cards, a color contrast spectrum meter, keyboard navigation keycaps, and semantic HTML structure blocks"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="w-full h-auto rounded-md object-cover aspect-[4/3]"
              />
            ) : (
              <svg
                viewBox="0 0 800 600"
                role="img"
                aria-label="Editorial vector illustration showing inclusive web interface cards, a color contrast spectrum meter, keyboard navigation keycaps, and semantic HTML structure blocks"
                className="w-full h-auto rounded-md aspect-[4/3] bg-light-surface"
              >
                <rect width="800" height="600" fill="#F8FAFC" />
                <rect x="48" y="48" width="440" height="310" rx="16" fill="#FFFFFF" stroke="#BDC9C6" strokeWidth="2" />
                <rect x="76" y="80" width="160" height="24" rx="6" fill="#005C55" />
                <rect x="76" y="124" width="380" height="16" rx="4" fill="#E8EEF5" />
                <rect x="76" y="152" width="320" height="16" rx="4" fill="#E8EEF5" />
                <rect x="76" y="198" width="176" height="124" rx="12" fill="#E8F3F0" stroke="#005C55" strokeWidth="2" />
                <text x="164" y="254" textAnchor="middle" fill="#003733" fontSize="28" fontWeight="700" fontFamily="sans-serif">AA</text>
                <text x="164" y="286" textAnchor="middle" fill="#005C55" fontSize="16" fontWeight="600" fontFamily="monospace">17.16 : 1</text>
                <rect x="276" y="198" width="184" height="124" rx="12" fill="#DCE1FF" stroke="#1D4ED8" strokeWidth="2" />
                <text x="368" y="254" textAnchor="middle" fill="#002682" fontSize="20" fontWeight="700" fontFamily="monospace">aria-label</text>
                <text x="368" y="286" textAnchor="middle" fill="#1D4ED8" fontSize="14" fontWeight="600" fontFamily="sans-serif">PASS · WCAG 2.2</text>
                <rect x="516" y="88" width="236" height="270" rx="16" fill="#131B2E" />
                <rect x="544" y="120" width="180" height="36" rx="8" fill="#005C55" />
                <text x="634" y="143" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="600" fontFamily="monospace">TAB → FOCUS</text>
                <rect x="544" y="176" width="84" height="48" rx="8" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="3" />
                <text x="586" y="206" textAnchor="middle" fill="#131B2E" fontSize="16" fontWeight="700" fontFamily="monospace">Tab</text>
                <rect x="640" y="176" width="84" height="48" rx="8" fill="#31394D" />
                <text x="682" y="206" textAnchor="middle" fill="#DAE2FD" fontSize="16" fontWeight="700" fontFamily="monospace">Esc</text>
                <rect x="544" y="244" width="180" height="80" rx="10" fill="#171F33" stroke="#80D5CB" strokeWidth="2" />
                <text x="634" y="282" textAnchor="middle" fill="#80D5CB" fontSize="24" fontWeight="700" fontFamily="sans-serif">96 / 100</text>
                <text x="634" y="306" textAnchor="middle" fill="#BDC9C6" fontSize="13" fontFamily="sans-serif">Accessibility Score</text>
                <rect x="48" y="388" width="704" height="164" rx="16" fill="#FFFFFF" stroke="#BDC9C6" strokeWidth="2" />
                <rect x="80" y="424" width="144" height="92" rx="10" fill="#DCFCE7" />
                <text x="152" y="468" textAnchor="middle" fill="#14532D" fontSize="16" fontWeight="700" fontFamily="sans-serif">Perceivable</text>
                <text x="152" y="492" textAnchor="middle" fill="#15803D" fontSize="13" fontWeight="600" fontFamily="sans-serif">4.5:1 Contrast</text>
                <rect x="244" y="424" width="144" height="92" rx="10" fill="#DCE1FF" />
                <text x="316" y="468" textAnchor="middle" fill="#002682" fontSize="16" fontWeight="700" fontFamily="sans-serif">Operable</text>
                <text x="316" y="492" textAnchor="middle" fill="#1D4ED8" fontSize="13" fontWeight="600" fontFamily="sans-serif">Keyboard Nav</text>
                <rect x="408" y="424" width="144" height="92" rx="10" fill="#E8F3F0" />
                <text x="480" y="468" textAnchor="middle" fill="#003733" fontSize="16" fontWeight="700" fontFamily="sans-serif">Understandable</text>
                <text x="480" y="492" textAnchor="middle" fill="#005C55" fontSize="13" fontWeight="600" fontFamily="sans-serif">Clear Labels</text>
                <rect x="572" y="424" width="144" height="92" rx="10" fill="#F1F5F9" />
                <text x="644" y="468" textAnchor="middle" fill="#131B2E" fontSize="16" fontWeight="700" fontFamily="sans-serif">Robust</text>
                <text x="644" y="492" textAnchor="middle" fill="#3E4947" fontSize="13" fontWeight="600" fontFamily="sans-serif">Semantic HTML</text>
              </svg>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
