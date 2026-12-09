import Link from 'next/link';
import { fetchVerse } from '@/lib/quran/client';
import type { QuranRef } from '@/lib/learn/types';

const TRANSLATION_CREDIT = {
  english: 'Saheeh International',
  urdu: 'Fateh Muhammad Jalandhry',
} as const;

/**
 * A Quran verse loaded live from the Quran data service — never typed into
 * the site. If the service is unreachable the card says so and links to the
 * Quran reader instead of showing anything unverified.
 */
export async function VerseCard({ surah, ayah }: QuranRef) {
  let verse;
  try {
    verse = await fetchVerse(surah, ayah);
  } catch {
    verse = null;
  }

  return (
    <figure className="border-card-border bg-surface rounded-2xl border p-4 shadow-sm sm:p-6">
      {verse ? (
        <blockquote>
          <p
            lang="ar"
            dir="rtl"
            className="font-quran text-arabic-text text-3xl leading-[2.3] [overflow-wrap:anywhere] sm:text-4xl"
          >
            {verse.arabicText}
          </p>
          <div className="mt-4 grid gap-3 md:grid-cols-2 md:gap-8">
            {verse.english ? (
              <p lang="en" className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                {verse.english}
              </p>
            ) : null}
            {verse.urdu ? (
              <p
                lang="ur"
                dir="rtl"
                className="font-nastaliq text-lg leading-[2.2] text-zinc-800 dark:text-zinc-200"
              >
                {verse.urdu}
              </p>
            ) : null}
          </div>
        </blockquote>
      ) : (
        <p className="text-base text-zinc-700 dark:text-zinc-300">
          This verse could not be loaded right now. You can read it in the Quran reader.
        </p>
      )}
      <figcaption className="border-card-border mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t pt-3 text-sm">
        <span className="text-heading font-semibold">
          Quran {surah}:{ayah}
        </span>
        {verse ? (
          <span className="text-zinc-500 dark:text-zinc-400">
            {TRANSLATION_CREDIT.english} · {TRANSLATION_CREDIT.urdu}
          </span>
        ) : null}
        <Link
          href={`/quran/${surah}`}
          className="text-primary inline-flex min-h-11 items-center font-medium underline-offset-2 hover:underline sm:ml-auto"
        >
          Open in Quran reader →
        </Link>
      </figcaption>
    </figure>
  );
}
