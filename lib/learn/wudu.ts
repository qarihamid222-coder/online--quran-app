import type { Bilingual, QuranRef, RulingItem, Step } from './types';

export const WUDU = {
  slug: 'wudu',
  path: '/learn/wudu',
  arabicTitle: 'الوضوء',
  title: { en: 'Wudu (Ablution)', ur: 'وضو کا طریقہ' } satisfies Bilingual,
  description:
    'Learn wudu step by step in English and Urdu — the four fards, the sunnah method, what breaks wudu and the dua afterwards, following the Hanafi school with sourced Quran and hadith references.',
  intro: {
    en: 'Wudu is the ritual washing that prepares a Muslim to pray. This guide follows the Hanafi school, as taught at Al-Hameed Online Quran Academy, and every Quran verse and hadith is shown with its reference.',
    ur: 'وضو وہ مخصوص دھونے کا عمل ہے جو مسلمان کو نماز کے لیے تیار کرتا ہے۔ یہ رہنمائی فقہِ حنفی کے مطابق ہے اور ہر آیت اور حدیث حوالے کے ساتھ دی گئی ہے۔',
  } satisfies Bilingual,

  /** The command to perform wudu, quoted live from the Quran service. */
  quranCommand: { surah: 5, ayah: 6 } satisfies QuranRef,
  quranLove: { surah: 2, ayah: 222 } satisfies QuranRef,

  fards: [
    {
      id: 'face',
      text: {
        en: 'Wash the whole face, from the hairline of the forehead to the bottom of the chin, and from one earlobe to the other.',
        ur: 'پورا چہرہ دھونا، پیشانی کے بالوں کی ابتدا سے ٹھوڑی کے نیچے تک اور ایک کان کی لو سے دوسرے کان کی لو تک۔',
      },
    },
    {
      id: 'arms',
      text: {
        en: 'Wash both arms, including the elbows.',
        ur: 'دونوں ہاتھ کہنیوں سمیت دھونا۔',
      },
    },
    {
      id: 'head',
      text: {
        en: 'Wipe (masah) at least a quarter of the head with wet hands.',
        ur: 'گیلے ہاتھوں سے سر کے کم از کم چوتھائی حصے کا مسح کرنا۔',
      },
    },
    {
      id: 'feet',
      text: {
        en: 'Wash both feet, including the ankles.',
        ur: 'دونوں پاؤں ٹخنوں سمیت دھونا۔',
      },
    },
  ] satisfies RulingItem[],

  steps: [
    {
      id: 'niyyah',
      kind: 'sunnah',
      title: { en: 'Make the intention', ur: 'نیت کریں' },
      detail: {
        en: 'Intend in your heart to perform wudu for the sake of Allah. Saying it aloud is not required.',
        ur: 'دل میں اللہ کی رضا کے لیے وضو کی نیت کریں۔ زبان سے کہنا ضروری نہیں۔',
      },
    },
    {
      id: 'bismillah',
      kind: 'sunnah',
      title: { en: 'Say “Bismillah”', ur: 'بسم اللہ کہیں' },
      detail: {
        en: 'Begin by mentioning the name of Allah. In the Hanafi school this is a sunnah of wudu.',
        ur: 'اللہ کا نام لے کر شروع کریں۔ فقہِ حنفی میں یہ وضو کی سنت ہے۔',
      },
      hadithIds: ['wudu-bismillah'],
    },
    {
      id: 'hands',
      kind: 'sunnah',
      title: { en: 'Wash both hands', ur: 'دونوں ہاتھ دھوئیں' },
      detail: {
        en: 'Wash both hands up to the wrists three times.',
        ur: 'دونوں ہاتھ پہنچوں تک تین بار دھوئیں۔',
      },
      hadithIds: ['wudu-method'],
    },
    {
      id: 'mouth',
      kind: 'sunnah',
      title: { en: 'Rinse the mouth', ur: 'کلی کریں' },
      detail: {
        en: 'Rinse the mouth three times. Use the siwak (tooth-stick) if you have one.',
        ur: 'تین بار کلی کریں۔ مسواک ہو تو مسواک کر لیں۔',
      },
      hadithIds: ['wudu-method', 'wudu-siwak'],
    },
    {
      id: 'nose',
      kind: 'sunnah',
      title: { en: 'Clean the nose', ur: 'ناک میں پانی ڈالیں' },
      detail: {
        en: 'Sniff water gently into the nose three times and clean it.',
        ur: 'ناک میں تین بار نرمی سے پانی ڈالیں اور اسے صاف کریں۔',
      },
      hadithIds: ['wudu-method'],
    },
    {
      id: 'face',
      kind: 'fard',
      title: { en: 'Wash the face', ur: 'چہرہ دھوئیں' },
      detail: {
        en: 'Wash the whole face three times. Pass wet fingers through a thick beard (khilal).',
        ur: 'پورا چہرہ تین بار دھوئیں۔ گھنی داڑھی ہو تو گیلی انگلیوں سے خلال کریں۔',
      },
      hadithIds: ['wudu-method'],
    },
    {
      id: 'arms',
      kind: 'fard',
      title: { en: 'Wash the arms', ur: 'ہاتھ کہنیوں تک دھوئیں' },
      detail: {
        en: 'Wash the right arm and then the left, up to and including the elbows, three times each. Move rings so water reaches the skin.',
        ur: 'پہلے دایاں پھر بایاں ہاتھ کہنیوں سمیت تین تین بار دھوئیں۔ انگوٹھی ہو تو ہلا لیں تاکہ پانی کھال تک پہنچے۔',
      },
      hadithIds: ['wudu-method'],
    },
    {
      id: 'head',
      kind: 'fard',
      title: { en: 'Wipe the head and ears', ur: 'سر اور کانوں کا مسح کریں' },
      detail: {
        en: 'Wipe the head once with wet hands — at least a quarter is fard, and wiping the whole head is the sunnah. Then wipe the ears.',
        ur: 'گیلے ہاتھوں سے سر کا ایک بار مسح کریں۔ کم از کم چوتھائی سر کا مسح فرض ہے اور پورے سر کا مسح سنت ہے۔ پھر کانوں کا مسح کریں۔',
      },
      hadithIds: ['wudu-method'],
    },
    {
      id: 'feet',
      kind: 'fard',
      title: { en: 'Wash the feet', ur: 'پاؤں ٹخنوں تک دھوئیں' },
      detail: {
        en: 'Wash the right foot and then the left, up to and including the ankles, three times each. Run a wet little finger between the toes, and make sure the heels are not left dry.',
        ur: 'پہلے دایاں پھر بایاں پاؤں ٹخنوں سمیت تین تین بار دھوئیں۔ انگلیوں کے درمیان خلال کریں اور خیال رکھیں کہ ایڑیاں خشک نہ رہ جائیں۔',
      },
      hadithIds: ['wudu-method', 'wudu-heels'],
    },
    {
      id: 'dua',
      kind: 'adab',
      title: { en: 'Make the dua after wudu', ur: 'وضو کے بعد دعا پڑھیں' },
      detail: {
        en: 'After completing wudu, say the testimony of faith and the dua below.',
        ur: 'وضو مکمل کرنے کے بعد کلمۂ شہادت اور نیچے دی گئی دعا پڑھیں۔',
      },
      hadithIds: ['wudu-dua', 'wudu-dua-tawwabin'],
    },
  ] satisfies Step[],

  orderNote: {
    en: 'Keep this order, wash the right side before the left, and do not pause so long that a washed limb dries before you finish (sunnah in the Hanafi school).',
    ur: 'یہی ترتیب رکھیں، دائیں کو بائیں سے پہلے دھوئیں اور اتنا وقفہ نہ کریں کہ دھویا ہوا عضو سوکھ جائے (فقہِ حنفی میں سنت)۔',
  } satisfies Bilingual,

  nullifiers: [
    {
      id: 'passage',
      text: {
        en: 'Anything that exits from the front or back passage (urine, stool, wind).',
        ur: 'آگے یا پیچھے کے راستے سے کسی چیز کا نکلنا (پیشاب، پاخانہ، ہوا)۔',
      },
    },
    {
      id: 'blood',
      text: {
        en: 'Blood or pus flowing from the body past the place of the wound.',
        ur: 'جسم سے خون یا پیپ کا اس طرح نکلنا کہ زخم کی جگہ سے آگے بہہ جائے۔',
      },
    },
    {
      id: 'vomit',
      text: { en: 'Vomiting a mouthful.', ur: 'منہ بھر کر قے آنا۔' },
    },
    {
      id: 'sleep',
      text: {
        en: 'Sleeping lying down or leaning on something.',
        ur: 'لیٹ کر یا ٹیک لگا کر سو جانا۔',
      },
    },
    {
      id: 'faint',
      text: {
        en: 'Fainting, insanity or intoxication.',
        ur: 'بے ہوشی، پاگل پن یا نشہ۔',
      },
    },
    {
      id: 'laugh',
      text: {
        en: 'Laughing out loud during a prayer that has rukū‘ and sujūd.',
        ur: 'رکوع اور سجدے والی نماز میں قہقہہ لگا کر ہنسنا۔',
      },
    },
  ] satisfies RulingItem[],

  tips: [
    {
      id: 'barrier',
      text: {
        en: 'Anything that stops water reaching the skin — nail polish, paint, wax, thick dough — must be removed before wudu.',
        ur: 'جو چیز پانی کو کھال تک پہنچنے سے روکے، جیسے ناخن پالش، رنگ، موم یا گندھا ہوا آٹا، وضو سے پہلے اتار دیں۔',
      },
    },
    {
      id: 'ask',
      text: {
        en: 'Rulings that differ between schools, or for special situations (injury, bandage, socks, travel), are best asked of our teachers.',
        ur: 'جن مسائل میں مسالک کا اختلاف ہے یا خاص صورتیں ہیں (زخم، پٹی، موزے، سفر) ان کے لیے ہمارے اساتذہ سے پوچھیں۔',
      },
    },
  ] satisfies RulingItem[],

  /** Hadith on the merit of wudu, shown as a group. */
  virtueHadithIds: ['wudu-half-faith', 'wudu-bright', 'wudu-reward', 'wudu-required', 'salah-key'],
} as const;
