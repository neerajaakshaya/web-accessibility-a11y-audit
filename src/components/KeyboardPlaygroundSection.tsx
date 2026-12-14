import { useState, useRef, useEffect, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { AUDIT_PROFILES, KEYBOARD_SHORTCUTS } from '../data/auditData';

interface KeyboardPlaygroundSectionProps {
  announce: (msg: string) => void;
}

export function KeyboardPlaygroundSection({ announce }: KeyboardPlaygroundSectionProps) {
  const [focusedLabel, setFocusedLabel] = useState<string>('None yet — press Tab');
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [selectedProfile, setSelectedProfile] = useState<string>(AUDIT_PROFILES[0]);
  const [liveOutlineOn, setLiveOutlineOn] = useState<boolean>(true);
  const [actionLog, setActionLog] = useState<string>(
    'Action log: Use Tab to enter the controls above, Space or Enter to activate, and Arrow keys inside the dropdown menu.'
  );

  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const dropdownRef = useRef<HTMLUListElement | null>(null);
  const menuItemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (!menuOpen) return;
    function handleOutsideClick(e: MouseEvent) {
      const target = e.target as Node;
      if (
        menuBtnRef.current &&
        !menuBtnRef.current.contains(target) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(target)
      ) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, [menuOpen]);

  function focusMenuItem(index: number) {
    window.requestAnimationFrame(() => {
      menuItemRefs.current[index]?.focus();
    });
  }

  function openMenu(focusIndex: number) {
    setMenuOpen(true);
    focusMenuItem(focusIndex);
  }

  function closeMenu(returnFocus: boolean) {
    setMenuOpen(false);
    if (returnFocus) {
      window.requestAnimationFrame(() => {
        menuBtnRef.current?.focus();
      });
    }
  }

  function handleMenuButtonKeyDown(e: ReactKeyboardEvent<HTMLButtonElement>) {
    if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openMenu(0);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      openMenu(AUDIT_PROFILES.length - 1);
    }
  }

  function handleMenuItemKeyDown(e: ReactKeyboardEvent<HTMLButtonElement>, idx: number) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      menuItemRefs.current[(idx + 1) % AUDIT_PROFILES.length]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      menuItemRefs.current[(idx - 1 + AUDIT_PROFILES.length) % AUDIT_PROFILES.length]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      menuItemRefs.current[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      menuItemRefs.current[AUDIT_PROFILES.length - 1]?.focus();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeMenu(true);
    }
  }

  function handleSelectProfile(profile: string) {
    setSelectedProfile(profile);
    setActionLog(`Action log: Selected audit profile "${profile}".`);
    announce(`Selected ${profile}`);
    closeMenu(true);
  }

  function handleSwitchToggle() {
    const next = !liveOutlineOn;
    setLiveOutlineOn(next);
    setActionLog(`Action log: Live Focus Outline switched ${next ? 'ON' : 'OFF'}.`);
    announce(`Live Focus Outline ${next ? 'on' : 'off'}`);
  }

  function handlePingActivate() {
    setActionLog(
      'Action log: Activated "Test Enter / Space" button via keyboard or pointer.'
    );
    announce('Test button activated.');
  }

  const controlFocusClass = liveOutlineOn
    ? 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2'
    : 'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-light-outline';

  return (
    <section
      id="keyboard-playground"
      className="py-section border-b border-light-outline-variant bg-light-surface-container-low"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-3xl">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Keyboard Navigation Playground
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Test keyboard-only usability right here. Move focus through the controls below and
            watch the live Focus &amp; Keystroke Inspector update in real time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* Keyboard Instructions Card */}
          <aside className="lg:col-span-4 flex flex-col gap-gutter-md p-gutter-lg rounded-md bg-light-surface border border-light-outline-variant">
            <h3 className="font-title text-title-lg text-light-on-surface">
              Keyboard Shortcuts
            </h3>
            <ul className="flex flex-col gap-gutter-sm">
              {KEYBOARD_SHORTCUTS.map((shortcut, index) => (
                <li
                  key={shortcut.keys}
                  className={`flex items-center justify-between gap-gutter-sm py-gutter-xs ${
                    index < KEYBOARD_SHORTCUTS.length - 1
                      ? 'border-b border-light-outline-variant'
                      : ''
                  }`}
                >
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {shortcut.action}
                  </span>
                  <kbd className="px-gutter-sm py-gutter-xs rounded bg-light-surface-container border border-light-outline-variant font-mono text-mono-sm text-light-on-surface whitespace-nowrap shrink-0">
                    {shortcut.keys}
                  </kbd>
                </li>
              ))}
            </ul>
          </aside>

          {/* Interactive Playground Area */}
          <div className="lg:col-span-8 flex flex-col gap-gutter-lg p-gutter-lg rounded-md bg-light-surface border border-light-outline-variant">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
              <div>
                <h3 className="font-title text-title-lg text-light-on-surface">
                  Interactive Controls
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Every element uses a 2px cobalt focus ring with a 2px offset.
                </p>
              </div>
              <div
                id="focus-tracker"
                aria-live="polite"
                className="px-gutter-md py-gutter-xs rounded bg-light-secondary-container text-light-on-secondary-container font-mono text-mono-sm"
              >
                Focused: {focusedLabel}
              </div>
            </div>

            <div id="playground-zone" className="flex flex-wrap items-center gap-gutter-md">
              {/* Accessible Dropdown Menu */}
              <div className="relative">
                <button
                  ref={menuBtnRef}
                  id="playground-menu-btn"
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={menuOpen}
                  aria-controls="playground-dropdown"
                  onClick={() => (menuOpen ? closeMenu(false) : openMenu(0))}
                  onKeyDown={handleMenuButtonKeyDown}
                  onFocus={() => setFocusedLabel('Select Audit Profile')}
                  className={`inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm min-h-11 rounded bg-light-primary text-light-on-primary font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-light-on-primary-container ${controlFocusClass}`}
                >
                  <span>Select Audit Profile</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    expand_more
                  </span>
                </button>

                {menuOpen && (
                  <ul
                    ref={dropdownRef}
                    id="playground-dropdown"
                    role="menu"
                    aria-labelledby="playground-menu-btn"
                    className="absolute left-0 mt-gutter-xs w-64 rounded-md bg-light-surface border border-light-outline-variant py-gutter-xs z-30 shadow-sm"
                  >
                    {AUDIT_PROFILES.map((profile, idx) => (
                      <li key={profile} role="none">
                        <button
                          ref={(el) => {
                            menuItemRefs.current[idx] = el;
                          }}
                          type="button"
                          role="menuitem"
                          tabIndex={-1}
                          onClick={() => handleSelectProfile(profile)}
                          onKeyDown={(e) => handleMenuItemKeyDown(e, idx)}
                          onFocus={() => setFocusedLabel(profile)}
                          className="w-full text-left px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-surface hover:bg-light-surface-container focus-visible:outline-none focus-visible:bg-light-secondary-container focus-visible:text-light-on-secondary-container flex items-center justify-between gap-gutter-xs"
                        >
                          <span>{profile}</span>
                          {selectedProfile === profile && (
                            <span
                              className="material-symbols-outlined text-body-md text-light-primary"
                              aria-hidden="true"
                            >
                              check
                            </span>
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Accessible Switch */}
              <button
                id="playground-switch"
                type="button"
                role="switch"
                aria-checked={liveOutlineOn}
                onClick={handleSwitchToggle}
                onFocus={() =>
                  setFocusedLabel(`Live Focus Outline: ${liveOutlineOn ? 'ON' : 'OFF'}`)
                }
                className={`inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm min-h-11 rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-light-surface-container ${controlFocusClass}`}
              >
                <span
                  className={`w-4 h-4 rounded-full inline-block ${
                    liveOutlineOn ? 'bg-success' : 'bg-light-outline'
                  }`}
                  aria-hidden="true"
                />
                <span>Live Focus Outline: {liveOutlineOn ? 'ON' : 'OFF'}</span>
              </button>

              {/* Secondary Action Button */}
              <button
                id="playground-ping-btn"
                type="button"
                onClick={handlePingActivate}
                onFocus={() => setFocusedLabel('Test Enter / Space')}
                className={`inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm min-h-11 rounded border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-light-surface-container ${controlFocusClass}`}
              >
                <span
                  className="material-symbols-outlined text-title-md text-light-secondary"
                  aria-hidden="true"
                >
                  bolt
                </span>
                <span>Test Enter / Space</span>
              </button>
            </div>

            <div
              id="playground-feedback"
              aria-live="polite"
              className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant font-body text-body-sm text-light-on-surface-variant"
            >
              {actionLog}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
