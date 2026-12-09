import type { Locale } from '../config';
import { ar } from './ar';
import { en, type Messages } from './en';
import { ur } from './ur';

export type { Messages };

export const MESSAGES: Record<Locale, Messages> = { en, ur, ar };

/** Replaces {name} placeholders, e.g. fill('At {phone}', { phone: '123' }). */
export function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}
