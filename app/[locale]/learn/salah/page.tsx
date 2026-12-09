import type { Metadata } from 'next';
import { BilingualHeading, BilingualText } from '@/components/learn/Bilingual';
import { HadithCard } from '@/components/learn/HadithCard';
import {
  LearnHero,
  LearnPageNav,
  LearnSection,
  ReviewNotice,
  RulingList,
  SectionNav,
  SourcesList,
  TeacherCta,
} from '@/components/learn/LearnChrome';
import { StepList } from '@/components/learn/StepList';
import { SurahPreview } from '@/components/learn/SurahPreview';
import { VerseCard } from '@/components/learn/VerseCard';
import { getHadith, hadithIdsOfSteps, hadithReference } from '@/lib/learn/hadith';
import { SALAH } from '@/lib/learn/salah';

// Quran verses are loaded live and cached; refresh hourly (same as the reader).
export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'How to Pray Salah — Hanafi Guide in English & Urdu',
  description: SALAH.description,
  alternates: { canonical: SALAH.path },
  openGraph: { title: 'How to Pray Salah — English & Urdu', description: SALAH.description },
};

const SOURCES_NOTES: Record<string, string> = {
  'wudu-half-faith': '',
  'salah-key': 'Purification, takbir and taslim',
  'salah-five-pillars': 'Prayer is a pillar of Islam',
  'salah-as-i-pray': 'Follow the Prophet’s way',
  'salah-steps': 'The order of the prayer',
  'salah-fatiha': 'Reciting al-Fātiḥah',
  'salah-thana': 'The opening supplication',
  'salah-ruku': 'Tasbīḥ in rukū‘',
  'salah-sujud': 'Tasbīḥ in sujūd',
  'salah-tasmi': 'Rising from rukū‘',
  'salah-tahmid': 'Rising from rukū‘',
  'salah-seven-bones': 'The seven parts of prostration',
  'salah-sujud-near': 'Dua in sujūd',
  'salah-tashahhud': 'The tashahhud',
  'salah-durood': 'Blessings on the Prophet ﷺ',
  'salah-dua-masura': 'Dua before the salām',
  'salah-salam': 'Ending the prayer',
  'salah-after': 'After the prayer',
};

