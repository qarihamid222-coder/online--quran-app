import type { Bilingual, QuranRef, RulingItem, Step } from './types';

export interface PrayerRow {
  id: string;
  name: Bilingual;
  arabic: string;
  time: Bilingual;
  /** Rak‘ahs in the order they are prayed, e.g. before / fard / after. */
  before: Bilingual | null;
  fard: Bilingual;
  after: Bilingual | null;
}

export const SALAH = {
  slug: 'salah',
  path: '/learn/salah',
  arabicTitle: 'الصلاة',
  title: { en: 'Salah (The Prayer)', ur: 'نماز کا طریقہ' } satisfies Bilingual,
  description:
    'Learn the five daily prayers in English and Urdu — times, rak‘ahs, and a step-by-step guide to the Hanafi prayer with Quran verses and authentic hadith, each with its reference.',
  intro: {
    en: 'Salah is the second pillar of Islam and the believer’s daily meeting with Allah. This guide follows the Hanafi school, as taught at Al-Hameed Online Quran Academy. Quran verses come straight from the Quran data service, and every hadith is shown with its reference and grading.',
    ur: 'نماز اسلام کا دوسرا رکن اور مومن کی اللہ سے روزانہ ملاقات ہے۔ یہ رہنمائی فقہِ حنفی کے مطابق ہے۔ قرآنی آیات براہِ راست قرآن ڈیٹا سروس سے لی گئی ہیں اور ہر حدیث حوالے اور درجے کے ساتھ دی گئی ہے۔',
  } satisfies Bilingual,

  /** Verses on the command to pray, loaded live. */
  quranVerses: [
    { surah: 4, ayah: 103 },
    { surah: 2, ayah: 238 },
    { surah: 29, ayah: 45 },
  ] satisfies QuranRef[],

  /** Surahs shown in full in the recitation section, loaded live: al-Fatihah and al-Ikhlas. */
  recitationSurahs: [1, 112],

  timesNote: {
    en: 'Prayer times change every day and by place. Always follow your local masjid’s timetable or a trusted prayer-times app; the descriptions below only explain when each prayer begins and ends.',
    ur: 'نماز کے اوقات روزانہ اور جگہ کے لحاظ سے بدلتے ہیں۔ ہمیشہ اپنی مقامی مسجد کے نظام الاوقات یا کسی معتبر ایپ کے مطابق نماز پڑھیں؛ نیچے صرف یہ بتایا گیا ہے کہ ہر نماز کا وقت کب شروع اور ختم ہوتا ہے۔',
  } satisfies Bilingual,

  prayers: [
    {
      id: 'fajr',
      name: { en: 'Fajr', ur: 'فجر' },
      arabic: 'الفجر',
      time: {
        en: 'From true dawn until just before sunrise.',
        ur: 'صبحِ صادق سے سورج نکلنے سے ذرا پہلے تک۔',
      },
      before: { en: '2 sunnah (mu’akkadah)', ur: '۲ سنتِ مؤکدہ' },
      fard: { en: '2 fard', ur: '۲ فرض' },
      after: null,
    },
    {
      id: 'zuhr',
      name: { en: 'Zuhr', ur: 'ظہر' },
      arabic: 'الظهر',
      time: {
        en: 'From just after the sun passes its highest point until ‘Asr begins.',
        ur: 'سورج کے زوال کے فوراً بعد سے عصر کا وقت شروع ہونے تک۔',
      },
      before: { en: '4 sunnah (mu’akkadah)', ur: '۴ سنتِ مؤکدہ' },
      fard: { en: '4 fard', ur: '۴ فرض' },
      after: { en: '2 sunnah (mu’akkadah), 2 nafl', ur: '۲ سنتِ مؤکدہ، ۲ نفل' },
    },
    {
      id: 'asr',
      name: { en: '‘Asr', ur: 'عصر' },
      arabic: 'العصر',
      time: {
        en: 'In the Hanafi school, from when an object’s shadow becomes twice its length (plus its noon shadow) until sunset.',
        ur: 'فقہِ حنفی میں اس وقت سے جب ہر چیز کا سایہ (اصلی سائے کے علاوہ) دو مثل ہو جائے، غروبِ آفتاب تک۔',
      },
      before: { en: '4 sunnah (ghayr mu’akkadah)', ur: '۴ سنتِ غیر مؤکدہ' },
      fard: { en: '4 fard', ur: '۴ فرض' },
      after: null,
    },
    {
      id: 'maghrib',
      name: { en: 'Maghrib', ur: 'مغرب' },
      arabic: 'المغرب',
      time: {
        en: 'From sunset until the red and white twilight has faded.',
        ur: 'غروبِ آفتاب سے شفق (سرخی اور سفیدی) ختم ہونے تک۔',
      },
      before: null,
      fard: { en: '3 fard', ur: '۳ فرض' },
      after: { en: '2 sunnah (mu’akkadah), 2 nafl', ur: '۲ سنتِ مؤکدہ، ۲ نفل' },
    },
    {
      id: 'isha',
      name: { en: '‘Isha', ur: 'عشاء' },
      arabic: 'العشاء',
      time: {
        en: 'From when the twilight has faded until true dawn.',
        ur: 'شفق ختم ہونے کے بعد سے صبحِ صادق تک۔',
      },
      before: { en: '4 sunnah (ghayr mu’akkadah)', ur: '۴ سنتِ غیر مؤکدہ' },
      fard: { en: '4 fard', ur: '۴ فرض' },
      after: {
        en: '2 sunnah (mu’akkadah), 2 nafl, then 3 witr (wājib)',
        ur: '۲ سنتِ مؤکدہ، ۲ نفل، پھر ۳ وتر (واجب)',
      },
    },
  ] satisfies PrayerRow[],

  conditions: [
    {
      id: 'purity',
      text: {
        en: 'Purity: you are in wudu (and ghusl if needed), and your body, clothes and place of prayer are clean.',
        ur: 'طہارت: آپ باوضو ہوں (ضرورت ہو تو غسل کیا ہو) اور بدن، کپڑے اور نماز کی جگہ پاک ہو۔',
      },
    },
    {
      id: 'awrah',
      text: {
        en: 'Covering the ‘awrah: the body is properly covered.',
        ur: 'ستر چھپانا: جسم کا لازمی حصہ مناسب طور پر ڈھکا ہو۔',
      },
    },
    {
      id: 'qibla',
      text: {
        en: 'Facing the qiblah, the direction of the Ka‘bah.',
        ur: 'قبلہ رخ ہونا، یعنی کعبہ کی طرف منہ کرنا۔',
      },
    },
    {
      id: 'time',
      text: {
        en: 'The prayer is prayed within its time.',
        ur: 'نماز اپنے وقت کے اندر پڑھی جائے۔',
      },
    },
    {
      id: 'niyyah',
      text: {
        en: 'Intention: in the heart, for the specific prayer you are praying.',
        ur: 'نیت: دل میں اسی نماز کی جو آپ پڑھ رہے ہیں۔',
      },
    },
  ] satisfies RulingItem[],

  fards: [
    {
      id: 'takbir',
      text: {
        en: 'The opening takbir (Takbīr-e-Taḥrīmah).',
        ur: 'تکبیرِ تحریمہ (نماز شروع کرنے کی تکبیر)۔',
      },
    },
    { id: 'qiyam', text: { en: 'Standing (qiyām).', ur: 'قیام (کھڑے ہونا)۔' } },
    {
      id: 'qira',
      text: {
        en: 'Reciting some of the Quran (qirā’ah).',
        ur: 'قرآن کا کچھ حصہ پڑھنا (قراءت)۔',
      },
    },
    { id: 'ruku', text: { en: 'Bowing (rukū‘).', ur: 'رکوع۔' } },
    { id: 'sujud', text: { en: 'Prostration (sujūd).', ur: 'سجدہ۔' } },
    {
      id: 'qada',
      text: {
        en: 'The final sitting (qa‘dah akhīrah), long enough to recite the tashahhud.',
        ur: 'قعدۂ اخیرہ (آخری بیٹھک) اتنی دیر کہ تشہد پڑھ لی جائے۔',
      },
    },
  ] satisfies RulingItem[],

  steps: [
    {
      id: 'prepare',
      kind: 'adab',
      title: { en: 'Prepare: wudu and conditions', ur: 'تیاری: وضو اور شرائط' },
      detail: {
        en: 'Perform wudu, make sure the conditions above are met, and stand facing the qiblah. Prayer is not accepted without purification.',
        ur: 'وضو کریں، اوپر دی گئی شرائط پوری کریں اور قبلہ رخ کھڑے ہوں۔ بغیر طہارت کے نماز قبول نہیں ہوتی۔',
      },
      hadithIds: ['salah-key'],
    },
    {
      id: 'takbir',
      kind: 'fard',
      title: { en: 'Opening takbir', ur: 'تکبیرِ تحریمہ' },
      detail: {
        en: 'Make the intention, then say “Allāhu Akbar” and raise the hands to the ears (men). Hanafi men then fold the hands below the navel, right hand over left.',
        ur: 'نیت کریں، پھر "اللہ اکبر" کہتے ہوئے ہاتھ کانوں تک اٹھائیں (مرد)۔ حنفی مرد پھر ناف کے نیچے دایاں ہاتھ بائیں پر رکھ کر باندھ لیں۔',
      },
      hadithIds: ['salah-key', 'salah-steps'],
    },
    {
      id: 'thana',
      kind: 'sunnah',
      title: { en: 'Thanā’ (the opening supplication)', ur: 'ثناء (ابتدائی دعا)' },
      detail: {
        en: 'In the first rak‘ah, recite the opening supplication quietly.',
        ur: 'پہلی رکعت میں آہستہ آواز سے ثناء پڑھیں۔',
      },
      hadithIds: ['salah-thana'],
    },
    {
      id: 'fatiha',
      kind: 'wajib',
      title: { en: 'Recite al-Fātiḥah and a surah', ur: 'سورۃ الفاتحہ اور کوئی سورت پڑھیں' },
      detail: {
        en: 'Seek refuge in Allah and say Bismillah quietly, then recite Sūrat al-Fātiḥah, then another surah or at least three short verses (for example, Sūrat al-Ikhlāṣ). Reciting some Quran is fard; al-Fātiḥah and the further surah are wājib.',
        ur: 'آہستہ سے اعوذ باللہ اور بسم اللہ پڑھیں، پھر سورۃ الفاتحہ پڑھیں، پھر کوئی اور سورت یا کم از کم تین چھوٹی آیات (مثلاً سورۃ الاخلاص)۔ کچھ قرآن پڑھنا فرض ہے؛ سورۃ الفاتحہ اور ساتھ سورت ملانا واجب ہے۔',
      },
      hadithIds: ['salah-fatiha', 'salah-steps'],
    },
    {
      id: 'ruku',
      kind: 'fard',
      title: { en: 'Rukū‘ (bowing)', ur: 'رکوع' },
      detail: {
        en: 'Say “Allāhu Akbar” and bow, hands on the knees, back level. Say the tasbīḥ of rukū‘ at least three times and stay at ease.',
        ur: '"اللہ اکبر" کہہ کر رکوع میں جائیں، ہاتھ گھٹنوں پر اور کمر سیدھی رکھیں۔ رکوع کی تسبیح کم از کم تین بار پڑھیں اور اطمینان سے رہیں۔',
      },
      hadithIds: ['salah-ruku', 'salah-steps'],
    },
    {
      id: 'qawmah',
      kind: 'wajib',
      title: { en: 'Rising from rukū‘ (qawmah)', ur: 'رکوع سے اٹھنا (قومہ)' },
      detail: {
        en: 'Rise saying “Sami‘a’llāhu liman ḥamidah” (the imam, or when praying alone), stand upright, and say “Rabbanā wa lakal-ḥamd”. A follower behind the imam says only the latter.',
        ur: '"سمع اللہ لمن حمدہ" کہتے ہوئے اٹھیں (امام یا اکیلے نمازی)، سیدھے کھڑے ہوں اور "ربنا ولک الحمد" کہیں۔ امام کے پیچھے مقتدی صرف یہی دوسرا کلمہ کہتا ہے۔',
      },
      hadithIds: ['salah-tasmi', 'salah-tahmid', 'salah-steps'],
    },
    {
      id: 'sujud',
      kind: 'fard',
      title: { en: 'Sujūd (prostration)', ur: 'سجدہ' },
      detail: {
        en: 'Say “Allāhu Akbar” and go down to prostrate on seven parts: forehead with the nose, both palms, both knees and the toes of both feet. Say the tasbīḥ of sujūd at least three times, and make dua — you are closest to your Lord here.',
        ur: '"اللہ اکبر" کہتے ہوئے سات اعضاء پر سجدہ کریں: پیشانی مع ناک، دونوں ہتھیلیاں، دونوں گھٹنے اور دونوں پاؤں کی انگلیاں۔ سجدے کی تسبیح کم از کم تین بار پڑھیں اور دعا مانگیں، کیونکہ بندہ سجدے میں اپنے رب کے سب سے قریب ہوتا ہے۔',
      },
      hadithIds: ['salah-seven-bones', 'salah-sujud', 'salah-sujud-near'],
    },
    {
      id: 'jalsa',
      kind: 'wajib',
      title: { en: 'Sitting, then the second sujūd', ur: 'جلسہ، پھر دوسرا سجدہ' },
      detail: {
        en: 'Rise with “Allāhu Akbar” and sit at ease between the two prostrations, then prostrate a second time as before.',
        ur: '"اللہ اکبر" کہہ کر دو سجدوں کے درمیان اطمینان سے بیٹھیں، پھر پہلے کی طرح دوسرا سجدہ کریں۔',
      },
      hadithIds: ['salah-steps'],
    },
    {
      id: 'second',
      kind: 'adab',
      title: { en: 'The second rak‘ah', ur: 'دوسری رکعت' },
      detail: {
        en: 'Stand for the second rak‘ah with “Allāhu Akbar”. Pray it like the first, but without the thanā’.',
        ur: '"اللہ اکبر" کہہ کر دوسری رکعت کے لیے کھڑے ہوں۔ اسے پہلی کی طرح پڑھیں مگر ثناء نہ پڑھیں۔',
      },
      hadithIds: ['salah-steps'],
    },
    {
      id: 'tashahhud',
      kind: 'wajib',
      title: { en: 'Sitting: the tashahhud', ur: 'قعدہ: تشہد' },
      detail: {
        en: 'After the second sujūd of the second rak‘ah, sit and recite the tashahhud. In a two-rak‘ah prayer this is the final sitting; in three- and four-rak‘ah prayers, recite only the tashahhud here and stand for the next rak‘ah.',
        ur: 'دوسری رکعت کے دوسرے سجدے کے بعد بیٹھ کر تشہد پڑھیں۔ دو رکعت والی نماز میں یہی آخری قعدہ ہے؛ تین اور چار رکعت والی نمازوں میں یہاں صرف تشہد پڑھ کر اگلی رکعت کے لیے کھڑے ہو جائیں۔',
      },
      hadithIds: ['salah-tashahhud'],
    },
    {
      id: 'more',
      kind: 'wajib',
      title: { en: 'The third and fourth rak‘ahs', ur: 'تیسری اور چوتھی رکعت' },
      detail: {
        en: 'In the third and fourth rak‘ahs of a fard prayer, recite only al-Fātiḥah (quietly). In sunnah and nafl prayers, add a surah as well.',
        ur: 'فرض نماز کی تیسری اور چوتھی رکعت میں صرف سورۃ الفاتحہ (آہستہ) پڑھیں۔ سنت اور نفل نمازوں میں ساتھ سورت بھی ملائیں۔',
      },
    },
    {
      id: 'final',
      kind: 'fard',
      title: { en: 'The final sitting: durood and dua', ur: 'آخری قعدہ: درود اور دعا' },
      detail: {
        en: 'After the tashahhud in the final sitting, send blessings on the Prophet ﷺ (the Ṣalawāt, “Durūd Ibrāhīmī”), then make a dua.',
        ur: 'آخری قعدے میں تشہد کے بعد نبی ﷺ پر درود (درودِ ابراہیمی) پڑھیں، پھر دعا مانگیں۔',
      },
      hadithIds: ['salah-durood', 'salah-dua-masura'],
    },
    {
      id: 'salam',
      kind: 'wajib',
      title: { en: 'Ending with salām', ur: 'سلام پھیرنا' },
      detail: {
        en: 'Turn the face to the right, then the left, saying the salām each time. This ends the prayer.',
        ur: 'پہلے دائیں پھر بائیں طرف منہ پھیر کر ہر بار سلام کہیں۔ اس سے نماز ختم ہو جاتی ہے۔',
      },
      hadithIds: ['salah-salam', 'salah-key'],
    },
    {
      id: 'after',
      kind: 'adab',
      title: { en: 'After the prayer', ur: 'نماز کے بعد' },
      detail: {
        en: 'Remain a moment in remembrance of Allah and say the dua below. Other adhkār after the prayer are best learned from your teacher.',
        ur: 'کچھ دیر اللہ کے ذکر میں رہیں اور نیچے دی گئی دعا پڑھیں۔ نماز کے بعد کے دیگر اذکار اپنے استاد سے سیکھیں۔',
      },
      hadithIds: ['salah-after'],
    },
  ] satisfies Step[],

  structureNote: {
    en: 'Two rak‘ahs: sit once, at the end. Three rak‘ahs (Maghrib): sit after the second and again at the end. Four rak‘ahs: sit after the second (tashahhud only) and again at the end.',
    ur: 'دو رکعت: صرف آخر میں ایک بار بیٹھیں۔ تین رکعت (مغرب): دوسری رکعت کے بعد اور پھر آخر میں بیٹھیں۔ چار رکعت: دوسری رکعت کے بعد (صرف تشہد) اور پھر آخر میں بیٹھیں۔',
  } satisfies Bilingual,

  tips: [
    {
      id: 'calm',
      text: {
        en: 'Never rush: stay at ease in each position. The man who prayed hurriedly was told to repeat his prayer.',
        ur: 'جلدی نہ کریں: ہر رکن میں اطمینان رکھیں۔ جلدی نماز پڑھنے والے کو نماز دہرانے کا حکم دیا گیا تھا۔',
      },
    },
    {
      id: 'teacher',
      text: {
        en: 'Witr, Dua-e-Qunūt, the Friday prayer, travel prayers and the differences in posture for women are best learned in person from a teacher. Our male and female teachers are happy to help.',
        ur: 'وتر، دعائے قنوت، جمعہ، سفر کی نماز اور خواتین کے لیے ہیئت کے فرق کسی استاد سے سیکھنا بہتر ہے۔ ہمارے اساتذہ اور استانیاں خوشی سے رہنمائی کرتی ہیں۔',
      },
    },
  ] satisfies RulingItem[],

  virtueHadithIds: ['salah-five-pillars', 'salah-as-i-pray', 'salah-sujud-near', 'salah-key'],
} as const;
