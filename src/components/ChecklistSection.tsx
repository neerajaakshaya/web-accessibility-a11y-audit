import { useState, useEffect } from 'react';
import { CHECKLIST_ITEMS } from '../data/auditData';

interface ChecklistSectionProps {
  announce: (msg: string) => void;
}

const STORAGE_KEY = 'accesscheck_audit_checklist_v1';

function getInitialChecked(): Record<string, boolean> {
  const defaults: Record<string, boolean> = {};
  for (const item of CHECKLIST_ITEMS) {
    defaults[item.id] = item.defaultChecked;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, boolean>;
      if (parsed && typeof parsed === 'object') {
        for (const item of CHECKLIST_ITEMS) {
          if (typeof parsed[item.id] === 'boolean') {
            defaults[item.id] = parsed[item.id];
          }
        }
      }
    }
  } catch {
    // Ignore storage access errors
  }
  return defaults;
}

export function ChecklistSection({ announce }: ChecklistSectionProps) {
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(getInitialChecked);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedMap));
    } catch {
      // Ignore storage write errors
    }
  }, [checkedMap]);

  const total = CHECKLIST_ITEMS.length;
  const completed = CHECKLIST_ITEMS.filter((item) => checkedMap[item.id]).length;
  const pct = total ? Math.round((completed / total) * 100) : 0;

  function handleToggle(id: string) {
    setCheckedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function handleReset() {
    const cleared: Record<string, boolean> = {};
    for (const item of CHECKLIST_ITEMS) {
      cleared[item.id] = false;
    }
    setCheckedMap(cleared);
    announce('Accessibility audit checklist reset to 0 of 8.');
  }

  return (
    <section id="audit-checklist" className="py-section border-b border-light-outline-variant bg-light-surface">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-wrap items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Accessibility Audit Checklist
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Track your page&apos;s WCAG 2.2 AA readiness across the eight essential verification
              checks.
            </p>
          </div>
          <button
            id="reset-checklist-btn"
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-low font-label text-label-lg text-light-on-surface whitespace-nowrap shrink-0 hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              restart_alt
            </span>
            <span>Reset Checklist</span>
          </button>
        </div>

        {/* Progress Bar */}
        <div className="p-gutter-lg rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-md">
            <span className="font-title text-title-md text-light-on-surface">
              Audit Completion
            </span>
            <span
              id="checklist-progress-text"
              aria-live="polite"
              className="font-mono text-mono-md text-light-primary tabular-nums"
            >
              {completed} of {total} completed ({pct}%)
            </span>
          </div>
          <div
            id="checklist-progressbar"
            role="progressbar"
            aria-label="Accessibility audit checklist completion"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={completed}
            className="w-full h-3 rounded-full bg-light-surface-container-high overflow-hidden"
          >
            <div
              id="checklist-progress-fill"
              className="h-full bg-light-primary rounded-full transition-all duration-surface-enter"
              style={{ width: `${(completed / total) * 100}%` }}
            />
          </div>
        </div>

        {/* Checklist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md" id="checklist-items">
          {CHECKLIST_ITEMS.map((item) => (
            <label
              key={item.id}
              className="flex items-center gap-gutter-md p-gutter-md rounded-md border border-light-outline-variant bg-light-surface hover:bg-light-surface-container-low cursor-pointer"
            >
              <input
                type="checkbox"
                checked={Boolean(checkedMap[item.id])}
                onChange={() => handleToggle(item.id)}
                className="shrink-0 w-5 h-5 rounded border-light-outline text-light-primary accent-light-primary focus:ring-2 focus:ring-light-secondary"
              />
              <div>
                <span className="font-title text-title-md text-light-on-surface block">
                  {item.title}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {item.description}
                </span>
              </div>
            </label>
          ))}
        </div>
      </div>
    </section>
  );
}
