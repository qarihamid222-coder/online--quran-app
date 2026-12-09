# Learn pages — content rules

Nothing religious is published from memory.

| Content                                 | Where it comes from                                                                                                                                                                        |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Quran verses, English and Urdu          | Loaded live from the Quran data service (`fetchVerse` / `fetchSurah`), the same source as the reader. Translators are credited on every card. Quranic Arabic is never typed into the repo. |
| Hadith Arabic                           | `hadith.data.json`, cut word for word (with diacritics) from the open `fawazahmed0/hadith-api` dataset.                                                                                    |
| Hadith reference and grading            | Standard collection number. Bukhari/Muslim are Sahih; the Sunan books carry Al-Albani's grading. Only Sahih/Hasan may be published (a test enforces it).                                   |
| English/Urdu wording and Hanafi rulings | The academy's own text. Shown with a visible "awaiting scholar review" notice until `SCHOLAR_REVIEWED` in `review.ts` is set to `true` by a person after a qualified scholar signs off.    |

## Adding or changing a hadith

1. Add the entry to `hadith.data.json` (Arabic copied from the dataset, not retyped).
2. Run `npm run verify:hadith` — it re-downloads the dataset and confirms every entry (needs network).
3. Run `npm test` — it checks references, gradings, bilingual completeness and that no vowel-marked Arabic is typed into the content files.

If a text cannot be matched, a teacher-led note is used instead of publishing it.
