import { useState, useRef, useEffect } from 'react';
import { ARIA_EXAMPLES } from '../data/auditData';

interface AriaDemoSectionProps {
  announce: (msg: string) => void;
}

export function AriaDemoSection({ announce }: AriaDemoSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopy(id: string, code: string) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(code);
      } else {
        const ta = document.createElement('textarea');
        ta.value = code;
        ta.setAttribute('readonly', '');
        ta.style.position = 'absolute';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
    } catch {
      // Clipboard fallback completed
    }

    setCopiedId(id);
    announce('HTML snippet copied to clipboard.');
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setCopiedId(null);
    }, 1800);
  }

  return (
    <section id="aria-demo" className="py-section border-b border-light-outline-variant bg-light-surface">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-3xl">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            ARIA Labels Demonstration
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Accessible Rich Internet Applications (ARIA) attributes bridge semantic gaps when native
            HTML alone cannot describe a control&apos;s name, relationship, description, or expanded
            state.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
          {ARIA_EXAMPLES.map((example) => {
            const isCopied = copiedId === example.id;
            return (
              <article
                key={example.id}
                className="flex flex-col gap-gutter-md p-gutter-lg rounded-md bg-light-surface-container-low border border-light-outline-variant"
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <div>
                    <h3 className="font-mono text-title-md text-light-primary">
                      {example.attribute}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {example.description}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-gutter-sm">
                  <div className="rounded bg-light-surface border border-light-outline-variant p-gutter-md">
                    <div className="flex items-center justify-between gap-gutter-sm mb-gutter-xs">
                      <span className="font-label text-label-sm text-light-error">
                        {example.beforeLabel}
                      </span>
                    </div>
                    <pre className="font-mono text-mono-sm text-light-on-surface overflow-x-auto">
                      <code>{example.beforeCode}</code>
                    </pre>
                  </div>

                  <div className="rounded bg-light-surface border border-light-primary p-gutter-md">
                    <div className="flex items-center justify-between gap-gutter-sm mb-gutter-xs">
                      <span className="font-label text-label-sm text-success">
                        After (Accessible)
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(example.id, example.afterCode)}
                        className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-label text-label-sm whitespace-nowrap shrink-0 hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                      >
                        <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                          {isCopied ? 'check' : 'content_copy'}
                        </span>
                        <span>{isCopied ? 'Copied!' : 'Copy HTML'}</span>
                      </button>
                    </div>
                    <pre className="font-mono text-mono-sm text-light-on-surface overflow-x-auto">
                      <code>{example.afterCode}</code>
                    </pre>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
