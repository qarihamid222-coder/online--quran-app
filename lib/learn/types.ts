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

/** One dua or dhikr. Its Arabic text and references come from the verified hadith data. */
export interface DuaItem {
  id: string;
  /** Id of the entry in hadith.data.json that supplies the Arabic, translations and reference. */
  hadithId: string;
  title: Bilingual;
  /** Number of repetitions, only where the hadith itself gives one. */
  count?: number;
  /** Verses (loaded live) that belong with this dua. */
  quran?: QuranRef[];
  /** Whole short surahs (loaded live) that belong with this dua. */
  surahs?: number[];
}

export interface DuaCategory {
  id: string;
  title: Bilingual;
  intro?: Bilingual;
  items: DuaItem[];
}
