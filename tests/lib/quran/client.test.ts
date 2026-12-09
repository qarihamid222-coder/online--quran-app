import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  QuranApiError,
  fetchJuz,
  fetchSurah,
  fetchSurahList,
  fetchVerse,
  isKnownQuranApiErrorMessage,
  isValidJuzNumber,
  isValidSurahNumber,
} from '@/lib/quran/client';

function jsonResponse(body: unknown, init: { ok?: boolean; status?: number } = {}) {
  return {
    ok: init.ok ?? true,
    status: init.status ?? 200,
    json: async () => body,
  } as Response;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('isValidSurahNumber', () => {
  it('accepts integers from 1 to 114', () => {
    expect(isValidSurahNumber(1)).toBe(true);
    expect(isValidSurahNumber(114)).toBe(true);
    expect(isValidSurahNumber(57)).toBe(true);
  });

  it('rejects out-of-range and non-integer values', () => {
    expect(isValidSurahNumber(0)).toBe(false);
    expect(isValidSurahNumber(115)).toBe(false);
    expect(isValidSurahNumber(-1)).toBe(false);
    expect(isValidSurahNumber(1.5)).toBe(false);
    expect(isValidSurahNumber(Number.NaN)).toBe(false);
  });
});

describe('fetchSurahList', () => {
  it('maps the API response into SurahSummary objects', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      jsonResponse({
        code: 200,
        status: 'OK',
        data: [
          {
            number: 1,
            name: 'سُورَةُ الْفَاتِحَةِ',
            englishName: 'Al-Faatiha',
            englishNameTranslation: 'The Opening',
            numberOfAyahs: 7,
            revelationType: 'Meccan',
          },
        ],
      }),
    );
    vi.stubGlobal('fetch', fetchMock);

    const surahs = await fetchSurahList();

    expect(fetchMock.mock.calls[0][0]).toBe('https://api.alquran.cloud/v1/surah');
    expect(surahs).toEqual([
      {
        number: 1,
        name: 'سُورَةُ الْفَاتِحَةِ',
        englishName: 'Al-Faatiha',
        englishNameTranslation: 'The Opening',
        numberOfAyahs: 7,
        revelationType: 'Meccan',
      },
    ]);
  });

  it('throws a QuranApiError when the network request fails on every attempt', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('fetch failed')));

    await expect(fetchSurahList()).rejects.toBeInstanceOf(QuranApiError);
  });

  it('throws a QuranApiError when every attempt returns a server error', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse({}, { ok: false, status: 500 })));

    await expect(fetchSurahList()).rejects.toMatchObject({
      name: 'QuranApiError',
      status: 500,
    });
  });

  it('recovers after a transient network failure, without surfacing an error', async () => {
    const fetchMock = vi
      .fn()
      .mockRejectedValueOnce(new TypeError('fetch failed'))
      .mockResolvedValueOnce(
        jsonResponse({
          code: 200,
          status: 'OK',
          data: [
            {
              number: 1,
              name: 'Test',
              englishName: 'Test',
              englishNameTranslation: 'Test',
              numberOfAyahs: 1,
              revelationType: 'Meccan',
            },
          ],
        }),
      );
    vi.stubGlobal('fetch', fetchMock);

    const surahs = await fetchSurahList();

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(surahs).toHaveLength(1);
  });

  it('recovers after a transient 5xx response, without surfacing an error', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(jsonResponse({}, { ok: false, status: 503 }))
      .mockResolvedValueOnce(
        jsonResponse({
          code: 200,
          status: 'OK',
          data: [
            {
              number: 1,
              name: 'Test',
              englishName: 'Test',
              englishNameTranslation: 'Test',
              numberOfAyahs: 1,
              revelationType: 'Meccan',
            },
          ],
        }),
      );
    vi.stubGlobal('fetch', fetchMock);

    const surahs = await fetchSurahList();

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(surahs).toHaveLength(1);
  });

  it('does not retry a 4xx client error', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({}, { ok: false, status: 404 }));
    vi.stubGlobal('fetch', fetchMock);

    await expect(fetchSurahList()).rejects.toMatchObject({ status: 404 });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('throws a QuranApiError when the envelope reports a non-200 code', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(jsonResponse({ code: 400, status: 'Bad Request' })),
    );

    await expect(fetchSurahList()).rejects.toBeInstanceOf(QuranApiError);
  });

  it('throws a QuranApiError when the envelope body is not an object', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse(null)));

    await expect(fetchSurahList()).rejects.toBeInstanceOf(QuranApiError);
  });

  it('throws a QuranApiError when `data` is not an array', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(jsonResponse({ code: 200, status: 'OK', data: { oops: true } })),
    );

    await expect(fetchSurahList()).rejects.toBeInstanceOf(QuranApiError);
  });
});

