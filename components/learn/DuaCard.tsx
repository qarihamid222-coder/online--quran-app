import { HadithCard } from './HadithCard';
import { RepeatCounter } from './RepeatCounter';
import { SurahPreview } from './SurahPreview';
import { VerseCard } from './VerseCard';
import type { DuaItem } from '@/lib/learn/types';

/** One dua or dhikr: its title, any live Quran text, the verified Arabic with translations and its reference. */
export function DuaCard({ item, index }: { item: DuaItem; index: number }) {
  return (
    <article
      id={`dua-${item.id}`}
      aria-labelledby={`dua-${item.id}-title`}
      className="scroll-mt-28"
    >
      <header className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2">
        <span
          aria-hidden="true"
          className="bg-cta text-primary-foreground ring-accent/60 flex size-10 shrink-0 items-center justify-center rounded-full text-base font-bold ring-2"
        >
          {index}
        </span>
        <div className="min-w-0 flex-1">
          <h3 id={`dua-${item.id}-title`} className="text-heading text-lg font-semibold">
            <span lang="en">{item.title.en}</span>
          </h3>
          <p lang="ur" dir="rtl" className="font-nastaliq text-gold-text text-lg leading-[2]">
            {item.title.ur}
          </p>
        </div>
        {item.count ? (
          <span className="bg-accent/20 text-gold-text rounded-full px-3 py-1 text-sm font-semibold">
            ×{item.count}
          </span>
        ) : null}
      </header>

      {item.quran?.length || item.surahs?.length ? (
        <div className="mb-3 flex flex-col gap-3">
          {item.quran?.map((verse) => (
            <VerseCard key={`${verse.surah}:${verse.ayah}`} {...verse} />
          ))}
          {item.surahs?.map((surah) => (
            <SurahPreview key={surah} surah={surah} />
          ))}
        </div>
      ) : null}

      <HadithCard id={item.hadithId} />
      {item.count && item.count > 1 ? <RepeatCounter target={item.count} /> : null}
    </article>
  );
}
