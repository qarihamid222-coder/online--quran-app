import type { Metadata } from 'next';
import { BilingualHeading } from '@/components/learn/Bilingual';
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
import { VerseCard } from '@/components/learn/VerseCard';
import { getHadith, hadithIdsOfSteps, hadithReference } from '@/lib/learn/hadith';
import { WUDU } from '@/lib/learn/wudu';

// Quran verses are loaded live and cached; refresh hourly (same as the reader).
export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'How to Perform Wudu (Ablution) — Hanafi Guide in English & Urdu',
  description: WUDU.description,
  alternates: { canonical: WUDU.path },
  openGraph: { title: 'How to Perform Wudu — English & Urdu', description: WUDU.description },
};

const SOURCES_NOTES: Record<string, string> = {
  'wudu-method': 'The method of wudu',
  'wudu-reward': 'The reward of wudu',
  'wudu-heels': 'Do not leave the heels dry',
  'wudu-siwak': 'The siwak',
  'wudu-bismillah': 'Mentioning Allah’s name',
  'wudu-dua': 'Dua after wudu',
  'wudu-dua-tawwabin': 'Dua after wudu',
  'wudu-half-faith': 'The merit of purity',
  'wudu-bright': 'The merit of wudu',
  'wudu-required': 'Wudu is needed for prayer',
  'salah-key': 'Purification and prayer',
};

export default function WuduPage() {
  const sourceIds = Array.from(new Set([...hadithIdsOfSteps(WUDU.steps), ...WUDU.virtueHadithIds]));

  return (
    <>
      <LearnHero
        eyebrow="Learn · Purification"
        title={WUDU.title}
        arabicTitle={WUDU.arabicTitle}
        intro={WUDU.intro}
      />
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-4 py-10 sm:px-6">
        <ReviewNotice />
        <SectionNav
          links={[
            { id: 'quran', label: 'In the Quran' },
            { id: 'fard', label: 'The 4 fards' },
            { id: 'method', label: 'Step by step' },
            { id: 'breaks', label: 'What breaks wudu' },
            { id: 'virtues', label: 'Virtues' },
            { id: 'sources', label: 'Sources' },
          ]}
        />

        <LearnSection id="quran" title={{ en: 'Wudu in the Quran', ur: 'قرآن میں وضو کا حکم' }}>
          <VerseCard {...WUDU.quranCommand} />
          <VerseCard {...WUDU.quranLove} />
        </LearnSection>

        <LearnSection
          id="fard"
          title={{ en: 'The four fards of wudu', ur: 'وضو کے چار فرائض' }}
          intro={{
            en: 'These four acts are named in the verse above. Wudu is not valid if any of them is missed.',
            ur: 'یہ چار کام اوپر دی گئی آیت میں مذکور ہیں۔ ان میں سے کوئی ایک بھی رہ جائے تو وضو نہیں ہوتا۔',
          }}
        >
          <RulingList ordered items={WUDU.fards} />
        </LearnSection>

        <LearnSection
          id="method"
          title={{ en: 'Wudu step by step', ur: 'وضو کا مسنون طریقہ' }}
          intro={WUDU.orderNote}
        >
          <StepList steps={WUDU.steps} idPrefix="wudu" />
        </LearnSection>

        <LearnSection
          id="breaks"
          title={{ en: 'What breaks wudu', ur: 'وضو کن چیزوں سے ٹوٹتا ہے' }}
        >
          <RulingList items={WUDU.nullifiers} />
          <BilingualHeading
            level={3}
            title={{ en: 'Good to remember', ur: 'یاد رکھنے کی باتیں' }}
          />
          <RulingList items={WUDU.tips} />
        </LearnSection>

        <LearnSection id="virtues" title={{ en: 'The virtues of wudu', ur: 'وضو کی فضیلت' }}>
          {WUDU.virtueHadithIds.map((id) => (
            <HadithCard key={id} id={id} />
          ))}
        </LearnSection>

        <LearnSection
          id="sources"
          title={{ en: 'Sources', ur: 'حوالہ جات' }}
          intro={{
            en: 'Hadith Arabic is checked word for word against an open hadith collection. Gradings of the Sunan collections are by Al-Albani; the Sahih collections of al-Bukhari and Muslim are accepted as authentic.',
            ur: 'حدیث کا عربی متن ایک کھلے حدیثی ذخیرے سے لفظ بہ لفظ جانچا گیا ہے۔ سنن کی احادیث کا درجہ البانی کے مطابق ہے؛ صحیح بخاری اور صحیح مسلم کی روایات مستند مانی جاتی ہیں۔',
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
            Quran: {WUDU.quranCommand.surah}:{WUDU.quranCommand.ayah} and {WUDU.quranLove.surah}:
            {WUDU.quranLove.ayah}, translations by Saheeh International (English) and Fateh Muhammad
            Jalandhry (Urdu).
          </p>
        </LearnSection>

        <TeacherCta topic="wudu" />
        <LearnPageNav other={{ href: '/learn/salah', label: 'Next: Salah' }} />
      </div>
    </>
  );
}
