import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  HADITH_LIST,
  PUBLISHABLE_GRADINGS,
  getHadith,
  hadithIdsOfSteps,
  hadithReference,
} from '@/lib/learn/hadith';
import { LEARN_PAGES, LIVE_LEARN_PAGES } from '@/lib/learn/pages';
import { REVIEW_NOTICE, SCHOLAR_REVIEWED } from '@/lib/learn/review';
import { SALAH } from '@/lib/learn/salah';
import { WUDU } from '@/lib/learn/wudu';

const ROOT = path.resolve(__dirname, '../../..');
const COLLECTIONS = ['bukhari', 'muslim', 'abudawud', 'tirmidhi', 'nasai', 'ibnmajah'];
// Arabic vowel marks (tashkeel) and Quranic annotation signs. Typed-in scripture is heavily marked;
// ordinary Urdu uses at most the odd mark (e.g. the kasra in "\u0641\u0642\u06C1\u0650"), so a few are allowed.
const TASHKEEL = /[\u064B-\u0652\u0670\u06D6-\u06ED]/;
const QURANIC_SIGNS = /[\u06D6-\u06ED]/;
const MAX_MARKS_IN_PLAIN_TEXT = 3;
function markCount(text: string): number {
  return text.match(/[\u064B-\u0652\u0670]/g)?.length ?? 0;
}
const ARABIC_SCRIPT = /[؀-ۿ]/;
const LATIN = /[A-Za-z]/;

/** Every string in a content object, with the path it was found at. */
function collectStrings(value: unknown, trail = ''): { trail: string; text: string }[] {
  if (typeof value === 'string') return [{ trail, text: value }];
  if (Array.isArray(value))
    return value.flatMap((item, i) => collectStrings(item, `${trail}[${i}]`));
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, item]) => collectStrings(item, `${trail}.${key}`));
  }
  return [];
}

/** Every { en, ur } pair in a content object. */
function collectBilingual(
  value: unknown,
  trail = '',
): { trail: string; en: unknown; ur: unknown }[] {
  if (Array.isArray(value))
    return value.flatMap((item, i) => collectBilingual(item, `${trail}[${i}]`));
  if (value && typeof value === 'object') {
    const record = value as Record<string, unknown>;
    const own = 'en' in record || 'ur' in record ? [{ trail, en: record.en, ur: record.ur }] : [];
    return [
      ...own,
      ...Object.entries(record).flatMap(([key, item]) => collectBilingual(item, `${trail}.${key}`)),
    ];
  }
  return [];
}

