/**
 * Review state of the Learn pages. Quran text is loaded live from the Quran
 * data service, and every hadith is checked word-for-word against an open
 * dataset — but the academy's own English/Urdu wording and its Hanafi rulings
 * still need sign-off from a qualified scholar. Until `SCHOLAR_REVIEWED` is
 * set to true (by a person, after that review), every Learn page carries a
 * visible notice saying so.
 */
export const SCHOLAR_REVIEWED = false;

export const REVIEW_NOTICE = {
  title: {
    en: 'Preview — awaiting scholar review',
    ur: 'ابتدائی نسخہ — عالمِ دین کے جائزے کا منتظر',
  },
  body: {
    en: 'Quran verses are loaded directly from the Quran data service. Every hadith is checked word for word against an open hadith collection and shown with its reference and grading. The English and Urdu explanations and the Hanafi rulings are still being reviewed by a qualified scholar. For any question, please ask our teachers.',
    ur: 'قرآنی آیات براہِ راست قرآن ڈیٹا سروس سے لی جاتی ہیں۔ ہر حدیث کا عربی متن ایک کھلے حدیثی ذخیرے سے لفظ بہ لفظ جانچا گیا ہے اور حوالہ و درجہ کے ساتھ دکھایا گیا ہے۔ انگریزی و اردو وضاحتیں اور فقہِ حنفی کے مسائل ابھی ایک مستند عالمِ دین کے جائزے میں ہیں۔ کسی بھی سوال کے لیے ہمارے اساتذہ سے رابطہ کریں۔',
  },
} as const;
