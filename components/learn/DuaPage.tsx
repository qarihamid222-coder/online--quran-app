import { BilingualText } from './Bilingual';
import { DuaCard } from './DuaCard';
import {
  LearnHero,
  LearnPageNav,
  LearnSection,
  ReviewNotice,
  SectionNav,
  SourcesList,
  TeacherCta,
} from './LearnChrome';
import { getHadith, hadithReference } from '@/lib/learn/hadith';
import type { Bilingual, DuaCategory } from '@/lib/learn/types';

export interface DuaPageConfig {
  eyebrow: string;
  title: Bilingual;
  arabicTitle: string;
  intro: Bilingual;
  note?: Bilingual;
  categories: readonly DuaCategory[];
  teacherNote: Bilingual;
  teacherTopic: string;
  other: { href: string; label: string };
}

/** The shared layout of the Masnoon Duas and Azkar pages: category chips, numbered cards, sources. */
export function DuaPage({ config }: { config: DuaPageConfig }) {
  // Running number of each card across all categories, worked out up front (no mutation while rendering).
  const firstNumber = config.categories.map((_, index) =>
    config.categories.slice(0, index).reduce((total, category) => total + category.items.length, 1),
  );
  const sources = config.categories.flatMap((category) =>
    category.items.map((item) => {
      const hadith = getHadith(item.hadithId);
      return {
        id: item.id,
        reference: hadithReference(hadith),
        grading: hadith.grading,
        note: item.title.en,
      };
    }),
  );

  return (
    <>
      <LearnHero
        eyebrow={config.eyebrow}
        title={config.title}
        arabicTitle={config.arabicTitle}
        intro={config.intro}
      />
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-4 py-10 sm:px-6">
        <ReviewNotice />
        {config.note ? <BilingualText text={config.note} /> : null}
        <SectionNav
          links={[
            ...config.categories.map((category) => ({ id: category.id, label: category.title.en })),
            { id: 'sources', label: 'Sources' },
          ]}
        />

        {config.categories.map((category, categoryIndex) => (
          <LearnSection
            key={category.id}
            id={category.id}
            title={category.title}
            intro={category.intro}
          >
            <div className="flex flex-col gap-10">
              {category.items.map((item, itemIndex) => (
                <DuaCard key={item.id} item={item} index={firstNumber[categoryIndex] + itemIndex} />
              ))}
            </div>
          </LearnSection>
        ))}

        <LearnSection
          id="sources"
          title={{ en: 'Sources', ur: 'حوالہ جات' }}
          intro={{
            en: 'Arabic text is checked word for word against an open hadith collection. Gradings of the Sunan collections are by Al-Albani; the Sahih collections of al-Bukhari and Muslim are accepted as authentic. The English and Urdu translations are the academy’s own and are being reviewed by a scholar.',
            ur: 'عربی متن ایک کھلے حدیثی ذخیرے سے لفظ بہ لفظ جانچا گیا ہے۔ سنن کی احادیث کا درجہ البانی کے مطابق ہے؛ صحیح بخاری اور صحیح مسلم کی روایات مستند مانی جاتی ہیں۔ انگریزی و اردو ترجمہ ادارے کا اپنا ہے اور ایک عالمِ دین کے جائزے میں ہے۔',
          }}
        >
          <SourcesList items={sources} />
          <BilingualText text={config.teacherNote} />
        </LearnSection>

        <TeacherCta topic={config.teacherTopic} />
        <LearnPageNav other={config.other} />
      </div>
    </>
  );
}
