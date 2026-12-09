'use client';

import { useEffect, useRef, useState } from 'react';
import { useI18n } from '@/components/i18n/I18nProvider';
import {
  LOCALES,
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  LOCALE_NAMES,
  type Locale,
} from '@/lib/i18n/config';

function saveLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax`;
}

function GlobeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-4 shrink-0"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
    </svg>
  );
}

/**
 * Language choice. `menu` is a compact dropdown for the desktop navbar;
 * `inline` shows all three languages as buttons (mobile menu). The choice is
 * saved in a cookie and the page is reloaded in the new language, so URLs never change.
 */
export function LanguageSwitcher({ variant = 'menu' }: { variant?: 'menu' | 'inline' }) {
  const { locale, t } = useI18n();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  function choose(next: Locale) {
    setOpen(false);
    if (next === locale) return;
    saveLocale(next);
    // A full reload: the page is a different static copy per language.
    window.location.reload();
  }

  if (variant === 'inline') {
    return (
      <div
        role="radiogroup"
        aria-label={t.language.label}
        className="border-card-border flex items-center gap-1 rounded-full border p-1"
      >
        {LOCALES.map((code) => {
          const selected = code === locale;
          return (
            <button
              key={code}
              type="button"
              role="radio"
              aria-checked={selected}
              lang={code}
              onClick={() => choose(code)}
              className={`min-h-9 rounded-full px-3 text-sm font-semibold transition-colors ${
                selected
                  ? 'bg-primary/15 ring-accent text-heading ring-1'
                  : 'text-heading hover:bg-primary/10 dark:text-zinc-200'
              }`}
            >
              {LOCALE_NAMES[code]}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t.language.switchTo}: ${LOCALE_NAMES[locale]}`}
        onClick={() => setOpen((value) => !value)}
        className="border-card-border text-heading hover:bg-primary/10 flex h-11 items-center gap-1.5 rounded-full border px-3 text-sm font-semibold whitespace-nowrap transition-colors dark:text-zinc-200"
      >
        <GlobeIcon />
        <span lang={locale}>{LOCALE_NAMES[locale]}</span>
      </button>
      {open ? (
        <ul
          role="listbox"
          aria-label={t.language.label}
          className="border-card-border bg-surface absolute end-0 top-full z-30 mt-2 min-w-40 overflow-hidden rounded-2xl border p-1 shadow-2xl"
        >
          {LOCALES.map((code) => (
            <li key={code} role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={code === locale}
                lang={code}
                onClick={() => choose(code)}
                className={`text-heading hover:bg-primary/10 flex min-h-11 w-full items-center justify-between gap-3 rounded-xl px-3 text-start text-base font-semibold dark:text-zinc-200 ${
                  code === locale ? 'bg-primary/10' : ''
                }`}
              >
                {LOCALE_NAMES[code]}
                {code === locale ? (
                  <span aria-hidden="true" className="text-gold-text">
                    ✓
                  </span>
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
