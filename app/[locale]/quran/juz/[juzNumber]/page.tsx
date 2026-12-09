import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Fragment } from 'react';
import { AudioPlayerProvider } from '@/components/quran/AudioPlayerProvider';
import { AyahCard } from '@/components/quran/AyahCard';
import { AyahSearchInput } from '@/components/quran/AyahSearchInput';
import { AyahSearchProvider } from '@/components/quran/AyahSearchProvider';
import { SurahAudioControls } from '@/components/quran/SurahAudioControls';
import { SurahDivider } from '@/components/quran/SurahDivider';
import { EmptyState } from '@/components/ui/EmptyState';
import { TOTAL_JUZ, fetchJuz, isValidJuzNumber } from '@/lib/quran';

// Pages are generated the first time they are visited, then cached and refreshed
// in the background every hour (incremental static regeneration). Returning an
// empty list from generateStaticParams is what enables this for a dynamic route,
// and it means a visitor is served the cached page even if the Quran data
// service is slow or briefly unavailable. A render that fails is never cached.
export const revalidate = 3600;
export const dynamicParams = true;
// The page makes several calls to a third-party service; allow time for retries
// on hosts that cap function duration.
export const maxDuration = 30;

export function generateStaticParams() {
  return [];
}

function parseJuzNumber(juzId: string): number | null {
  const juzNumber = Number(juzId);
  return isValidJuzNumber(juzNumber) ? juzNumber : null;
}

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/quran/juz/[juzNumber]'>): Promise<Metadata> {
  const { juzNumber: juzId } = await params;
  const juzNumber = parseJuzNumber(juzId);

  if (juzNumber === null) {
    return { title: 'Juz not found' };
  }

  return {
    title: `Juz ${juzNumber}`,
    description: `Read juz ${juzNumber} of the Holy Quran with Arabic text and translations.`,
  };
}

export default async function JuzReaderPage({
  params,
}: PageProps<'/[locale]/quran/juz/[juzNumber]'>) {
  const { juzNumber: juzId } = await params;
  const juzNumber = parseJuzNumber(juzId);

  if (juzNumber === null) {
    notFound();
  }

  const juz = await fetchJuz(juzNumber);

  const previousJuz = juzNumber > 1 ? juzNumber - 1 : null;
  const nextJuz = juzNumber < TOTAL_JUZ ? juzNumber + 1 : null;

  // Global ayah numbers belonging to each surah-group, keyed by the index of
  // that group's first ayah — used so a divider can hide itself if a search
  // filters out every ayah in its group.
  const groupAyahNumbers = new Map<number, number[]>();
  let currentGroupStartIndex = 0;
  juz.ayahs.forEach((ayah, index) => {
    if (index === 0 || ayah.surahNumber !== juz.ayahs[index - 1].surahNumber) {
      currentGroupStartIndex = index;
      groupAyahNumbers.set(currentGroupStartIndex, [ayah.numberInQuran]);
    } else {
      groupAyahNumbers.get(currentGroupStartIndex)?.push(ayah.numberInQuran);
    }
  });

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <header className="border-card-border flex flex-col items-center gap-2 border-b pb-6 text-center">
        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Juz</p>
        <h1 className="font-display text-heading text-4xl font-semibold tracking-tight">
          Juz {juz.number}
        </h1>
      </header>

      {juz.ayahs.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="No verses available"
            description="This juz currently has no verses available from the Quran data service."
          />
        </div>
      ) : (
        <AudioPlayerProvider ayahs={juz.ayahs}>
          <AyahSearchProvider ayahs={juz.ayahs}>
            <SurahAudioControls />
            <AyahSearchInput />
            <ol className="mt-2">
              {juz.ayahs.map((ayah, index) => {
                const groupNumbers = groupAyahNumbers.get(index);

                return (
                  <Fragment key={ayah.numberInQuran}>
                    {groupNumbers ? (
                      <SurahDivider
                        surahNumber={ayah.surahNumber}
                        surahName={ayah.surahName}
                        surahEnglishName={ayah.surahEnglishName}
                        ayahNumbers={groupNumbers}
                      />
                    ) : null}
                    <AyahCard
                      ayah={ayah}
                      index={index}
                      surahNumber={ayah.surahNumber}
                      surahEnglishName={ayah.surahEnglishName}
                    />
                  </Fragment>
                );
              })}
            </ol>
          </AyahSearchProvider>
        </AudioPlayerProvider>
      )}

      <nav className="border-card-border mt-10 flex items-center justify-between gap-4 border-t pt-6">
        {previousJuz ? (
          <Link
            href={`/quran/juz/${previousJuz}`}
            className="text-heading hover:text-primary text-sm font-semibold dark:text-zinc-300 dark:hover:text-white"
          >
            ← Juz {previousJuz}
          </Link>
        ) : (
          <span />
        )}
        <Link
          href="/quran/juz"
          className="text-heading hover:text-primary text-sm font-semibold dark:text-zinc-300 dark:hover:text-white"
        >
          All Juz
        </Link>
        {nextJuz ? (
          <Link
            href={`/quran/juz/${nextJuz}`}
            className="text-heading hover:text-primary text-sm font-semibold dark:text-zinc-300 dark:hover:text-white"
          >
            Juz {nextJuz} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