describe('fetchSurah', () => {
  it('rejects invalid surah numbers without calling fetch', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    await expect(fetchSurah(0)).rejects.toBeInstanceOf(QuranApiError);
    await expect(fetchSurah(200)).rejects.toBeInstanceOf(QuranApiError);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('merges Arabic text with English and Urdu translations by ayah position', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      jsonResponse({
        code: 200,
        status: 'OK',
        data: [
          {
            number: 1,
            name: 'سُورَةُ الْفَاتِحَةِ',
            englishName: 'Al-Faatiha',
            englishNameTranslation: 'The Opening',
            revelationType: 'Meccan',
            numberOfAyahs: 2,
            ayahs: [
              { number: 1, numberInSurah: 1, text: 'بِسْمِ اللَّهِ' },
              { number: 2, numberInSurah: 2, text: 'الْحَمْدُ لِلَّهِ' },
            ],
            edition: { identifier: 'quran-uthmani' },
          },
          {
            number: 1,
            name: 'The Opening',
            englishName: 'Al-Faatiha',
            englishNameTranslation: 'The Opening',
            revelationType: 'Meccan',
            numberOfAyahs: 2,
            ayahs: [
              { number: 1, numberInSurah: 1, text: 'In the name of Allah' },
              { number: 2, numberInSurah: 2, text: 'Praise be to Allah' },
            ],
            edition: { identifier: 'en.sahih' },
          },
          {
            number: 1,
            name: 'الفاتحہ',
            englishName: 'Al-Faatiha',
            englishNameTranslation: 'The Opening',
            revelationType: 'Meccan',
            numberOfAyahs: 2,
            ayahs: [
              { number: 1, numberInSurah: 1, text: 'اللہ کے نام سے' },
              { number: 2, numberInSurah: 2, text: 'سب تعریفیں اللہ کے لیے' },
            ],
            edition: { identifier: 'ur.jalandhry' },
          },
        ],
      }),
    );
    vi.stubGlobal('fetch', fetchMock);

    const surah = await fetchSurah(1);

    expect(fetchMock.mock.calls[0][0]).toBe(
      'https://api.alquran.cloud/v1/surah/1/editions/quran-uthmani,en.sahih,ur.jalandhry',
    );
    expect(surah.number).toBe(1);
    expect(surah.ayahs).toHaveLength(2);
    expect(surah.ayahs[0]).toEqual({
      number: 1,
      numberInQuran: 1,
      arabicText: 'بِسْمِ اللَّهِ',
      translations: {
        english: 'In the name of Allah',
        urdu: 'اللہ کے نام سے',
      },
      audioUrl: 'https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3',
    });
  });

  it('throws a QuranApiError when the Arabic edition is missing', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        jsonResponse({
          code: 200,
          status: 'OK',
          data: [
            {
              number: 1,
              name: 'The Opening',
              englishName: 'Al-Faatiha',
              englishNameTranslation: 'The Opening',
              revelationType: 'Meccan',
              numberOfAyahs: 1,
              ayahs: [{ number: 1, numberInSurah: 1, text: 'In the name of Allah' }],
              edition: { identifier: 'en.sahih' },
            },
          ],
        }),
      ),
    );

    await expect(fetchSurah(1)).rejects.toBeInstanceOf(QuranApiError);
  });
});

describe('isValidJuzNumber', () => {
  it('accepts integers from 1 to 30', () => {
    expect(isValidJuzNumber(1)).toBe(true);
    expect(isValidJuzNumber(30)).toBe(true);
    expect(isValidJuzNumber(15)).toBe(true);
  });

  it('rejects out-of-range and non-integer values', () => {
    expect(isValidJuzNumber(0)).toBe(false);
    expect(isValidJuzNumber(31)).toBe(false);
    expect(isValidJuzNumber(-1)).toBe(false);
    expect(isValidJuzNumber(1.5)).toBe(false);
    expect(isValidJuzNumber(Number.NaN)).toBe(false);
  });
});

