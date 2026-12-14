import { LIGHTHOUSE_CHECKS } from '../data/auditData';

export function LighthouseSection() {
  return (
    <section
      id="lighthouse-audit"
      className="py-section border-b border-light-outline-variant bg-light-surface-container-low"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Lighthouse Accessibility Audit
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Google Lighthouse is built directly into Chrome DevTools to run automated
              accessibility checks and surface concrete DOM fixes.
            </p>
          </div>
          <span
            role="note"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-warning-container text-on-warning-container font-label text-label-sm whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
              info
            </span>
            <span>Sample Report — Demonstration Data</span>
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* Illustrative Report */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg p-gutter-lg rounded-md bg-light-surface border border-light-outline-variant">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
              <div className="flex items-center gap-gutter-md">
                <div className="w-16 h-16 rounded-full border-4 border-success bg-success-container text-on-success-container flex items-center justify-center font-headline text-headline-md tabular-nums shrink-0">
                  96
                </div>
                <div>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    Sample Accessibility Score
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Illustrative demonstration data for a production SaaS page
                  </p>
                </div>
              </div>
              <span className="px-gutter-sm py-gutter-xs rounded bg-light-surface-container font-mono text-mono-sm text-light-on-surface-variant whitespace-nowrap shrink-0">
                Demo Audit
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              {LIGHTHOUSE_CHECKS.map((check) => (
                <div
                  key={check.label}
                  className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-gutter-sm"
                >
                  <span className="font-body text-body-sm text-light-on-surface">
                    {check.label}
                  </span>
                  <span
                    className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap shrink-0 ${
                      check.variant === 'pass'
                        ? 'bg-success-container text-on-success-container'
                        : 'bg-warning-container text-on-warning-container'
                    }`}
                  >
                    {check.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Step-by-step Chrome DevTools instructions */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-md p-gutter-lg rounded-md bg-light-surface border border-light-outline-variant">
            <h3 className="font-title text-title-lg text-light-on-surface">
              How to Run a Real Lighthouse Audit
            </h3>
            <ol className="flex flex-col gap-gutter-md list-decimal list-inside font-body text-body-sm text-light-on-surface-variant">
              <li>
                <strong className="text-light-on-surface">Open Chrome DevTools:</strong> Right-click
                anywhere on your page and choose <em>Inspect</em> (or press{' '}
                <code className="font-mono text-mono-sm">Ctrl+Shift+I</code> /{' '}
                <code className="font-mono text-mono-sm">Cmd+Option+I</code>).
              </li>
              <li>
                <strong className="text-light-on-surface">Select Lighthouse:</strong> Open the{' '}
                <em>Lighthouse</em> tab in the DevTools panel.
              </li>
              <li>
                <strong className="text-light-on-surface">Configure Categories:</strong> Check{' '}
                <em>Accessibility</em> and choose either Mobile or Desktop device emulation.
              </li>
              <li>
                <strong className="text-light-on-surface">Analyze Page Load:</strong> Click{' '}
                <em>Analyze page load</em> to generate a live score and inspect flagged DOM nodes.
              </li>
              <li>
                <strong className="text-light-on-surface">Verify Manually:</strong> Pair automated
                scores with keyboard-only testing, as Lighthouse cannot verify logical tab order or
                meaningful alt phrasing.
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
