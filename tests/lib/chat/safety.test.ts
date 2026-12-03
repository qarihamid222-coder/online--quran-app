import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { POST } from '@/app/api/chat/route';
import { PHONE_DISPLAY } from '@/lib/academy/contact';
import { resetRateLimitForTests } from '@/lib/chat/rateLimit';
import {
  containsUnverifiedScripture,
  detectLanguage,
  isScriptureRequest,
  scriptureRedirectMessage,
} from '@/lib/chat/safety';
import { buildSystemPrompt } from '@/lib/chat/knowledge';

describe('isScriptureRequest', () => {
  it.each([
    'Give me a dua for travelling',
    'Please write the dua before sleeping',
    'dua for exams?',
    'Tell me a hadith about patience',
    'hadith on prayer',
    'Can you recite Ayat al-Kursi?',
    'Quote the verse about parents',
    'What does the Quran say about charity?',
    'What is the meaning of this ayah?',
    'morning azkar please',
    'Send me adhkar for the evening',
    'I need a tafsir of Surah Yasin',
    'bachon ke liye sone ki dua batayen',
    'hadees about honesty',
    'مجھے سفر کی دعا بتائیں',
    'کوئی حدیث سنائیں',
    'آیت الکرسی لکھیں',
    'اذکار صبح و شام',
    'أريد دعاء الصباح',
    'اذكر لي حديثا عن الصدق',
    'ما تفسير هذه الآية؟',
    'What should I say when I wake up in the morning according to the Sunnah?',
    'What did the Prophet recommend before sleeping?',
    'What do I recite when I enter the toilet?',
  ])('redirects "%s"', (message) => {
    expect(isScriptureRequest(message)).toBe(true);
  });

  it.each([
    'What courses do you offer?',
    'Which course is best for my 7 year old who knows no Arabic?',
    'How does the free 3-day trial work?',
    'Do you have female teachers?',
    'What are the fees for Hifz classes?',
    'Is Tajweed suitable for adults?',
    'How do I enrol my son in Noorani Qaida?',
    'Can I choose Urdu as my teaching language?',
    'Classes at 5:30 pm, is that possible?',
    'What should I bring to the trial class?',
    'What is the best age to start Hifz?',
    'فیس کتنی ہے اور فری ٹرائل کیسے لیں؟',
    'کیا آپ کے پاس خواتین اساتذہ ہیں؟',
    'هل تقدمون دروس التجويد للكبار؟',
    'كم رسوم الدورات؟',
  ])('lets the normal academy question "%s" through to the assistant', (message) => {
    expect(isScriptureRequest(message)).toBe(false);
  });
});

describe('containsUnverifiedScripture', () => {
  it('withholds diacritised Quranic or dua Arabic', () => {
    expect(
      containsUnverifiedScripture('Say: بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ before you start.'),
    ).toBe(true);
    expect(
      containsUnverifiedScripture('اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ'),
    ).toBe(true);
    expect(containsUnverifiedScripture('ٱلْحَمْدُ لِلَّهِ ۞ text')).toBe(true);
  });

  it('withholds citations and quotation introductions', () => {
    for (const reply of [
      'This is in Sahih Bukhari, hadith 6312.',
      'Narrated by Abu Huraira that the Prophet said...',
      'The Prophet (ﷺ) said that patience is half of faith.',
      'Allah says in the Quran that He is near.',
      'See Quran 2:255 for the full verse.',
      'In Surah 112:1 we read the opening.',
      'There is a hadith that states this clearly.',
      'قال رسول الله صلى الله عليه وسلم كذا',
      'اللہ تعالیٰ فرماتا ہے کہ صبر کرو',
      'رسول اللہ ﷺ نے فرمایا کہ سچ بولو',
      'حدیث میں ہے کہ نماز ضروری ہے',
    ]) {
      expect(containsUnverifiedScripture(reply), reply).toBe(true);
    }
  });

  it('lets ordinary academy answers through, including Urdu and Arabic course names', () => {
    for (const reply of [
      'We offer Noorani Qaida (نورانی قاعدہ), Nazra Quran, Tajweed and Hifz-ul-Quran, taught live one-on-one.',
      'The free 3-day trial costs nothing. Message us on WhatsApp at +92 323 7185867.',
      'فیس ہم واٹس ایپ پر ذاتی طور پر بتاتے ہیں، اور تین دن کا ٹرائل مفت ہے۔',
      'نعم، يتوفر معلمون ومعلمات، وسنؤكد لك الاختيار عبر واتساب.',
      'Tajweed is the science of reciting the Quran with correct pronunciation.',
      'Classes can be arranged at times like 5:30 pm; we confirm timings personally.',
    ]) {
      expect(containsUnverifiedScripture(reply), reply).toBe(false);
    }
  });

  it('does not withhold the redirect messages themselves', () => {
    for (const language of ['en', 'ur', 'ar'] as const) {
      expect(containsUnverifiedScripture(scriptureRedirectMessage(language))).toBe(false);
    }
  });
});

