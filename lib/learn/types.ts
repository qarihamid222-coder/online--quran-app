/** English and Urdu are always written together, so no block can ship with only one. */
export interface Bilingual {
  en: string;
  ur: string;
}

/** A verse that is loaded live from the Quran data service; its text is never stored here. */
export interface QuranRef {
  surah: number;
  ayah: number;
}

/** Hanafi ranking of an act: fard (obligatory), wajib (necessary), sunnah, or adab (good manners / reminders). */
export type StepKind = 'fard' | 'wajib' | 'sunnah' | 'adab';

export interface Step {
  id: string;
  title: Bilingual;
  detail: Bilingual;
  kind: StepKind;
  /** Hadith (ids in hadith.data.json) that support this step; shown as evidence. */
  hadithIds?: string[];
}

export interface RulingItem {
  id: string;
  text: Bilingual;
}
