import { BEST_PRACTICES } from '../data/auditData';

export function BestPracticesSection() {
  return (
    <section id="best-practices" className="py-section border-b border-light-outline-variant bg-light-surface">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-3xl">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Accessibility Best Practices
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Six engineering habits that prevent the majority of production accessibility
            regressions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {BEST_PRACTICES.map((item) => (
            <article
              key={item.title}
              className="h-full flex flex-col gap-gutter-sm p-gutter-lg rounded-md bg-light-surface-container-low border border-light-outline-variant"
            >
              <span
                className={`material-symbols-outlined text-headline-md ${
                  item.accent === 'primary' ? 'text-light-primary' : 'text-light-secondary'
                }`}
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <h3 className="font-title text-title-md text-light-on-surface">{item.title}</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