describe('hadith data', () => {
  it('has unique ids', () => {
    const ids = HADITH_LIST.map((hadith) => hadith.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(HADITH_LIST.map((hadith) => [hadith.id, hadith] as const))(
    '%s has a full reference, a publishable grading and all three languages',
    (_id, hadith) => {
      expect(COLLECTIONS).toContain(hadith.collection);
      expect(hadith.collectionName.length).toBeGreaterThan(3);
      expect(Number.isInteger(hadith.number) && hadith.number > 0).toBe(true);
      expect(PUBLISHABLE_GRADINGS as readonly string[]).toContain(hadith.grading);
      expect(hadith.gradedBy.length).toBeGreaterThan(0);
      expect(hadith.source).toMatch(/hadith-api/);
      // Arabic: Arabic script only, with its vowel marks (taken verbatim from the dataset).
      expect(hadith.arabic).toMatch(ARABIC_SCRIPT);
      expect(hadith.arabic).toMatch(TASHKEEL);
      expect(hadith.arabic).not.toMatch(LATIN);
      expect(hadith.english).toMatch(LATIN);
      expect(hadith.urdu).toMatch(ARABIC_SCRIPT);
    },
  );

  it('never publishes a weak (daif) or fabricated hadith', () => {
    for (const hadith of HADITH_LIST) {
      expect(hadith.grading.toLowerCase()).not.toMatch(/daif|weak|maudu|fabricat|munkar/);
    }
  });

  it('formats references and rejects unknown ids', () => {
    expect(hadithReference(getHadith('wudu-method'))).toBe('Sahih al-Bukhari, no. 159');
    expect(() => getHadith('not-a-real-hadith')).toThrow(/Unknown hadith id/);
  });

  it('only cites weak-prone Abu Dawud 5096 and Tirmidhi 3389 never (known Daif)', () => {
    const cited = HADITH_LIST.map((hadith) => `${hadith.collection}:${hadith.number}`);
    expect(cited).not.toContain('abudawud:5096');
    expect(cited).not.toContain('tirmidhi:3389');
  });
});

describe('Learn page content', () => {
  const PAGES = { wudu: WUDU, salah: SALAH } as const;

  it.each(Object.entries(PAGES))(
    '%s: every referenced hadith exists in the verified data',
    (_n, page) => {
      const ids = [...hadithIdsOfSteps(page.steps), ...page.virtueHadithIds];
      expect(ids.length).toBeGreaterThan(0);
      for (const id of ids) expect(() => getHadith(id)).not.toThrow();
    },
  );

  it.each(Object.entries(PAGES))('%s: every English/Urdu pair is complete', (_n, page) => {
    const pairs = collectBilingual(page);
    expect(pairs.length).toBeGreaterThan(10);
    for (const pair of pairs) {
      expect(typeof pair.en, pair.trail).toBe('string');
      expect(typeof pair.ur, pair.trail).toBe('string');
      expect((pair.en as string).trim().length, pair.trail).toBeGreaterThan(0);
      expect((pair.ur as string).trim().length, pair.trail).toBeGreaterThan(0);
      expect(pair.ur as string, pair.trail).toMatch(ARABIC_SCRIPT);
    }
  });

  it.each(Object.entries(PAGES))(
    '%s: contains no typed-in Quran or hadith Arabic (no vowel-marked Arabic outside the verified data)',
    (_n, page) => {
      for (const { trail, text } of collectStrings(page)) {
        expect(text, trail).not.toMatch(QURANIC_SIGNS);
        expect(markCount(text), trail).toBeLessThanOrEqual(MAX_MARKS_IN_PLAIN_TEXT);
      }
    },
  );

  it('has unique step ids and a recognised kind on every step', () => {
    for (const page of [WUDU, SALAH]) {
      const ids = page.steps.map((step) => step.id);
      expect(new Set(ids).size).toBe(ids.length);
      for (const step of page.steps) {
        expect(['fard', 'wajib', 'sunnah', 'adab']).toContain(step.kind);
      }
    }
  });

  it('wudu lists the four fards named in Quran 5:6', () => {
    expect(WUDU.fards).toHaveLength(4);
    expect(WUDU.quranCommand).toEqual({ surah: 5, ayah: 6 });
  });

  it('salah lists the five prayers with the standard Hanafi fard rak‘ahs (2, 4, 4, 3, 4)', () => {
    expect(SALAH.prayers.map((prayer) => prayer.id)).toEqual([
      'fajr',
      'zuhr',
      'asr',
      'maghrib',
      'isha',
    ]);
    expect(SALAH.prayers.map((prayer) => prayer.fard.en)).toEqual([
      '2 fard',
      '4 fard',
      '4 fard',
      '3 fard',
      '4 fard',
    ]);
  });

  it('never states a clock time for a prayer (times depend on place and date)', () => {
    for (const prayer of SALAH.prayers) {
      expect(prayer.time.en).not.toMatch(/\d{1,2}[:.]\d{2}|\b[ap]\.?m\b/i);
    }
  });
});

describe('review notice', () => {
  it('stays visible until a person marks the content as reviewed', () => {
    expect(SCHOLAR_REVIEWED).toBe(false);
    expect(REVIEW_NOTICE.title.en).toMatch(/scholar review/i);
    expect(REVIEW_NOTICE.body.ur).toMatch(/[؀-ۿ]/);
  });
});

describe('Learn pages and navigation', () => {
  it('every live page has a route, and no announced page has one yet', () => {
    for (const page of LEARN_PAGES) {
      const routeExists = existsSync(path.join(ROOT, 'app', page.path, 'page.tsx'));
      expect(routeExists, page.path).toBe(page.status === 'live');
    }
  });

  it('is linked from the navbar, mobile menu and footer', () => {
    for (const file of [
      'components/layout/Navbar.tsx',
      'components/layout/MobileNavMenu.tsx',
      'components/layout/Footer.tsx',
    ]) {
      expect(readFileSync(path.join(ROOT, file), 'utf8'), file).toContain('href="/learn"');
    }
  });

  it('gives every live page a title, description and canonical URL', () => {
    for (const page of LIVE_LEARN_PAGES) {
      const source = readFileSync(path.join(ROOT, 'app', page.path, 'page.tsx'), 'utf8');
      expect(source, page.path).toMatch(/title:/);
      expect(source, page.path).toMatch(/description:/);
      expect(source, page.path).toMatch(/canonical:/);
    }
  });
});
