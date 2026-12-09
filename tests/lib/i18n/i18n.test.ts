import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { CONTACT_EMAIL, PHONE_DISPLAY } from '@/lib/academy/contact';
import { COURSES } from '@/lib/academy/courses';
import {
  EMPTY_TRIAL_FORM_VALUES,
  PREFERRED_LANGUAGES,
  validateTrialForm,
} from '@/lib/academy/trialForm';
import {
  DEFAULT_LOCALE,
  HTML_LANG,
  LOCALES,
  LOCALE_NAMES,
  getDirection,
  isLocale,
  normalizeLocale,
} from '@/lib/i18n/config';
import { courseText, localizedFaq } from '@/lib/i18n/content';
import { MESSAGES, fill } from '@/lib/i18n/messages';

/** Every string leaf of a messages object, with its key path. */
function leaves(value: unknown, path = ''): [string, string][] {
  if (typeof value === 'string') return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((item, i) => leaves(item, `${path}[${i}]`));
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, child]) =>
      leaves(child, path ? `${path}.${key}` : key),
    );
  }
  return [];
}

const ARABIC_SCRIPT = /[؀-ۿ]/;
// Urdu word order puts the highlighted word first, so this one fragment is empty.
const MAY_BE_EMPTY = new Set(['hero.titleBefore']);
const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort().join(',');

describe('locale configuration', () => {
  it('offers English, Urdu and Arabic, defaulting to English', () => {
    expect([...LOCALES]).toEqual(['en', 'ur', 'ar']);
    expect(DEFAULT_LOCALE).toBe('en');
  });

  it('falls back to English for anything unknown', () => {
    expect(normalizeLocale(undefined)).toBe('en');
    expect(normalizeLocale(null)).toBe('en');
    expect(normalizeLocale('fr')).toBe('en');
    expect(normalizeLocale('<script>')).toBe('en');
    expect(normalizeLocale('ur')).toBe('ur');
    expect(isLocale('ar')).toBe(true);
    expect(isLocale('EN')).toBe(false);
  });

  it('is right-to-left only for Urdu and Arabic', () => {
    expect(getDirection('en')).toBe('ltr');
    expect(getDirection('ur')).toBe('rtl');
    expect(getDirection('ar')).toBe('rtl');
  });

  it('uses correct language tags and native language names', () => {
    expect(HTML_LANG).toEqual({ en: 'en', ur: 'ur', ar: 'ar' });
    expect(LOCALE_NAMES).toEqual({ en: 'English', ur: 'اردو', ar: 'العربية' });
  });
});

describe('message files', () => {
  const english = leaves(MESSAGES.en);

  it('have exactly the same keys in every language', () => {
    const keys = english.map(([path]) => path);
    for (const locale of LOCALES) {
      expect(leaves(MESSAGES[locale]).map(([path]) => path)).toEqual(keys);
    }
  });

  it('have no empty strings', () => {
    for (const locale of LOCALES) {
      for (const [path, text] of leaves(MESSAGES[locale])) {
        if (MAY_BE_EMPTY.has(path)) continue;
        expect(text.trim(), `${locale}:${path}`).not.toBe('');
      }
    }
  });

  it('keep the same {placeholders} in every language', () => {
    const base = new Map(english);
    for (const locale of ['ur', 'ar'] as const) {
      for (const [path, text] of leaves(MESSAGES[locale])) {
        expect(placeholders(text), `${locale}:${path}`).toBe(placeholders(base.get(path) ?? ''));
      }
    }
  });

  it('are really translated: Urdu and Arabic text is in Arabic script', () => {
    // Allowed to stay Latin: nothing user-facing. Every leaf must contain Arabic script.
    for (const locale of ['ur', 'ar'] as const) {
      for (const [path, text] of leaves(MESSAGES[locale])) {
        if (MAY_BE_EMPTY.has(path)) continue;
        expect(ARABIC_SCRIPT.test(text), `${locale}:${path} → ${text}`).toBe(true);
      }
    }
  });

  it('cover every course with a name and description', () => {
    for (const locale of LOCALES) {
      for (const course of COURSES) {
        const text = courseText(MESSAGES[locale], course);
        expect(text.name.length).toBeGreaterThan(1);
        expect(text.description.length).toBeGreaterThan(20);
      }
    }
  });

  it('English matches the existing course data exactly', () => {
    for (const course of COURSES) {
      const text = courseText(MESSAGES.en, course);
      expect(text.name).toBe(course.name);
      expect(text.description).toBe(course.description);
    }
  });

  it('name every preferred form language', () => {
    for (const locale of LOCALES) {
      for (const language of PREFERRED_LANGUAGES) {
        expect(MESSAGES[locale].trialForm.languageNames[language]).toBeTruthy();
      }
    }
  });
});

