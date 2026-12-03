import { getHadith, hadithReference } from '@/lib/learn/hadith';

/**
 * A hadith with its Arabic, English and Urdu, its collection and number, and
 * its grading. The Arabic is word-for-word from the verified dataset.
 */
export function HadithCard({ id, compact = false }: { id: string; compact?: boolean }) {
  const hadith = getHadith(id);
  return (
    <figure
      id={`hadith-${hadith.id}`}
      className="border-card-border bg-surface rounded-2xl border p-4 shadow-sm sm:p-6"
    >
      <blockquote>
        <p
          lang="ar"
          dir="rtl"
          className={`font-arabic text-arabic-text leading-[2.2] [overflow-wrap:anywhere] ${
            compact ? 'text-2xl' : 'text-2xl sm:text-3xl'
          }`}
        >
          {hadith.arabic}
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-2 md:gap-8">
          <p lang="en" className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
            {hadith.english}
          </p>
          <p
            lang="ur"
            dir="rtl"
            className="font-nastaliq text-lg leading-[2.2] text-zinc-800 dark:text-zinc-200"
          >
            {hadith.urdu}
          </p>
        </div>
      </blockquote>
      <figcaption className="border-card-border mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t pt-3 text-sm">
        <span className="text-heading font-semibold">{hadithReference(hadith)}</span>
        <span className="bg-emerald/15 text-emerald rounded-full px-2.5 py-0.5 text-xs font-semibold">
          {hadith.grading}
        </span>
        <span className="text-zinc-500 dark:text-zinc-400">
          {hadith.gradedBy === 'Al-Albani' ? 'Graded by Al-Albani' : hadith.gradedBy}
        </span>
      </figcaption>
    </figure>
  );
}
