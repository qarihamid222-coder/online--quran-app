import type { Bilingual } from './types';

export interface LearnPageInfo {
  slug: string;
  path: string;
  title: Bilingual;
  arabic: string;
  summary: Bilingual;
  /** "live" pages exist; "soon" pages are announced only — nothing is published until verified. */
  status: 'live' | 'soon';
}

export const LEARN_PAGES: LearnPageInfo[] = [
  {
    slug: 'wudu',
    path: '/learn/wudu',
    title: { en: 'Wudu (Ablution)', ur: 'وضو کا طریقہ' },
    arabic: 'الوضوء',
    summary: {
      en: 'The four fards, the sunnah method step by step, what breaks wudu, and the dua afterwards.',
      ur: 'وضو کے چار فرائض، مسنون طریقہ قدم بہ قدم، وضو توڑنے والی چیزیں اور وضو کے بعد کی دعا۔',
    },
    status: 'live',
  },
  {
    slug: 'salah',
    path: '/learn/salah',
    title: { en: 'Salah (The Prayer)', ur: 'نماز کا طریقہ' },
    arabic: 'الصلاة',
    summary: {
      en: 'The five prayers, their rak‘ahs, and a Hanafi step-by-step guide with what to recite.',
      ur: 'پانچ نمازیں، ان کی رکعات اور حنفی طریقے سے قدم بہ قدم رہنمائی مع پڑھنے کی چیزیں۔',
    },
    status: 'live',
  },
  {
    slug: 'duas',
    path: '/learn/duas',
    title: { en: 'Masnoon Duas', ur: 'مسنون دعائیں' },
    arabic: 'الأدعية',
    summary: {
      en: 'Daily duas with Arabic, Urdu and English and an authentic reference for each.',
      ur: 'روزمرہ کی دعائیں عربی، اردو اور انگریزی میں، ہر ایک کے ساتھ مستند حوالہ۔',
    },
    status: 'live',
  },
  {
    slug: 'azkar',
    path: '/learn/azkar',
    title: { en: 'Morning & Evening Azkar', ur: 'صبح و شام کے اذکار' },
    arabic: 'أذكار الصباح والمساء',
    summary: {
      en: 'Authentic morning and evening remembrance, each item with its source.',
      ur: 'صبح و شام کے مستند اذکار، ہر ذکر کے ساتھ اس کا حوالہ۔',
    },
    status: 'live',
  },
  {
    slug: 'hadith',
    path: '/learn/hadith',
    title: { en: 'Authentic Hadith', ur: 'مستند احادیث' },
    arabic: 'الأحاديث الصحيحة',
    summary: {
      en: 'A short, carefully chosen collection from the Sahih books, with references.',
      ur: 'صحیح کتب سے منتخب مختصر مجموعہ، حوالہ جات کے ساتھ۔',
    },
    status: 'soon',
  },
  {
    slug: 'kalimas',
    path: '/learn/kalimas',
    title: { en: 'The Six Kalimas', ur: 'چھ کلمے' },
    arabic: 'الكلمات الست',
    summary: {
      en: 'The six kalimas as traditionally taught, with meanings.',
      ur: 'روایتی طور پر پڑھائے جانے والے چھ کلمے، معانی کے ساتھ۔',
    },
    status: 'soon',
  },
];

export const LIVE_LEARN_PAGES = LEARN_PAGES.filter((page) => page.status === 'live');