/** Mocks the real API shape: one `/juz/{n}/{edition}` request per edition. */
function stubJuzFetch(editions: Record<string, unknown[] | 'not-found'>) {
  const fetchMock = vi.fn(async (url: string) => {
    const edition = Object.keys(editions).find((id) => url.endsWith(`/${id}`));
    const ayahs = edition ? editions[edition] : undefined;
    if (!edition || ayahs === 'not-found') {
      return jsonResponse(
        { code: 404, status: 'RESOURCE_NOT_FOUND', data: 'Not found.' },
        { ok: false, status: 404 },
      );
    }
    return jsonResponse({
      code: 200,
      status: 'OK',
      data: { number: 30, ayahs, edition: { identifier: edition } },
    });
  });
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

const NAAS_SURAH = { number: 114, name: 'سُورَةُ النَّاسِ', englishName: 'An-Naas' };
const FALAQ_SURAH = { number: 113, name: 'سُورَةُ الْفَلَقِ', englishName: 'Al-Falaq' };

describe('fetchJuz', () => {
  it('rejects invalid juz numbers without calling fetch', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    await expect(fetchJuz(0)).rejects.toBeInstanceOf(QuranApiError);
    await expect(fetchJuz(31)).rejects.toBeInstanceOf(QuranApiError);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('requests each edition from the per-edition endpoint the API actually serves', async () => {
    const fetchMock = stubJuzFetch({
      'quran-uthmani': [{ number: 6231, numberInSurah: 1, text: 'قُلْ', surah: NAAS_SURAH }],
      'en.sahih': [],
      'ur.jalandhry': [],
    });

    await fetchJuz(4);

    const urls = fetchMock.mock.calls.map(([url]) => url).sort();
    expect(urls).toEqual([
      'https://api.alquran.cloud/v1/juz/4/en.sahih',
      'https://api.alquran.cloud/v1/juz/4/quran-uthmani',
      'https://api.alquran.cloud/v1/juz/4/ur.jalandhry',
    ]);
    // The multi-edition form 404s on the real API for every juz — never use it.
    expect(urls.some((url) => url.includes('/editions/'))).toBe(false);
  });

  it('maps ayahs spanning multiple surahs, matching translations by ayah number', async () => {
    stubJuzFetch({
      'quran-uthmani': [
        {
          number: 6231,
          numberInSurah: 1,
          text: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ',
          surah: NAAS_SURAH,
        },
        {
          number: 6210,
          numberInSurah: 1,
          text: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ',
          surah: FALAQ_SURAH,
        },
      ],
      // Deliberately in a different order: translations match by number, not position.
      'en.sahih': [
        { number: 6210, numberInSurah: 1, text: 'Say, "I seek refuge in the Lord of daybreak' },
        { number: 6231, numberInSurah: 1, text: 'Say, "I seek refuge in the Lord of mankind,' },
      ],
      'ur.jalandhry': [
        { number: 6231, numberInSurah: 1, text: 'اردو ترجمہ الناس 1' },
        { number: 6210, numberInSurah: 1, text: 'اردو ترجمہ الفلق 1' },
      ],
    });

    const juz = await fetchJuz(30);

    expect(juz.number).toBe(30);
    expect(juz.ayahs).toHaveLength(2);
    expect(juz.ayahs[0]).toEqual({
      number: 1,
      numberInQuran: 6231,
      arabicText: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ',
      translations: {
        english: 'Say, "I seek refuge in the Lord of mankind,',
        urdu: 'اردو ترجمہ الناس 1',
      },
      audioUrl: 'https://cdn.islamic.network/quran/audio/128/ar.alafasy/6231.mp3',
      surahNumber: 114,
      surahName: 'سُورَةُ النَّاسِ',
      surahEnglishName: 'An-Naas',
    });
    expect(juz.ayahs[1].surahNumber).toBe(113);
    expect(juz.ayahs[1].translations.english).toBe('Say, "I seek refuge in the Lord of daybreak');
  });

  it('still loads the Arabic text when a translation is unavailable', async () => {
    stubJuzFetch({
      'quran-uthmani': [{ number: 6231, numberInSurah: 1, text: 'قُلْ', surah: NAAS_SURAH }],
      'en.sahih': 'not-found',
      'ur.jalandhry': [{ number: 6231, numberInSurah: 1, text: 'اردو' }],
    });

    const juz = await fetchJuz(30);

    expect(juz.ayahs).toHaveLength(1);
    expect(juz.ayahs[0].arabicText).toBe('قُلْ');
    expect(juz.ayahs[0].translations.english).toBeUndefined();
    expect(juz.ayahs[0].translations.urdu).toBe('اردو');
  });

  it('throws a QuranApiError when the Arabic edition is unavailable', async () => {
    stubJuzFetch({
      'quran-uthmani': 'not-found',
      'en.sahih': [],
      'ur.jalandhry': [],
    });

    await expect(fetchJuz(30)).rejects.toBeInstanceOf(QuranApiError);
  });

  it('throws a QuranApiError when every ayah is missing its surah information', async () => {
    stubJuzFetch({
      'quran-uthmani': [{ number: 6231, numberInSurah: 1, text: 'قُلْ' }],
      'en.sahih': [],
      'ur.jalandhry': [],
    });

    await expect(fetchJuz(30)).rejects.toBeInstanceOf(QuranApiError);
  });

  it('skips just the one ayah missing surah information, keeping the rest', async () => {
    stubJuzFetch({
      'quran-uthmani': [
        { number: 6231, numberInSurah: 1, text: 'قُلْ' }, // missing `surah`
        {
          number: 6210,
          numberInSurah: 1,
          text: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ',
          surah: FALAQ_SURAH,
        },
      ],
      'en.sahih': [],
      'ur.jalandhry': [],
    });

    const juz = await fetchJuz(30);

    expect(juz.ayahs).toHaveLength(1);
    expect(juz.ayahs[0].surahNumber).toBe(113);
  });
});

describe('isKnownQuranApiErrorMessage', () => {
  it('recognizes every message QuranApiError actually throws', () => {
    expect(
      isKnownQuranApiErrorMessage(
        'Unable to reach the Quran data service. Check your connection and try again.',
      ),
    ).toBe(true);
    expect(isKnownQuranApiErrorMessage('The Quran data service returned an error.')).toBe(true);
    expect(isKnownQuranApiErrorMessage('Invalid surah number: 200.')).toBe(true);
    expect(isKnownQuranApiErrorMessage('Invalid juz number: 99.')).toBe(true);
  });

  it('rejects unrecognized text, such as a raw internal error message', () => {
    expect(
      isKnownQuranApiErrorMessage(
        'Minified React error #441; visit https://react.dev/errors/441 for the full message.',
      ),
    ).toBe(false);
    expect(isKnownQuranApiErrorMessage('TypeError: Cannot read properties of undefined')).toBe(
      false,
    );
    expect(isKnownQuranApiErrorMessage('')).toBe(false);
  });
});

describe('fetchVerse', () => {
  const verseEdition = (identifier: string, text: string) => ({
    text,
    numberInSurah: 6,
    surah: { number: 5 },
    edition: { identifier },
  });

  it('returns the Arabic text and both translations for one verse', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      jsonResponse({
        code: 200,
        status: 'OK',
        data: [
          verseEdition('quran-uthmani', 'arabic'),
          verseEdition('en.sahih', 'english'),
          verseEdition('ur.jalandhry', 'urdu'),
        ],
      }),
    );
    vi.stubGlobal('fetch', fetchMock);

    const verse = await fetchVerse(5, 6);

    expect(verse).toEqual({
      surahNumber: 5,
      ayahNumber: 6,
      arabicText: 'arabic',
      english: 'english',
      urdu: 'urdu',
    });
    expect(String(fetchMock.mock.calls[0][0])).toContain('/ayah/5:6/editions/');
  });

  it('still returns the Arabic when a translation is missing', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        jsonResponse({
          code: 200,
          status: 'OK',
          data: [verseEdition('quran-uthmani', 'arabic')],
        }),
      ),
    );

    const verse = await fetchVerse(5, 6);

    expect(verse.arabicText).toBe('arabic');
    expect(verse.english).toBeUndefined();
    expect(verse.urdu).toBeUndefined();
  });

  it('rejects invalid references without calling the service', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    await expect(fetchVerse(0, 1)).rejects.toThrow(/Invalid surah/);
    await expect(fetchVerse(5, 0)).rejects.toThrow(/Invalid ayah/);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('refuses a response with no Arabic text rather than showing nothing or guessing', async () => {
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValue(
          jsonResponse({ code: 200, status: 'OK', data: [verseEdition('en.sahih', 'english')] }),
        ),
    );

    await expect(fetchVerse(5, 6)).rejects.toThrow(/Arabic text/);
  });
});
