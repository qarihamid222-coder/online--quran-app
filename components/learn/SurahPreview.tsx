import Link from 'next/link';
import { fetchSurah } from '@/lib/quran/client';

/** A whole short surah (Arabic, English, Urdu) loaded live from the Quran data service. */
export async function SurahPreview({ surah }: { surah: number }) {
  let detail;
  try {
    detail = await fetchSurah(surah);
  } catch {
    detail = null;
  }

  return (
    <article className="border-card-border bg-surface rounded-2xl border p-4 shadow-sm sm:p-6">
      <header className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-heading text-xl font-semibold">
          {detail ? `Surah ${detail.englishName}` : `Surah ${surah}`}
        </h3>
        {detail ? (
          <span lang="ar" className="font-quran text-arabic-text text-2xl">
            {detail.name}
          </span>
        ) : null}
      </header>
      {detail ? (
        <ol className="mt-3 flex flex-col gap-4">
          {detail.ayahs.map((ayah) => (
            <li key={ayah.number} className="border-card-border border-t pt-4 first:border-t-0">
              <p
                lang="ar"
                dir="rtl"
                className="font-quran text-arabic-text text-3xl leading-[2.3] [overflow-wrap:anywhere]"
              >
                {ayah.arabicText}
              </p>
              <div className="mt-2 grid gap-2 md:grid-cols-2 md:gap-8">
                {ayah.translations.english ? (
                  <p lang="en" className="text-base text-zinc-700 dark:text-zinc-300">
                    {ayah.translations.english}
                  </p>
                ) : null}
                {ayah.translations.urdu ? (
                  <p
                    lang="ur"
                    dir="rtl"
                    className="font-nastaliq text-lg leading-[2.2] text-zinc-800 dark:text-zinc-200"
                  >
                    {ayah.translations.urdu}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-3 text-base text-zinc-700 dark:text-zinc-300">
          This surah could not be loaded right now. You can read it in the Quran reader.
        </p>
      )}
      <p className="border-card-border mt-4 flex flex-wrap items-center gap-x-3 border-t pt-3 text-sm text-zinc-500 dark:text-zinc-400">
        <span>Saheeh International · Fateh Muhammad Jalandhry</span>
        <Link
          href={`/quran/${surah}`}
          className="text-primary inline-flex min-h-11 items-center font-medium underline-offset-2 hover:underline sm:ml-auto"
        >
          Open in Quran reader →
        </Link>
      </p>
    </article>
  );
}