describe('redirect messages', () => {
  it('detects the language of the visitor', () => {
    expect(detectLanguage('Give me a dua')).toBe('en');
    expect(detectLanguage('مجھے دعا بتائیں')).toBe('ur');
    expect(detectLanguage('أريد دعاء الصباح')).toBe('ar');
    expect(detectLanguage('bachon ke liye dua')).toBe('en');
  });

  it('point to the Quran reader and the teachers, and never contain scripture', () => {
    for (const language of ['en', 'ur', 'ar'] as const) {
      const message = scriptureRedirectMessage(language);
      expect(message).toContain('Surahs');
      expect(message).toContain(PHONE_DISPLAY);
      expect(message).not.toMatch(/[ً-ْ]/);
    }
  });
});

describe('the assistant instructions', () => {
  it('forbid quoting scripture and point to the verified reader and teachers', () => {
    const prompt = buildSystemPrompt();
    expect(prompt).toMatch(/NEVER quote, recite, translate/);
    expect(prompt).toMatch(/hadith, dua, dhikr/);
    expect(prompt).toMatch(/Quran reader on this website/);
    expect(prompt).toMatch(/teachers on WhatsApp/);
  });
});

describe('POST /api/chat scripture safety', () => {
  const ask = (content: string) =>
    new Request('http://localhost/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '7.7.7.7' },
      body: JSON.stringify({ messages: [{ role: 'user', content }] }),
    });

  beforeEach(() => {
    resetRateLimitForTests();
    vi.stubEnv('OPENAI_API_KEY', 'sk-test');
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('answers a scripture request with the redirect and never calls the model', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    const response = await POST(ask('Give me the dua for entering the mosque'));
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.reply).toBe(scriptureRedirectMessage('en'));
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('redirects in Urdu and Arabic too, even with no API key configured', async () => {
    vi.stubEnv('OPENAI_API_KEY', '');
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    const urdu = await (await POST(ask('مجھے سونے کی دعا بتائیں'))).json();
    const arabic = await (await POST(ask('أريد دعاء الصباح'))).json();

    expect(urdu.reply).toBe(scriptureRedirectMessage('ur'));
    expect(arabic.reply).toBe(scriptureRedirectMessage('ar'));
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('withholds a model reply that contains quoted scripture and logs only that it did', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        Response.json({
          choices: [
            {
              message: {
                content: 'Of course! The Prophet (ﷺ) said: اللَّهُمَّ إِنِّي أَعُوذُ بِكَ',
              },
            },
          ],
        }),
      ),
    );

    const response = await POST(ask('Is it good to read Quran before sleep?'));
    const data = await response.json();

    expect(data.reply).toBe(scriptureRedirectMessage('en'));
    expect(JSON.stringify(data)).not.toContain('اللَّهُمَّ');
    const logged = log.mock.calls.flat().join(' ');
    expect(logged).toMatch(/withheld/);
    expect(logged).not.toContain('اللَّهُمَّ');
  });

  it('still returns a normal answer to a normal question', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        Response.json({
          choices: [
            { message: { content: 'Yes, we offer Hifz-ul-Quran for children and adults.' } },
          ],
        }),
      ),
    );

    const data = await (await POST(ask('Do you teach Hifz to children?'))).json();
    expect(data.reply).toBe('Yes, we offer Hifz-ul-Quran for children and adults.');
  });
});
