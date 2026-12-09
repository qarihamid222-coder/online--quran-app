/**
 * Site language configuration. The chosen language is stored in a cookie and
 * read on the server, so every page keeps its existing URL (no /en, /ur, /ar
 * prefixes) and the HTML is rendered in the right language and direction.
 */
export const LOCALES = ['en', 'ur', 'ar'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALE_COOKIE = 'NEXT_LOCALE';
/** One year, in seconds. */
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export type Direction = 'ltr' | 'rtl';

/** Name of each language written in that language, for the switcher. */
export const LOCALE_NAMES: Record<Locale, string> = {
  en: 'English',
  ur: 'اردو',
  ar: 'العربية',
};

/** BCP 47 tag for the `lang` attribute. */
export const HTML_LANG: Record<Locale, string> = {
  en: 'en',
  ur: 'ur',
  ar: 'ar',
};

/** Open Graph locale codes. */
export const OG_LOCALE: Record<Locale, string> = {
  en: 'en_US',
  ur: 'ur_PK',
  ar: 'ar_AR',
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

/** Any unknown or missing value falls back to English. */
export function normalizeLocale(value: string | null | undefined): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

export function getDirection(locale: Locale): Direction {
  return locale === 'ur' || locale === 'ar' ? 'rtl' : 'ltr';
}
