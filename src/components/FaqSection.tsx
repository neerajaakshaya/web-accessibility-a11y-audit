import { FAQ_ITEMS } from '../data/auditData';

export function FaqSection() {
  return (
    <section id="faq" className="py-section bg-light-surface-container-low">
      <div className="max-w-4xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Frequently Asked Questions
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Common questions on web accessibility standards, ARIA, and automated auditing.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm w-full">
          {FAQ_ITEMS.map((item) => (
            <details
              key={item.id}
              open={item.defaultOpen}
              className="group rounded-md border border-light-outline-variant bg-light-surface open:bg-light-surface"
            >
              <summary className="flex items-center justify-between gap-gutter-md p-gutter-md cursor-pointer list-none font-title text-title-md text-light-on-surface rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <span
                  className="material-symbols-outlined text-title-lg text-light-primary transition-transform duration-state-change group-open:rotate-180 shrink-0"
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </summary>
              <div className="px-gutter-md pb-gutter-md pt-gutter-xs border-t border-light-outline-variant">
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {item.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