export default function SalahPage() {
  const sourceIds = Array.from(
    new Set([...hadithIdsOfSteps(SALAH.steps), ...SALAH.virtueHadithIds]),
  );

  return (
    <>
      <LearnHero
        eyebrow="Learn · The Prayer"
        title={SALAH.title}
        arabicTitle={SALAH.arabicTitle}
        intro={SALAH.intro}
      />
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-4 py-10 sm:px-6">
        <ReviewNotice />
        <SectionNav
          links={[
            { id: 'quran', label: 'In the Quran' },
            { id: 'times', label: 'Times & rak‘ahs' },
            { id: 'conditions', label: 'Conditions' },
            { id: 'method', label: 'Step by step' },
            { id: 'recite', label: 'What to recite' },
            { id: 'virtues', label: 'Virtues' },
            { id: 'sources', label: 'Sources' },
          ]}
        />

        <LearnSection id="quran" title={{ en: 'Prayer in the Quran', ur: 'قرآن میں نماز کا حکم' }}>
          {SALAH.quranVerses.map((verse) => (
            <VerseCard key={`${verse.surah}:${verse.ayah}`} {...verse} />
          ))}
        </LearnSection>

        <LearnSection
          id="times"
          title={{ en: 'The five daily prayers', ur: 'پانچ وقت کی نمازیں' }}
          intro={SALAH.timesNote}
        >
          <div className="grid gap-4 md:grid-cols-2">
            {SALAH.prayers.map((prayer) => (
              <article
                key={prayer.id}
                className="border-card-border bg-surface rounded-2xl border p-4 shadow-sm sm:p-5"
              >
                <header className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-heading text-xl font-semibold">
                    {prayer.name.en}
                    <span lang="ur" className="font-nastaliq text-gold-text ms-3 text-lg">
                      {prayer.name.ur}
                    </span>
                  </h3>
                  <span lang="ar" dir="rtl" className="font-arabic text-accent text-2xl">
                    {prayer.arabic}
                  </span>
                </header>
                <BilingualText text={prayer.time} className="mt-2 text-sm" />
                <dl className="border-card-border mt-3 grid gap-2 border-t pt-3 text-sm">
                  {prayer.before ? (
                    <div className="flex flex-wrap justify-between gap-x-3">
                      <dt className="text-zinc-500 dark:text-zinc-400">Before</dt>
                      <dd className="text-heading font-medium">
                        {prayer.before.en} · <span lang="ur">{prayer.before.ur}</span>
                      </dd>
                    </div>
                  ) : null}
                  <div className="flex flex-wrap justify-between gap-x-3">
                    <dt className="text-zinc-500 dark:text-zinc-400">Fard</dt>
                    <dd className="text-emerald font-semibold">
                      {prayer.fard.en} · <span lang="ur">{prayer.fard.ur}</span>
                    </dd>
                  </div>
                  {prayer.after ? (
                    <div className="flex flex-wrap justify-between gap-x-3">
                      <dt className="text-zinc-500 dark:text-zinc-400">After</dt>
                      <dd className="text-heading font-medium">
                        {prayer.after.en} · <span lang="ur">{prayer.after.ur}</span>
                      </dd>
                    </div>
                  ) : null}
                </dl>
              </article>
            ))}
          </div>
        </LearnSection>

        <LearnSection
          id="conditions"
          title={{ en: 'Conditions and fards of prayer', ur: 'نماز کی شرائط اور فرائض' }}
        >
          <BilingualHeading level={3} title={{ en: 'Before you begin', ur: 'نماز سے پہلے' }} />
          <RulingList items={SALAH.conditions} />
          <BilingualHeading
            level={3}
            title={{ en: 'The fards inside the prayer', ur: 'نماز کے اندر کے فرائض' }}
          />
          <RulingList items={SALAH.fards} />
        </LearnSection>

        <LearnSection
          id="method"
          title={{ en: 'Prayer step by step', ur: 'نماز کا طریقہ قدم بہ قدم' }}
          intro={SALAH.structureNote}
        >
          <StepList steps={SALAH.steps} idPrefix="salah" />
          <RulingList items={SALAH.tips} />
        </LearnSection>

        <LearnSection
          id="recite"
          title={{ en: 'What to recite', ur: 'نماز میں کیا پڑھیں' }}
          intro={{
            en: 'Sūrat al-Fātiḥah is recited in every rak‘ah. Sūrat al-Ikhlāṣ is a short surah you can read after it. Both are shown here from the Quran data service.',
            ur: 'سورۃ الفاتحہ ہر رکعت میں پڑھی جاتی ہے۔ سورۃ الاخلاص ایک مختصر سورت ہے جو اس کے بعد پڑھ سکتے ہیں۔ دونوں یہاں قرآن ڈیٹا سروس سے دکھائی گئی ہیں۔',
          }}
        >
          {SALAH.recitationSurahs.map((surah) => (
            <SurahPreview key={surah} surah={surah} />
          ))}
        </LearnSection>

        <LearnSection id="virtues" title={{ en: 'The virtue of prayer', ur: 'نماز کی فضیلت' }}>
          {SALAH.virtueHadithIds.map((id) => (
            <HadithCard key={id} id={id} />
          ))}
        </LearnSection>

        <LearnSection
          id="sources"
          title={{ en: 'Sources', ur: 'حوالہ جات' }}
          intro={{
            en: 'Hadith Arabic is checked word for word against an open hadith collection. Gradings of the Sunan collections are by Al-Albani; the Sahih collections of al-Bukhari and Muslim are accepted as authentic. Hanafi rulings (times, rak‘ahs, wājib and sunnah) follow standard Hanafi manuals and are being reviewed by a scholar.',
            ur: 'حدیث کا عربی متن ایک کھلے حدیثی ذخیرے سے لفظ بہ لفظ جانچا گیا ہے۔ سنن کی احادیث کا درجہ البانی کے مطابق ہے؛ صحیح بخاری اور صحیح مسلم کی روایات مستند مانی جاتی ہیں۔ فقہِ حنفی کے مسائل (اوقات، رکعات، واجب اور سنت) معیاری حنفی کتب کے مطابق ہیں اور ایک عالمِ دین کے جائزے میں ہیں۔',
          }}
        >
          <SourcesList
            items={sourceIds.map((id) => {
              const hadith = getHadith(id);
              return {
                id,
                reference: hadithReference(hadith),
                grading: hadith.grading,
                note: SOURCES_NOTES[id] ?? '',
              };
            })}
          />
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Quran: 4:103, 2:238, 29:45, 1 (al-Fātiḥah) and 112 (al-Ikhlāṣ), translations by Saheeh
            International (English) and Fateh Muhammad Jalandhry (Urdu).
          </p>
        </LearnSection>

        <TeacherCta topic="Salah" />
        <LearnPageNav other={{ href: '/learn/wudu', label: 'Wudu guide' }} />
      </div>
    </>
  );
}
