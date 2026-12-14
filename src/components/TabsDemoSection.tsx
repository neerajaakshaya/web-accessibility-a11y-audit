import { useState, useRef, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { TAB_TOPICS } from '../data/auditData';

export function TabsDemoSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function activateTab(index: number, moveFocus: boolean) {
    setActiveIndex(index);
    if (moveFocus) {
      window.requestAnimationFrame(() => {
        tabRefs.current[index]?.focus();
      });
    }
  }

  function handleTabKeyDown(e: ReactKeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % TAB_TOPICS.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + TAB_TOPICS.length) % TAB_TOPICS.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = TAB_TOPICS.length - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      activateTab(nextIndex, true);
    }
  }

  return (
    <section id="tabs-demo" className="py-section border-b border-light-outline-variant bg-light-surface">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-3xl">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Accessible Tabs Demonstration
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Built with WAI-ARIA{' '}
            <code className="font-mono text-mono-sm px-gutter-xs rounded bg-light-surface-container">
              role=&quot;tablist&quot;
            </code>
            ,{' '}
            <code className="font-mono text-mono-sm px-gutter-xs rounded bg-light-surface-container">
              aria-selected
            </code>
            ,{' '}
            <code className="font-mono text-mono-sm px-gutter-xs rounded bg-light-surface-container">
              aria-controls
            </code>
            , and roving{' '}
            <code className="font-mono text-mono-sm px-gutter-xs rounded bg-light-surface-container">
              tabindex
            </code>
            . Focus a tab and press <strong>Left</strong>, <strong>Right</strong>,{' '}
            <strong>Home</strong>, or <strong>End</strong>.
          </p>
        </div>

        <div className="w-full">
          <div
            role="tablist"
            aria-label="Accessibility engineering topics"
            className="flex flex-wrap gap-gutter-xs border-b border-light-outline-variant"
          >
            {TAB_TOPICS.map((topic, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={topic.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  role="tab"
                  id={topic.tabId}
                  type="button"
                  aria-selected={selected}
                  aria-controls={topic.panelId}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => activateTab(index, false)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`px-gutter-lg py-gutter-sm min-h-11 border-b-2 rounded-t font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2 ${
                    selected
                      ? 'border-light-primary text-light-primary bg-light-primary-container'
                      : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  <span>{topic.label}</span>
                </button>
              );
            })}
          </div>

          {TAB_TOPICS.map((topic, index) => {
            const isSelected = index === activeIndex;
            return (
              <div
                key={topic.panelId}
                role="tabpanel"
                id={topic.panelId}
                aria-labelledby={topic.tabId}
                tabIndex={0}
                hidden={!isSelected}
                className="p-gutter-lg md:p-gutter-xl bg-light-surface-container-low border border-t-0 border-light-outline-variant rounded-b-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-center">
                  <div className="flex flex-col gap-gutter-sm">
                    <h3 className="font-title text-title-lg text-light-on-surface">
                      {topic.heading}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {topic.description}
                    </p>
                  </div>
                  <div className="p-gutter-md rounded bg-light-surface border border-light-outline-variant font-mono text-mono-sm text-light-on-surface overflow-x-auto">
                    {topic.codeLines.map((line, lineIdx) => (
                      <div key={lineIdx} className="whitespace-pre">
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
