export function Footer() {
  return (
    <footer className="border-t border-light-outline-variant bg-light-surface">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span
              className="w-8 h-8 rounded bg-light-primary text-light-on-primary inline-flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <span className="material-symbols-outlined text-title-md">accessibility_new</span>
            </span>
            <span className="font-headline text-title-lg text-light-on-surface">AccessCheck</span>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Interactive web accessibility auditing platform built to WCAG 2.2 AA standards.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-light-on-surface">Quick Navigation</h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-surface-variant">
            <li>
              <a
                href="#overview"
                className="hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded"
              >
                Accessibility Overview
              </a>
            </li>
            <li>
              <a
                href="#aria-demo"
                className="hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded"
              >
                ARIA Labels Demo
              </a>
            </li>
            <li>
              <a
                href="#keyboard-playground"
                className="hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded"
              >
                Keyboard Playground
              </a>
            </li>
            <li>
              <a
                href="#contrast-checker"
                className="hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded"
              >
                Color Contrast Checker
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-light-on-surface">Documentation</h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-surface-variant">
            <li>
              <a
                href="#tabs-demo"
                className="hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded"
              >
                WAI-ARIA Tabs Pattern
              </a>
            </li>
            <li>
              <a
                href="#audit-checklist"
                className="hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded"
              >
                Audit Checklist
              </a>
            </li>
            <li>
              <a
                href="#lighthouse-audit"
                className="hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded"
              >
                Lighthouse Guide
              </a>
            </li>
            <li>
              <a
                href="#best-practices"
                className="hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded"
              >
                Best Practices
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-light-on-surface">
            Accessibility Resources
          </h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-surface-variant">
            <li>
              <a
                href="https://www.w3.org/WAI/standards-guidelines/wcag/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded"
              >
                W3C WCAG 2.2 Specification
              </a>
            </li>
            <li>
              <a
                href="https://www.w3.org/WAI/ARIA/apg/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded"
              >
                ARIA Authoring Practices Guide
              </a>
            </li>
            <li>
              <a
                href="https://developer.mozilla.org/en-US/docs/Web/Accessibility"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded"
              >
                MDN Web Accessibility
              </a>
            </li>
            <li>
              <a
                href="https://webaim.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded"
              >
                WebAIM Resources
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-md flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <p className="font-body text-body-sm text-light-on-surface-variant">
            © 2026 AccessCheck – Web Accessibility Audit Platform. All rights reserved.
          </p>
          <p className="font-label text-label-sm text-light-primary">
            WCAG 2.2 Level AA Target
          </p>
        </div>
      </div>
    </footer>
  );
}
