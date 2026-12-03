#!/usr/bin/env node
/**
 * Re-checks every hadith published on the Learn pages against an independent
 * open dataset (fawazahmed0/hadith-api), so no Arabic text is ever published
 * from memory. For each entry in lib/learn/hadith.data.json it confirms that
 * the collection really contains a hadith with that standard number whose
 * Arabic text contains the quoted words (ignoring diacritics).
 *
 *   node scripts/verify-learn-hadith.mjs
 *
 * Needs network access to raw.githubusercontent.com. Exits non-zero on any
 * mismatch. Run it whenever lib/learn/hadith.data.json changes.
 */
import { readFile } from 'node:fs/promises';

const DATASET_BASE = 'https://raw.githubusercontent.com/fawazahmed0/hadith-api/1/editions';
const MARKS = /[ً-ٰۖ-ۭـ‌-‏]/g;

function normalise(text) {
  return text
    .replace(MARKS, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/[^ء-ي\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** The number scholars cite: Muslim uses the Abd al-Baqi number, the rest the collection number. */
function citedNumber(collection, hadith) {
  return collection === 'muslim'
    ? Math.floor(parseFloat(hadith.arabicnumber))
    : hadith.hadithnumber;
}

const entries = JSON.parse(
  await readFile(new URL('../lib/learn/hadith.data.json', import.meta.url), 'utf8'),
);

const cache = new Map();
async function loadCollection(collection) {
  if (!cache.has(collection)) {
    const response = await fetch(`${DATASET_BASE}/ara-${collection}.json`);
    if (!response.ok) throw new Error(`Could not download ara-${collection} (${response.status})`);
    cache.set(collection, (await response.json()).hadiths);
  }
  return cache.get(collection);
}

let failures = 0;
for (const entry of entries) {
  const hadiths = await loadCollection(entry.collection);
  const quoted = normalise(entry.arabic);
  const match = hadiths.find(
    (hadith) =>
      citedNumber(entry.collection, hadith) === entry.number &&
      normalise(hadith.text).includes(quoted),
  );
  if (match) {
    console.log(`ok    ${entry.id}  (${entry.collection} ${entry.number})`);
  } else {
    failures += 1;
    console.error(`FAIL  ${entry.id}  (${entry.collection} ${entry.number}) not found in dataset`);
  }
}

console.log(`\n${entries.length - failures}/${entries.length} verified`);
process.exit(failures === 0 ? 0 : 1);