describe('localizedFaq', () => {
  it('has the same number of questions in every language, with no leftover placeholders', () => {
    for (const locale of LOCALES) {
      const items = localizedFaq(MESSAGES[locale]);
      expect(items).toHaveLength(MESSAGES.en.faq.items.length);
      for (const item of items) {
        expect(`${item.question}${item.answer}`).not.toMatch(/\{\w+\}/);
      }
    }
  });

  it('gives the real contact details and course names in every language', () => {
    for (const locale of LOCALES) {
      const text = localizedFaq(MESSAGES[locale])
        .map((item) => item.answer)
        .join(' ');
      expect(text).toContain(PHONE_DISPLAY);
      expect(text).toContain(CONTACT_EMAIL);
      for (const course of COURSES) {
        expect(text).toContain(courseText(MESSAGES[locale], course).name);
      }
    }
  });

  it('isolates phone and email for right-to-left display only when asked', () => {
    const plain = localizedFaq(MESSAGES.ar)
      .map((i) => i.answer)
      .join(' ');
    const isolated = localizedFaq(MESSAGES.ar, true)
      .map((i) => i.answer)
      .join(' ');
    expect(plain).not.toContain('⁦');
    expect(isolated).toContain(`⁦${PHONE_DISPLAY}⁩`);
  });
});

describe('fill', () => {
  it('replaces known placeholders and leaves unknown ones visible', () => {
    expect(fill('A {x} B {y}', { x: '1' })).toBe('A 1 B {y}');
  });
});

describe('trial form validation messages', () => {
  it('defaults to English', () => {
    expect(validateTrialForm(EMPTY_TRIAL_FORM_VALUES).studentName).toBe(
      "Please enter the student's name.",
    );
  });

  it('uses the visitor’s language when given', () => {
    for (const locale of ['ur', 'ar'] as const) {
      const errors = validateTrialForm(EMPTY_TRIAL_FORM_VALUES, MESSAGES[locale].trialForm.errors);
      expect(errors.studentName).toBe(MESSAGES[locale].trialForm.errors.studentName);
      expect(errors.courseSlug).toBe(MESSAGES[locale].trialForm.errors.course);
      expect(Object.keys(errors)).toHaveLength(5);
    }
  });
});

describe('Islamic content is kept out of the language layer', () => {
  it('wraps the Quran reader, Learn, bookmarks and legal pages in an English LTR layout', () => {
    for (const dir of [
      'quran',
      'learn',
      'bookmarks',
      'privacy-policy',
      'terms-and-conditions',
      'data-deletion',
    ]) {
      const path = `app/[locale]/${dir}/layout.tsx`;
      expect(existsSync(path), path).toBe(true);
      expect(readFileSync(path, 'utf8')).toContain('KeepLtr');
    }
  });

  it('sets lang and dir on <html> from the chosen language', () => {
    const layout = readFileSync('app/[locale]/layout.tsx', 'utf8');
    expect(layout).toContain('lang={HTML_LANG[locale]}');
    expect(layout).toContain('dir={getDirection(locale)}');
  });

  it('does not put hadith or dua text in the message files', () => {
    const everything = LOCALES.flatMap((l) => leaves(MESSAGES[l]).map(([, t]) => t)).join(' ');
    // Quranic marks / honorific ligatures never appear in interface strings.
    expect(everything).not.toMatch(/[ۖ-࣓ۜ-ࣿ]/);
    expect(everything).not.toMatch(/ﷺ|ﷻ/);
  });
});
