import { locale as routeLocale } from 'next/root-params';
import { normalizeLocale, type Locale } from './config';
import { MESSAGES, type Messages } from './messages';

/**
 * The language of the page being rendered. It comes from the hidden `[locale]`
 * route segment (see proxy.ts), not from cookies or headers, so pages stay
 * statically generated.
 */
export async function getLocale(): Promise<Locale> {
  return normalizeLocale(await routeLocale());
}

export async function getMessages(): Promise<{ locale: Locale; t: Messages }> {
  const locale = await getLocale();
  return { locale, t: MESSAGES[locale] };
}
