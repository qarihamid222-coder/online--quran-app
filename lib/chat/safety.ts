import { PHONE_DISPLAY } from '@/lib/academy/contact';

/**
 * Scripture safety for the chat assistant.
 *
 * The assistant is an AI model, and a model can recall a verse, hadith or dua
 * with small errors that look correct. This site publishes religious text only
 * from verified sources (the Quran reader's data service and the checked
 * learning pages), so the assistant must never produce such text itself. Two
 * deterministic guards, independent of the model following its instructions:
 *
 *  1. `isScriptureRequest`: a visitor asking for a verse, hadith, dua or
 *     dhikr gets a fixed redirect and the model is never called.
 *  2. `containsUnverifiedScripture`: if a model reply still contains what
 *     looks like quoted scripture (diacritised Arabic, citations, "the
 *     Prophet said…"), it is withheld and replaced by the same redirect.
 */

export type ChatLanguage = 'en' | 'ur' | 'ar';

/** Letters that occur in Urdu but not in standard Arabic. */
const URDU_LETTERS = /[ٹڈڑںھہےگچپژک]/;
const ARABIC_SCRIPT = /[؀-ۿ]/;

export function detectLanguage(text: string): ChatLanguage {
  if (URDU_LETTERS.test(text)) return 'ur';
  if (ARABIC_SCRIPT.test(text)) return 'ar';
  return 'en';
}

// Scripture topic words in English and Roman Urdu. Any mention is redirected: for a religious
// academy it is better to send a borderline question to the teachers than to risk misquoting.
const ENGLISH_TOPIC_WORDS =
  /\b(?:du'?as?|duain|duaen|doa|hadith|hadees|hadeeth|hadis|ahadith|ayah|ayat|ayaat|azkar|adhkar|dhikr|zikr|wazifa|wazaif|tafsir|tafseer)\b/i;

const ENGLISH_REQUEST_PATTERNS: RegExp[] = [
  ENGLISH_TOPIC_WORDS,
  // "give me a verse", "recite the surah", "supplication for travel"
  /\b(?:give|tell|write|send|share|show|recite|quote|read|translate|provide|need|want)\b[^.?!]{0,50}\b(?:verses?|supplications?)\b/i,
  /\bsupplications?\s+(?:for|of|when|before|after|to|at)\b/i,
  /\bmeaning of\b[^.?!]{0,40}\b(?:verse|surah)\b/i,
  /\bwhat does (?:the )?(?:qur'?an|quran|hadith|prophet)\b/i,
  // Implicit requests: "according to the Sunnah", "what did the Prophet recommend", "what should I say when I wake up"
  /\bsunn?ah\b/i,
  /\b(?:prophet|messenger of allah|muhammad|rasulullah)\b[^.?!]{0,40}\b(?:say|said|recite|recited|recommend|recommended|taught|advise|advised|used to)\b/i,
  /\bwhat (?:should|do|can|to) (?:i|we|you|one) (?:say|recite|read)\b/i,
  /\bwhat (?:is|are) (?:the )?(?:words|prayer|prayers) (?:to|for)\b/i,
];

// Urdu and Arabic: any mention of these scripture words is redirected (erring on the safe side).
const ARABIC_SCRIPT_REQUEST =
  /دعا|دعائ|حدیث|احادیث|آیت|آیات|اذکار|وظیف|تفسیر|دعاء|أدعية|حديث|أحاديث|آية|آيات|أذكار|تفسير|ورد/;

export function isScriptureRequest(text: string): boolean {
  if (ARABIC_SCRIPT_REQUEST.test(text)) return true;
  return ENGLISH_REQUEST_PATTERNS.some((pattern) => pattern.test(text));
}

const DIACRITICS = /[ً-ْٰ]/g;
const QURANIC_ANNOTATIONS = /[ۖ-ۭ]/;

const REPLY_PATTERNS: RegExp[] = [
  // Citing hadith collections or numbers.
  /\b(?:sahih\s+)?(?:al-?\s*)?(?:bukhari|muslim|tirmidhi|abu\s+dawud|abi\s+dawud|nasa'?i|ibn\s+majah)\b/i,
  // Quran references such as "Surah 2:255" or "Quran 112:1".
  /(?:qur'?an|quran|surah|sura|ayah|ayat|verse)\s*(?:no\.?\s*)?\(?\s*\d{1,3}\s*[:.]\s*\d{1,3}/i,
  // Introductions to a quotation.
  /\b(?:allah|god)(?:\s+the\s+almighty)?\s+(?:says|said|tells us)\b/i,
  /(?:ﷺ|\(pbuh\)|peace be upon him)[^.]{0,25}\bsaid\b/i,
  /\b(?:the\s+)?(?:prophet|messenger of allah)[^.]{0,25}\b(?:said|narrated)\b/i,
  /\b(?:it is )?narrated (?:by|that)\b/i,
  /\bhadith\b[^.]{0,30}\b(?:states?|says?|narrates?|reports?)\b/i,
  /قال الله تعالى|قال رسول الله|قال النبي|يقول الله تعالى|عن النبي/,
  /اللہ تعالیٰ فرماتا ہے|رسول اللہ[^۔]{0,12}نے فرمایا|نبی کریم[^۔]{0,12}نے فرمایا|حدیث میں ہے|قرآن میں ہے|اللہ فرماتا ہے/,
];

/** Four or more vowel marks means diacritised (Quranic or dua) Arabic, not an ordinary name. */
const MAX_DIACRITICS_IN_REPLY = 3;

export function containsUnverifiedScripture(reply: string): boolean {
  if (QURANIC_ANNOTATIONS.test(reply)) return true;
  if ((reply.match(DIACRITICS) ?? []).length > MAX_DIACRITICS_IN_REPLY) return true;
  return REPLY_PATTERNS.some((pattern) => pattern.test(reply));
}

const REDIRECT_MESSAGES: Record<ChatLanguage, string> = {
  en: `To keep everything accurate, I don't quote Quran verses, hadith or duas from memory. You can read the Quran with its Arabic text and Urdu and English translations in our Quran reader (open "Surahs" in the menu), and our teachers will gladly help you with authentic duas and hadith. Message us on WhatsApp at ${PHONE_DISPLAY}.`,
  ur: `درستگی کے لیے میں قرآنی آیات، احادیث یا دعائیں یادداشت سے نقل نہیں کرتا۔ آپ ہماری ویب سائٹ کے قرآن ریڈر (مینو میں "Surahs") میں عربی متن کے ساتھ اردو اور انگریزی ترجمہ پڑھ سکتے ہیں، اور مستند دعاؤں اور احادیث کے لیے ہمارے اساتذہ آپ کی رہنمائی کریں گے۔ واٹس ایپ پر رابطہ کریں: ${PHONE_DISPLAY}۔`,
  ar: `حرصا على الدقة، لا أنقل آيات القرآن أو الأحاديث أو الأدعية من الذاكرة. يمكنك قراءة القرآن بنصه العربي مع الترجمة الأردية والإنجليزية في قارئ القرآن على موقعنا (قسم "Surahs" في القائمة)، ولمعرفة الأدعية والأحاديث الصحيحة سيساعدك معلمونا. تواصل معنا عبر واتساب: ${PHONE_DISPLAY}.`,
};

export function scriptureRedirectMessage(language: ChatLanguage): string {
  return REDIRECT_MESSAGES[language];
}
