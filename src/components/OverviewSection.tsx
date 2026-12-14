import { POUR_PRINCIPLES, WCAG_LEVELS } from '../data/auditData';

export function OverviewSection() {
  return (
    <section
      id="overview"
      className="py-section border-b border-light-outline-variant bg-light-surface-container-low"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-3xl">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Accessibility Overview &amp; WCAG 2.2
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Web accessibility (often abbreviated as <strong>a11y</strong>) ensures that websites,
            tools, and applications are usable by people with visual, auditory, motor, or cognitive
            disabilities. The Web Content Accessibility Guidelines (WCAG) organize these
            requirements around four foundational POUR principles.
          </p>
        </div>

        {/* 4 POUR Principles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {POUR_PRINCIPLES.map((principle) => {
            const isPrimary = principle.accent === 'primary';
            return (
              <article
                key={principle.id}
                className="h-full flex flex-col gap-gutter-md p-gutter-lg rounded-md bg-light-surface border border-light-outline-variant"
              >
                <header className="flex items-start justify-between gap-gutter-md">
                  <div>
                    <h3 className="font-title text-title-lg text-light-on-surface">
                      {principle.title}
                    </h3>
                    <p
                      className={`font-label text-label-sm ${
                        isPrimary ? 'text-light-primary' : 'text-light-secondary'
                      }`}
                    >
                      {principle.label}
                    </p>
                  </div>
                  <span
                    className={`w-10 h-10 rounded inline-flex items-center justify-center shrink-0 ${
                      isPrimary
                        ? 'bg-light-primary-container text-light-primary'
                        : 'bg-light-secondary-container text-light-secondary'
                    }`}
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-title-lg">
                      {principle.icon}
                    </span>
                  </span>
                </header>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {principle.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* WCAG Levels A, AA, AAA */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {WCAG_LEVELS.map((level) => {
            const isPrimary = level.variant === 'primary';
            const badgeClass =
              level.variant === 'primary'
                ? 'bg-light-primary-container text-light-on-primary-container'
                : level.variant === 'secondary'
                  ? 'bg-light-secondary-container text-light-on-secondary-container'
                  : 'bg-light-surface-container text-light-on-surface-variant';

            return (
              <div
                key={level.id}
                className={`h-full flex flex-col gap-gutter-sm p-gutter-lg rounded-md bg-light-surface ${
                  isPrimary
                    ? 'border-2 border-light-primary'
                    : 'border border-light-outline-variant'
                }`}
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <h3 className="font-title text-title-lg text-light-on-surface">{level.title}</h3>
                  <span
                    role={isPrimary ? 'status' : undefined}
                    className={`inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap shrink-0 ${badgeClass}`}
                  >
                    <span>{level.badge}</span>
                  </span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {level.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
