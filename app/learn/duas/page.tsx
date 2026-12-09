import type { Metadata } from 'next';
import { DuaPage } from '@/components/learn/DuaPage';
import { DUAS } from '@/lib/learn/duas';

// Quran verses are loaded live and cached; refresh hourly (same as the reader).
export const revalidate = 3600;

const TITLE = 'Masnoon Duas with Urdu & English Translation and Hadith References';

export const metadata: Metadata = {
  title: TITLE,
  description: DUAS.description,
  alternates: { canonical: DUAS.path },
  openGraph: { title: TITLE, description: DUAS.description },
};

export default function DuasPage() {
  return (
    <DuaPage
      config={{
        eyebrow: 'Learn · Daily Duas',
        title: DUAS.title,
        arabicTitle: DUAS.arabicTitle,
        intro: DUAS.intro,
        categories: DUAS.categories,
        teacherNote: DUAS.teacherNote,
        teacherTopic: 'duas',
        other: { href: '/learn/azkar', label: 'Next: Morning & Evening Azkar' },
      }}
    />
  );
}
