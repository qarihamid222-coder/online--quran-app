import data from './hadith.data.json';

/**
 * A hadith published on the Learn pages. `arabic` is cut word-for-word, with
 * its diacritics, from an open hadith dataset; `scripts/verify-learn-hadith.mjs`
 * re-checks every entry against that dataset. The English and Urdu lines are
 * the academy's own wording and are reviewed separately (see lib/learn/review.ts).
 */
export interface Hadith {
  id: string;
  collection: 'bukhari' | 'muslim' | 'abudawud' | 'tirmidhi' | 'nasai' | 'ibnmajah';
  collectionName: string;
  number: number;
  /** "Sahih" for the Sahih collections, otherwise the grading by Al-Albani. */
  grading: string;
  gradedBy: string;
  arabic: string;
  english: string;
  urdu: string;
  source: string;
}

export const HADITH_LIST = data as Hadith[];

/** Only hadith graded Sahih or Hasan may be published. */
export const PUBLISHABLE_GRADINGS = ['Sahih', 'Hasan', 'Hasan Sahih'] as const;

const BY_ID = new Map(HADITH_LIST.map((hadith) => [hadith.id, hadith]));

export function getHadith(id: string): Hadith {
  const hadith = BY_ID.get(id);
  if (!hadith) {
    throw new Error(`Unknown hadith id "${id}" — add it to lib/learn/hadith.data.json first.`);
  }
  return hadith;
}

/** e.g. "Sahih al-Bukhari, no. 159". */
export function hadithReference(hadith: Hadith): string {
  return `${hadith.collectionName}, no. ${hadith.number}`;
}

/** Every hadith id used by a list of steps, without duplicates, in order of first use. */
export function hadithIdsOfSteps(steps: readonly { hadithIds?: readonly string[] }[]): string[] {
  return Array.from(new Set(steps.flatMap((step) => step.hadithIds ?? [])));
}
