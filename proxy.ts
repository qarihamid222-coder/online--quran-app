import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { LOCALE_COOKIE, isLocale, normalizeLocale } from '@/lib/i18n/config';

/**
 * Site language without changing any URL. The pages live under a hidden
 * `/[locale]` folder; this proxy reads the visitor's language cookie and
 * rewrites `/quran` to `/ur/quran` (or /en, /ar) internally. Visitors always
 * see and share the original address, and every page stays statically
 * generated per language.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split('/')[1];

  // The internal /en, /ur, /ar prefixes are never public: send them to the real URL.
  if (isLocale(first)) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(first.length + 1) || '/';
    return NextResponse.redirect(url);
  }

  const locale = normalizeLocale(request.cookies.get(LOCALE_COOKIE)?.value);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip the API, Next internals and any file with an extension (images, robots.txt, sitemap.xml…).
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};
