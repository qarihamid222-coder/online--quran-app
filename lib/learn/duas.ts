import type { Bilingual, DuaCategory } from './types';

export const DUAS = {
  slug: 'duas',
  path: '/learn/duas',
  arabicTitle: 'الأدعية المأثورة',
  title: { en: 'Masnoon Duas', ur: 'مسنون دعائیں' } satisfies Bilingual,
  description:
    'Daily masnoon duas in Arabic with Urdu and English translation and an authentic hadith reference for each: waking and sleeping, food and clothing, travel, hardship, forgiveness and everyday moments.',
  intro: {
    en: 'Duas taught by the Prophet ﷺ for the moments of everyday life. Each one is shown in Arabic with its Urdu and English meaning, and with the hadith it comes from — the book, number and grading. Where the Quran is recited, the verses are loaded directly from the Quran data service.',
    ur: 'نبی ﷺ کی سکھائی ہوئی دعائیں، روزمرہ زندگی کے مواقع کے لیے۔ ہر دعا عربی متن، اردو اور انگریزی ترجمے کے ساتھ اور اس حدیث کے حوالے سمیت دی گئی ہے جس سے وہ لی گئی ہے: کتاب، نمبر اور درجہ۔ جہاں قرآن کی تلاوت کا ذکر ہے وہاں آیات براہِ راست قرآن ڈیٹا سروس سے لی گئی ہیں۔',
  } satisfies Bilingual,

  categories: [
    {
      id: 'sleep',
      title: { en: 'Waking and sleeping', ur: 'جاگنا اور سونا' },
      items: [
        {
          id: 'wake',
          hadithId: 'dua-wake',
          title: { en: 'On waking up', ur: 'نیند سے جاگتے وقت' },
        },
        {
          id: 'sleep-1',
          hadithId: 'dua-sleep-1',
          title: { en: 'Going to bed — short dua', ur: 'سونے سے پہلے — مختصر دعا' },
        },
        {
          id: 'sleep-2',
          hadithId: 'dua-sleep-2',
          title: {
            en: 'Going to bed — protection from punishment',
            ur: 'سونے سے پہلے — عذاب سے حفاظت',
          },
        },
        {
          id: 'sleep-3',
          hadithId: 'dua-sleep-3',
          title: { en: 'Going to bed — the longer dua', ur: 'سونے سے پہلے — طویل دعا' },
        },
        {
          id: 'ayat-kursi',
          hadithId: 'dua-ayat-kursi',
          title: { en: 'Ayat al-Kursi at bedtime', ur: 'سونے سے پہلے آیت الکرسی' },
          quran: [{ surah: 2, ayah: 255 }],
        },
        {
          id: 'quls-sleep',
          hadithId: 'dua-quls-sleep',
          title: { en: 'The three Quls at bedtime', ur: 'سونے سے پہلے تین قل' },
          surahs: [112, 113, 114],
        },
        {
          id: 'baqarah-end',
          hadithId: 'dua-baqarah-end',
          title: {
            en: 'The last two verses of Surat al-Baqarah',
            ur: 'سورۃ البقرۃ کی آخری دو آیتیں',
          },
          quran: [
            { surah: 2, ayah: 285 },
            { surah: 2, ayah: 286 },
          ],
        },
      ],
    },
    {
      id: 'food',
      title: { en: 'Food and clothing', ur: 'کھانا اور لباس' },
      items: [
        {
          id: 'eat-before',
          hadithId: 'dua-eat-before',
          title: { en: 'Before eating', ur: 'کھانے سے پہلے' },
        },
        {
          id: 'eat-after',
          hadithId: 'dua-eat-after',
          title: { en: 'After eating', ur: 'کھانے کے بعد' },
        },
        {
          id: 'clothes',
          hadithId: 'dua-clothes',
          title: { en: 'When putting on clothes', ur: 'کپڑے پہنتے وقت' },
        },
      ],
    },
    {
      id: 'going-out',
      title: { en: 'Toilet, home, mosque and travel', ur: 'بیت الخلاء، گھر، مسجد اور سفر' },
      items: [
        {
          id: 'toilet-in',
          hadithId: 'dua-toilet-in',
          title: { en: 'Entering the toilet', ur: 'بیت الخلاء میں داخل ہوتے وقت' },
        },
        {
          id: 'toilet-out',
          hadithId: 'dua-toilet-out',
          title: { en: 'Leaving the toilet', ur: 'بیت الخلاء سے نکلتے وقت' },
        },
        {
          id: 'leave-home',
          hadithId: 'dua-leave-home',
          title: { en: 'Leaving the house', ur: 'گھر سے نکلتے وقت' },
        },
        {
          id: 'mosque-in',
          hadithId: 'dua-mosque-in',
          title: { en: 'Entering the mosque', ur: 'مسجد میں داخل ہوتے وقت' },
        },
        {
          id: 'mosque-out',
          hadithId: 'dua-mosque-out',
          title: { en: 'Leaving the mosque', ur: 'مسجد سے نکلتے وقت' },
        },
        {
          id: 'adhan',
          hadithId: 'dua-adhan',
          title: { en: 'After the adhan', ur: 'اذان کے بعد' },
        },
        {
          id: 'travel-mount',
          hadithId: 'dua-travel-mount',
          title: { en: 'Boarding a vehicle', ur: 'سواری پر بیٹھتے وقت' },
        },
        {
          id: 'travel-journey',
          hadithId: 'dua-travel-journey',
          title: { en: 'Beginning a journey', ur: 'سفر شروع کرتے وقت' },
        },
      ],
    },
    {
      id: 'hardship',
      title: { en: 'Hardship and seeking refuge', ur: 'پریشانی اور پناہ' },
      items: [
        {
          id: 'distress',
          hadithId: 'dua-distress',
          title: { en: 'In times of distress', ur: 'پریشانی کے وقت' },
        },
        {
          id: 'worry',
          hadithId: 'dua-worry',
          title: { en: 'Against worry, grief and debt', ur: 'فکر، غم اور قرض سے پناہ' },
        },
        {
          id: 'grave',
          hadithId: 'dua-grave',
          title: {
            en: 'Refuge from the punishment of the grave and the trials of life',
            ur: 'قبر کے عذاب اور زندگی کے فتنوں سے پناہ',
          },
        },
      ],
    },
    {
      id: 'good',
      title: { en: 'Asking for good in both worlds', ur: 'دنیا و آخرت کی بھلائی' },
      items: [
        {
          id: 'hasana',
          hadithId: 'dua-hasana',
          title: { en: 'Good in this world and the next', ur: 'دنیا اور آخرت کی بھلائی' },
          quran: [{ surah: 2, ayah: 201 }],
        },
        {
          id: 'religion-world',
          hadithId: 'dua-religion-world',
          title: {
            en: 'Setting right religion, world and Hereafter',
            ur: 'دین، دنیا اور آخرت کی درستی',
          },
        },
        {
          id: 'guidance',
          hadithId: 'dua-guidance',
          title: { en: 'Guidance, piety and self-sufficiency', ur: 'ہدایت، تقویٰ اور بے نیازی' },
        },
        {
          id: 'remembrance',
          hadithId: 'dua-remembrance',
          title: {
            en: 'Help to remember, thank and worship Allah',
            ur: 'ذکر، شکر اور حسنِ عبادت کی توفیق',
          },
        },
        {
          id: 'firm-heart',
          hadithId: 'dua-firm-heart',
          title: { en: 'A heart firm on the religion', ur: 'دل کی دین پر ثابت قدمی' },
        },
        {
          id: 'afiyah',
          hadithId: 'dua-afiyah',
          title: { en: 'Pardon and well-being', ur: 'معافی اور عافیت' },
        },
      ],
    },
    {
      id: 'everyday',
      title: { en: 'Everyday moments', ur: 'روزمرہ مواقع' },
      items: [
        {
          id: 'sneeze',
          hadithId: 'dua-sneeze',
          title: { en: 'When sneezing', ur: 'چھینک آنے پر' },
        },
        {
          id: 'sick',
          hadithId: 'dua-sick',
          title: { en: 'Visiting the sick', ur: 'بیمار کی عیادت' },
        },
        {
          id: 'anger',
          hadithId: 'dua-anger',
          title: { en: 'When angry', ur: 'غصے کے وقت' },
        },
      ],
    },
  ] satisfies DuaCategory[],

  teacherNote: {
    en: 'Other duas (for example the Istikhara prayer, Dua-e-Qunoot and duas for particular situations) are best learned from a teacher, so they are not listed until their texts have been checked.',
    ur: 'دیگر دعائیں (مثلاً نمازِ استخارہ، دعائے قنوت اور خاص حالات کی دعائیں) کسی استاد سے سیکھنا بہتر ہے، اس لیے ان کا متن جانچے جانے تک انہیں یہاں شامل نہیں کیا گیا۔',
  } satisfies Bilingual,
} as const;
