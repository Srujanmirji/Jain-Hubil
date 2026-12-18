'use client';

import { useEffect, useState } from 'react';
import { Accessibility, Contrast, Focus, RotateCcw, SkipForward, X } from 'lucide-react';

const FONT_SCALES = [
  'font-scale-sm',
  'font-scale-md',
  'font-scale-lg',
  'font-scale-xl',
] as const;

type FontScaleClass = (typeof FONT_SCALES)[number];

const STORAGE_KEY = 'jain-hubli-gigw-a11y';

export interface AccessibilityToolbarProps {
  defaultOpen?: boolean;
}

function applyClasses(
  scaleIndex: number,
  highContrast: boolean,
  focusHighlight: boolean,
) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  for (const cls of FONT_SCALES) {
    root.classList.remove(cls);
  }
  const activeScale: FontScaleClass = FONT_SCALES[scaleIndex] ?? 'font-scale-md';
  root.classList.add(activeScale);
  root.classList.toggle('high-contrast', highContrast);
  root.classList.toggle('focus-highlight', focusHighlight);
}

export function AccessibilityToolbar({ defaultOpen = false }: AccessibilityToolbarProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [scaleIndex, setScaleIndex] = useState(1);
  const [highContrast, setHighContrast] = useState(false);
  const [focusHighlight, setFocusHighlight] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          scaleIndex?: number;
          highContrast?: boolean;
          focusHighlight?: boolean;
        };
        const nextScale =
          typeof parsed.scaleIndex === 'number' &&
          parsed.scaleIndex >= 0 &&
          parsed.scaleIndex < FONT_SCALES.length
            ? parsed.scaleIndex
            : 1;
        const nextContrast = Boolean(parsed.highContrast);
        const nextFocus = Boolean(parsed.focusHighlight);

        setScaleIndex(nextScale);
        setHighContrast(nextContrast);
        setFocusHighlight(nextFocus);
        applyClasses(nextScale, nextContrast, nextFocus);
        return;
      }
    } catch {
      // Ignore storage errors in restricted environments
    }

    applyClasses(1, false, false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const updateSettings = (
    nextScale: number,
    nextContrast: boolean,
    nextFocus: boolean,
  ) => {
    setScaleIndex(nextScale);
    setHighContrast(nextContrast);
    setFocusHighlight(nextFocus);
    applyClasses(nextScale, nextContrast, nextFocus);
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          scaleIndex: nextScale,
          highContrast: nextContrast,
          focusHighlight: nextFocus,
        }),
      );
    } catch {
      // Ignore storage quota / privacy errors
    }
  };

  const handleDecreaseFont = () => {
    const next = Math.max(0, scaleIndex - 1);
    updateSettings(next, highContrast, focusHighlight);
  };

  const handleDefaultFont = () => {
    updateSettings(1, highContrast, focusHighlight);
  };

  const handleIncreaseFont = () => {
    const next = Math.min(FONT_SCALES.length - 1, scaleIndex + 1);
    updateSettings(next, highContrast, focusHighlight);
  };

  const handleToggleContrast = () => {
    updateSettings(scaleIndex, !highContrast, focusHighlight);
  };

  const handleToggleFocus = () => {
    updateSettings(scaleIndex, highContrast, !focusHighlight);
  };

  const handleResetAll = () => {
    updateSettings(1, false, false);
  };

  return (
    <aside
      aria-label="GIGW Accessibility Controls"
      className="fixed bottom-5 left-5 z-40 flex flex-col items-start gap-2"
    >
      {isOpen && (
        <div
          id="gigw-accessibility-panel"
          role="region"
          aria-label="Accessibility preferences"
          className="w-72 rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
            <div className="flex items-center gap-2">
              <Accessibility className="h-4 w-4 text-jain-navy" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-wider text-jain-navy">
                Accessibility (GIGW)
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close accessibility toolbar"
              className="rounded-md p-1 text-slate-500 transition-colors hover:bg-slate-100 hover:text-jain-navy cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-3 space-y-3">
            <div>
              <p className="text-xs font-semibold text-slate-600">Text Size</p>
              <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={handleDecreaseFont}
                  aria-label="Decrease font size"
                  disabled={scaleIndex === 0}
                  className="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-jain-navy transition-colors hover:bg-jain-ice disabled:opacity-45 cursor-pointer"
                >
                  A-
                </button>
                <button
                  type="button"
                  onClick={handleDefaultFont}
                  aria-label="Default font size"
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    scaleIndex === 1
                      ? 'border-jain-navy bg-jain-navy text-white'
                      : 'border-slate-300 bg-slate-50 text-jain-navy hover:bg-jain-ice'
                  }`}
                >
                  A
                </button>
                <button
                  type="button"
                  onClick={handleIncreaseFont}
                  aria-label="Increase font size"
                  disabled={scaleIndex === FONT_SCALES.length - 1}
                  className="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-jain-navy transition-colors hover:bg-jain-ice disabled:opacity-45 cursor-pointer"
                >
                  A+
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <button
                type="button"
                onClick={handleToggleContrast}
                aria-pressed={highContrast}
                className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  highContrast
                    ? 'border-jain-cta bg-jain-navy text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-jain-ice'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Contrast className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>High Contrast</span>
                </span>
                <span className="text-[11px]">{highContrast ? 'ON' : 'OFF'}</span>
              </button>

              <button
                type="button"
                onClick={handleToggleFocus}
                aria-pressed={focusHighlight}
                className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  focusHighlight
                    ? 'border-jain-cta bg-jain-navy text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-jain-ice'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Focus className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Focus Highlight</span>
                </span>
                <span className="text-[11px]">{focusHighlight ? 'ON' : 'OFF'}</span>
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-slate-200 pt-2.5">
              <a
                href="#main-content"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-jain-blue hover:text-jain-navy hover:underline"
              >
                <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Skip to Main Content</span>
              </a>

              <button
                type="button"
                onClick={handleResetAll}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-jain-navy cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="gigw-accessibility-panel"
        aria-label="Accessibility options"
        className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-jain-navy px-3.5 py-2.5 text-xs font-semibold text-white shadow-lg transition-transform hover:scale-105 hover:bg-jain-royal cursor-pointer"
      >
        <Accessibility className="h-4 w-4 text-jain-cta" aria-hidden="true" />
        <span className="hidden sm:inline">Accessibility</span>
      </button>
    </aside>
  );
}
