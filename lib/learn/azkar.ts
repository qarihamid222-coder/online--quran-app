import type { Bilingual, DuaCategory } from './types';

export const AZKAR = {
  slug: 'azkar',
  path: '/learn/azkar',
  arabicTitle: 'أذكار الصباح والمساء',
  title: { en: 'Morning & Evening Azkar', ur: 'صبح و شام کے اذکار' } satisfies Bilingual,
  description:
    'Authentic morning and evening azkar in Arabic with Urdu and English translation: Sayyid al-Istighfar, the three Quls, protection duas and more — each with its hadith reference and grading.',
  intro: {
    en: 'Remembrance of Allah for the start and the end of the day. Every dhikr is shown in Arabic with its Urdu and English meaning and the hadith it comes from — the book, number and grading. A repetition count is shown only where the hadith itself gives one.',
    ur: 'دن کے آغاز اور اختتام پر اللہ کا ذکر۔ ہر ذکر عربی متن، اردو اور انگریزی ترجمے کے ساتھ اور اس حدیث کے حوالے سمیت دیا گیا ہے جس سے وہ لیا گیا ہے: کتاب، نمبر اور درجہ۔ تکرار کی تعداد صرف وہیں لکھی گئی ہے جہاں خود حدیث میں مذکور ہے۔',
  } satisfies Bilingual,

  timesNote: {
    en: 'The hadith speak of “when you enter the morning” and “when you enter the evening”. Scholars differ on the exact times; if you are unsure, ask your teacher.',
    ur: 'احادیث میں "جب تم صبح کرو" اور "جب تم شام کرو" کے الفاظ آئے ہیں۔ ان کے ٹھیک اوقات میں علماء کا اختلاف ہے؛ کوئی شبہ ہو تو اپنے استاد سے پوچھ لیں۔',
  } satisfies Bilingual,

  categories: [
    {
      id: 'both',
      title: { en: 'Morning and evening', ur: 'صبح اور شام' },
      intro: {
        en: 'Said in both the morning and the evening.',
        ur: 'صبح اور شام دونوں وقت پڑھے جاتے ہیں۔',
      },
      items: [
        {
          id: 'quls',
          hadithId: 'azkar-quls',
          title: {
            en: 'Surah al-Ikhlas, al-Falaq and an-Nas',
            ur: 'سورۃ الاخلاص، الفلق اور الناس',
          },
          count: 3,
          surahs: [112, 113, 114],
        },
        {
          id: 'sayyid',
          hadithId: 'azkar-sayyid',
          title: { en: 'Sayyid al-Istighfar', ur: 'سید الاستغفار' },
        },
        {
          id: 'protection',
          hadithId: 'azkar-protection',
          title: { en: 'Protection with Allah’s name', ur: 'اللہ کے نام سے حفاظت' },
          count: 3,
        },
        {
          id: 'subhan',
          hadithId: 'azkar-subhan',
          title: { en: 'Glorifying Allah', ur: 'اللہ کی تسبیح' },
          count: 100,
        },
      ],
    },
    {
      id: 'morning',
      title: { en: 'Morning', ur: 'صبح' },
      items: [
        {
          id: 'morning-1',
          hadithId: 'azkar-morning-1',
          title: { en: 'Entering the morning', ur: 'صبح کرتے وقت' },
        },
        {
          id: 'bika-morning',
          hadithId: 'azkar-bika-morning',
          title: { en: 'By You we reach the morning', ur: 'تیرے ہی سے ہم نے صبح کی' },
        },
        {
          id: 'knowledge',
          hadithId: 'azkar-knowledge',
          title: {
            en: 'After the Fajr prayer — knowledge, provision, deeds',
            ur: 'فجر کے بعد — علم، رزق اور عمل',
          },
        },
      ],
    },
    {
      id: 'evening',
      title: { en: 'Evening', ur: 'شام' },
      items: [
        {
          id: 'evening-1',
          hadithId: 'azkar-evening-1',
          title: { en: 'Entering the evening', ur: 'شام کرتے وقت' },
        },
        {
          id: 'evening-2',
          hadithId: 'azkar-evening-2',
          title: { en: 'The good of this night', ur: 'اس رات کی بھلائی' },
        },
        {
          id: 'bika-evening',
          hadithId: 'azkar-bika-evening',
          title: { en: 'By You we reach the evening', ur: 'تیرے ہی سے ہم نے شام کی' },
        },
        {
          id: 'kalimat',
          hadithId: 'azkar-kalimat',
          title: {
            en: 'Refuge in the perfect words of Allah',
            ur: 'اللہ کے کامل کلمات کی پناہ',
          },
        },
      ],
    },
    {
      id: 'day',
      title: { en: 'Any time during the day', ur: 'دن میں کسی بھی وقت' },
      items: [
        {
          id: 'tawhid',
          hadithId: 'azkar-tawhid',
          title: { en: 'Declaring Allah’s oneness', ur: 'توحید کا ذکر' },
          count: 100,
        },
      ],
    },
  ] satisfies DuaCategory[],

  teacherNote: {
    en: 'Other well-known azkar are not listed until their texts and gradings have been checked. Please ask your teacher about them.',
    ur: 'دیگر معروف اذکار کا متن اور درجہ جانچے جانے تک انہیں یہاں شامل نہیں کیا گیا۔ ان کے بارے میں اپنے استاد سے پوچھیں۔',
  } satisfies Bilingual,
} as const;
