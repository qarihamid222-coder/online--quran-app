import type { Metadata } from 'next';
import Link from 'next/link';
import { BilingualText } from '@/components/learn/Bilingual';
import { LearnHero, ReviewNotice, TeacherCta } from '@/components/learn/LearnChrome';
import { LEARN_PAGES } from '@/lib/learn/pages';

const DESCRIPTION =
  'Free Islamic learning pages in English and Urdu from Al-Hameed Online Quran Academy: how to perform wudu, how to pray salah in the Hanafi way, with Quran and hadith references.';

export const metadata: Metadata = {
  title: 'Learn Islam — Wudu, Salah and more in English & Urdu',
  description: DESCRIPTION,
  alternates: { canonical: '/learn' },
  openGraph: { title: 'Learn Islam — English & Urdu', description: DESCRIPTION },
};

export default function LearnHubPage() {
  return (
    <>
      <LearnHero
        eyebrow="Al-Hameed Online Quran Academy"
        title={{ en: 'Learn Islam', ur: 'اسلام سیکھیں' }}
        arabicTitle="تعلّم"
        intro={{
          en: 'Clear, step-by-step guides in English and Urdu, following the Hanafi school. Quran verses come straight from the Quran data service, and every hadith is shown with its reference and grading. Nothing is published until it has been checked.',
          ur: 'انگریزی اور اردو میں واضح، قدم بہ قدم رہنمائی، فقہِ حنفی کے مطابق۔ قرآنی آیات براہِ راست قرآن ڈیٹا سروس سے لی جاتی ہیں اور ہر حدیث حوالے اور درجے کے ساتھ دی جاتی ہے۔ کوئی بھی مواد جانچ کے بغیر شائع نہیں کیا جاتا۔',
        }}
      />
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-4 py-10 sm:px-6">
        <ReviewNotice />

        <ul className="grid gap-5 sm:grid-cols-2">
          {LEARN_PAGES.map((page) => {
            const live = page.status === 'live';
            const body = (
              <>
                <span
                  lang="ar"
                  dir="rtl"
                  className="font-arabic text-accent text-3xl leading-[1.6]"
                  aria-hidden="true"
                >
                  {page.arabic}
                </span>
                <h2 className="font-display text-heading mt-2 text-2xl font-semibold">
                  {page.title.en}
                </h2>
                <p lang="ur" dir="rtl" className="font-nastaliq text-gold-text text-xl leading-[2]">
                  {page.title.ur}
                </p>
                <BilingualText text={page.summary} className="mt-3 text-sm md:grid-cols-1" />
                <p
                  className={`mt-4 text-sm font-semibold ${
                    live ? 'text-primary' : 'text-zinc-500 dark:text-zinc-400'
                  }`}
                >
                  {live ? 'Open the guide →' : 'In preparation — published once verified'}
                </p>
              </>
            );
            return (
              <li key={page.slug}>
                {live ? (
                  <Link
                    href={page.path}
                    className="border-card-border bg-surface hover:border-accent block h-full rounded-3xl border p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    {body}
                  </Link>
                ) : (
                  <div
                    aria-label={`${page.title.en} (coming soon)`}
                    className="border-card-border bg-surface-soft h-full rounded-3xl border border-dashed p-6 opacity-80"
                  >
                    {body}
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <TeacherCta topic="Islam" />
      </div>
    </>
  );
}
