import { useState } from 'react';

interface ContrastCheckerSectionProps {
  announce: (msg: string) => void;
}

const PRESETS = [
  { label: 'Navy / White', fg: '#131B2E', bg: '#FFFFFF' },
  { label: 'White / Teal', fg: '#FFFFFF', bg: '#005C55' },
  { label: 'Low Contrast', fg: '#64748B', bg: '#FFFFFF' },
];

function normalizeHex(val: string): string | null {
  const clean = val.trim().toUpperCase();
  if (/^#[0-9A-F]{6}$/.test(clean)) return clean;
  return null;
}

function hexToRgb(hex: string): [number, number, number] {
  const num = parseInt(hex.slice(1), 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function relativeLuminance(rgb: [number, number, number]): number {
  const srgb = rgb.map((c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
}

function computeContrastRatio(fgHex: string, bgHex: string): number {
  const l1 = relativeLuminance(hexToRgb(fgHex));
  const l2 = relativeLuminance(hexToRgb(bgHex));
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

export function ContrastCheckerSection({ announce }: ContrastCheckerSectionProps) {
  const [fgInput, setFgInput] = useState<string>('#131B2E');
  const [bgInput, setBgInput] = useState<string>('#FFFFFF');
  const [validFg, setValidFg] = useState<string>('#131B2E');
  const [validBg, setValidBg] = useState<string>('#FFFFFF');

  const fgNormalized = normalizeHex(fgInput);
  const bgNormalized = normalizeHex(bgInput);
  const hasError = !fgNormalized || !bgNormalized;

  const activeFg = fgNormalized ?? validFg;
  const activeBg = bgNormalized ?? validBg;
  const ratio = computeContrastRatio(activeFg, activeBg);

  const checks = [
    { id: 'normal-aa', label: 'Normal AA', thresholdLabel: 'Min 4.5:1', passes: ratio >= 4.5 },
    { id: 'normal-aaa', label: 'Normal AAA', thresholdLabel: 'Min 7.0:1', passes: ratio >= 7.0 },
    { id: 'large-aa', label: 'Large AA', thresholdLabel: 'Min 3.0:1', passes: ratio >= 3.0 },
    { id: 'large-aaa', label: 'Large AAA', thresholdLabel: 'Min 4.5:1', passes: ratio >= 4.5 },
  ];

  function handleFgChange(raw: string) {
    const upper = raw.toUpperCase();
    setFgInput(upper);
    const valid = normalizeHex(upper);
    if (valid) setValidFg(valid);
  }

  function handleBgChange(raw: string) {
    const upper = raw.toUpperCase();
    setBgInput(upper);
    const valid = normalizeHex(upper);
    if (valid) setValidBg(valid);
  }

  function handleSwapColors() {
    const nextFg = bgInput;
    const nextBg = fgInput;
    setFgInput(nextFg);
    setBgInput(nextBg);
    const normFg = normalizeHex(nextFg);
    const normBg = normalizeHex(nextBg);
    if (normFg) setValidFg(normFg);
    if (normBg) setValidBg(normBg);
    announce('Swapped foreground and background colors.');
  }

  function applyPreset(fg: string, bg: string) {
    setFgInput(fg);
    setBgInput(bg);
    setValidFg(fg);
    setValidBg(bg);
  }

  return (
    <section
      id="contrast-checker"
      className="py-section border-b border-light-outline-variant bg-light-surface-container-low"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-wrap items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Color Contrast Checker
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Calculate exact WCAG 2.2 luminance contrast ratios between foreground text and
              background surfaces in real time.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-xs">
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => applyPreset(preset.fg, preset.bg)}
                className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface font-label text-label-sm text-light-on-surface whitespace-nowrap shrink-0 hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          {/* Controls + Ratio Readout */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-gutter-lg p-gutter-lg rounded-md bg-light-surface border border-light-outline-variant">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {/* Foreground Input */}
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="fg-hex-input" className="font-label text-label-lg text-light-on-surface">
                  Foreground Color
                </label>
                <div className="flex items-center gap-gutter-sm">
                  <input
                    id="fg-color-picker"
                    type="color"
                    value={activeFg}
                    onChange={(e) => handleFgChange(e.target.value)}
                    aria-label="Foreground color picker"
                    className="w-11 h-11 p-1 rounded border border-light-outline-variant bg-light-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                  />
                  <input
                    id="fg-hex-input"
                    type="text"
                    value={fgInput}
                    maxLength={7}
                    onChange={(e) => handleFgChange(e.target.value)}
                    aria-describedby="contrast-error"
                    className="flex-1 h-11 px-gutter-md rounded border border-light-outline-variant bg-light-surface font-mono text-mono-md text-light-on-surface uppercase focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-secondary"
                  />
                </div>
              </div>

              {/* Background Input */}
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="bg-hex-input" className="font-label text-label-lg text-light-on-surface">
                  Background Color
                </label>
                <div className="flex items-center gap-gutter-sm">
                  <input
                    id="bg-color-picker"
                    type="color"
                    value={activeBg}
                    onChange={(e) => handleBgChange(e.target.value)}
                    aria-label="Background color picker"
                    className="w-11 h-11 p-1 rounded border border-light-outline-variant bg-light-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                  />
                  <input
                    id="bg-hex-input"
                    type="text"
                    value={bgInput}
                    maxLength={7}
                    onChange={(e) => handleBgChange(e.target.value)}
                    aria-describedby="contrast-error"
                    className="flex-1 h-11 px-gutter-md rounded border border-light-outline-variant bg-light-surface font-mono text-mono-md text-light-on-surface uppercase focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-secondary"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-gutter-md">
              <p id="contrast-error" className="font-body text-body-sm text-light-error min-h-5" aria-live="polite">
                {hasError ? 'Enter a valid 6-digit HEX code (for example, #131B2E).' : ''}
              </p>
              <button
                id="swap-colors-btn"
                type="button"
                onClick={handleSwapColors}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-low font-label text-label-sm text-light-on-surface whitespace-nowrap shrink-0 hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  swap_horiz
                </span>
                <span>Swap Colors</span>
              </button>
            </div>

            {/* Ratio + AA/AAA Grid */}
            <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-md">
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-label text-label-lg text-light-on-surface-variant">
                  Contrast Ratio
                </span>
                <span
                  id="contrast-ratio-value"
                  className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface tabular-nums"
                >
                  {ratio.toFixed(2)} : 1
                </span>
              </div>

              <div className="grid grid-cols-2 gap-gutter-sm">
                {checks.map((check) => (
                  <div
                    key={check.id}
                    className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-gutter-xs"
                  >
                    <div>
                      <p className="font-label text-label-sm text-light-on-surface">
                        {check.label}
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {check.thresholdLabel}
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap shrink-0 ${
                        check.passes
                          ? 'bg-success-container text-on-success-container'
                          : 'bg-light-error-container text-light-on-error-container'
                      }`}
                    >
                      {check.passes ? 'PASS' : 'FAIL'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Live Preview Box */}
          <div
            id="contrast-preview-box"
            className="lg:col-span-6 flex flex-col justify-between p-gutter-xl rounded-md border border-light-outline-variant transition-colors duration-state-change"
            style={{ backgroundColor: activeBg, color: activeFg }}
          >
            <div className="flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm uppercase tracking-wider opacity-80">
                Live Color Preview
              </span>
              <h3 className="font-headline text-headline-md">
                Large Heading Sample (24px)
              </h3>
              <p className="font-body text-body-md max-w-prose">
                Normal body text (16px) requires at least a 4.5:1 contrast ratio for WCAG AA
                compliance, ensuring readability in bright environments and for users with low
                vision.
              </p>
            </div>

            <div className="pt-gutter-lg flex flex-wrap items-center gap-gutter-md">
              <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded border border-current font-label text-label-lg">
                Interactive UI Control
              </span>
              <span id="preview-hex-summary" className="font-mono text-mono-sm opacity-90">
                {activeFg} on {activeBg}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
