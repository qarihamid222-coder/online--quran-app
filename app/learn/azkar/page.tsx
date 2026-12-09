import type { Metadata } from 'next';
import { DuaPage } from '@/components/learn/DuaPage';
import { AZKAR } from '@/lib/learn/azkar';

// Quran verses are loaded live and cached; refresh hourly (same as the reader).
export const revalidate = 3600;

const TITLE = 'Morning & Evening Azkar with Urdu & English Translation and References';

export const metadata: Metadata = {
  title: TITLE,
  description: AZKAR.description,
  alternates: { canonical: AZKAR.path },
  openGraph: { title: TITLE, description: AZKAR.description },
};

export default function AzkarPage() {
  return (
    <DuaPage
      config={{
        eyebrow: 'Learn · Remembrance',
        title: AZKAR.title,
        arabicTitle: AZKAR.arabicTitle,
        intro: AZKAR.intro,
        note: AZKAR.timesNote,
        categories: AZKAR.categories,
        teacherNote: AZKAR.teacherNote,
        teacherTopic: 'azkar',
        other: { href: '/learn/duas', label: 'Masnoon Duas' },
      }}
    />
  );
}
