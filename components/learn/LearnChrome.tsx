import Link from 'next/link';
import { whatsappLink } from '@/lib/academy/contact';
import { REVIEW_NOTICE, SCHOLAR_REVIEWED } from '@/lib/learn/review';
import type { Bilingual, RulingItem } from '@/lib/learn/types';
import { GOLD_BUTTON } from '@/components/ui/buttonStyles';
import { BilingualHeading, BilingualText } from './Bilingual';

export function LearnHero({
  eyebrow,
  title,
  arabicTitle,
  intro,
}: {
  eyebrow: string;
  title: Bilingual;
  arabicTitle: string;
  intro: Bilingual;
}) {
  return (
    <header className="section-royal pattern-zellige border-card-border relative overflow-hidden border-b">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid items-end gap-4 md:grid-cols-2 md:gap-8">
          <div>
            <p className="text-gold-text text-xs font-semibold tracking-[0.2em] uppercase">
              {eyebrow}
            </p>
            <h1 className="font-display text-heading mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
              {title.en}
            </h1>
          </div>
          <div dir="rtl">
            <p lang="ar" className="font-arabic text-accent text-4xl leading-[1.6] sm:text-5xl">
              {arabicTitle}
            </p>
            <p lang="ur" className="font-nastaliq text-gold-text text-2xl leading-[2]">
              {title.ur}
            </p>
          </div>
        </div>
        <BilingualText text={intro} className="mt-6 max-w-4xl" />
      </div>
    </header>
  );
}

/** Shown on every Learn page until a qualified scholar has reviewed the wording (see lib/learn/review.ts). */
export function ReviewNotice() {
  if (SCHOLAR_REVIEWED) return null;
  return (
    <aside
      aria-label={REVIEW_NOTICE.title.en}
      className="border-accent/50 bg-accent/10 rounded-2xl border p-4 sm:p-5"
    >
      <p className="text-heading text-base font-semibold">
        {REVIEW_NOTICE.title.en}
        <span lang="ur" dir="rtl" className="font-nastaliq text-gold-text mt-1 block text-lg">
          {REVIEW_NOTICE.title.ur}
        </span>
      </p>
      <BilingualText text={REVIEW_NOTICE.body} className="mt-2 text-sm" />
    </aside>
  );
}

export interface SectionLink {
  id: string;
  label: string;
}

/** Jump links; a horizontally scrolling row on phones. */
export function SectionNav({ links }: { links: SectionLink[] }) {
  return (
    <nav aria-label="On this page" className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <ul className="flex min-w-max gap-2 sm:min-w-0 sm:flex-wrap">
        {links.map((link) => (
          <li key={link.id}>
            <a
              href={`#${link.id}`}
              className="border-card-border bg-surface text-heading hover:border-accent hover:text-primary inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold whitespace-nowrap transition-colors"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function LearnSection({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: Bilingual;
  intro?: Bilingual;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28">
      <BilingualHeading id={`${id}-title`} title={title} />
      {intro ? <BilingualText text={intro} className="mt-3" /> : null}
      <div className="mt-5 flex flex-col gap-4">{children}</div>
    </section>
  );
}

/** A bulleted list of rulings, English and Urdu side by side per item. */
export function RulingList({
  items,
  ordered = false,
}: {
  items: readonly RulingItem[];
  ordered?: boolean;
}) {
  const Tag = ordered ? 'ol' : 'ul';
  return (
    <Tag className="flex flex-col gap-3">
      {items.map((item, index) => (
        <li
          key={item.id}
          className="border-card-border bg-surface flex gap-4 rounded-2xl border p-4 sm:p-5"
        >
          <span
            aria-hidden="true"
            className="bg-accent/20 text-gold-text flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-bold"
          >
            {ordered ? index + 1 : '✦'}
          </span>
          <BilingualText text={item.text} className="min-w-0 flex-1" />
        </li>
      ))}
    </Tag>
  );
}

/** Reference list: every hadith used on the page, with its collection, number and grading. */
export function SourcesList({
  items,
}: {
  items: { id: string; reference: string; grading: string; note: string }[];
}) {
  return (
    <div className="border-card-border bg-surface overflow-x-auto rounded-2xl border">
      <table className="w-full min-w-[34rem] text-left text-sm">
        <caption className="sr-only">Hadith sources used on this page</caption>
        <thead className="text-heading border-card-border border-b">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">
              Reference
            </th>
            <th scope="col" className="px-4 py-3 font-semibold">
              Grading
            </th>
            <th scope="col" className="px-4 py-3 font-semibold">
              Used for
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="border-card-border border-b last:border-b-0">
              <td className="px-4 py-3 whitespace-nowrap text-zinc-800 dark:text-zinc-200">
                {item.reference}
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-zinc-700 dark:text-zinc-300">
                {item.grading}
              </td>
              <td className="px-4 py-3 text-zinc-700 dark:text-zinc-300">{item.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function TeacherCta({ topic }: { topic: string }) {
  return (
    <aside className="section-royal pattern-islamic border-card-border rounded-3xl border p-6 text-center sm:p-10">
      <h2 className="font-display text-heading text-2xl font-semibold sm:text-3xl">
        Learn {topic} with a teacher
      </h2>
      <p lang="ur" dir="rtl" className="font-nastaliq text-gold-text mt-1 text-xl leading-[2]">
        کسی استاد کے ساتھ سیکھیں
      </p>
      <p className="mx-auto mt-3 max-w-xl text-base text-zinc-700 dark:text-zinc-300">
        Practise with a qualified male or female teacher in a live one-to-one class. Your first 3
        days are free.
      </p>
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a
          href={whatsappLink(`Assalam o Alaikum! I would like help learning ${topic}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className={GOLD_BUTTON}
        >
          Ask on WhatsApp
        </a>
        <Link
          href="/#free-trial"
          className="border-heading/25 text-heading hover:border-accent hover:bg-accent/10 inline-flex min-h-12 items-center justify-center rounded-full border px-7 py-3 text-base font-semibold transition-colors"
        >
          Book a free trial
        </Link>
      </div>
    </aside>
  );
}

export function LearnPageNav({ other }: { other: { href: string; label: string } }) {
  return (
    <nav className="border-card-border flex flex-wrap items-center justify-between gap-4 border-t pt-6 text-sm font-medium">
      <Link
        href="/learn"
        className="hover:text-primary inline-flex min-h-11 items-center text-zinc-600 dark:text-zinc-400"
      >
        ← All learning pages
      </Link>
      <Link
        href={other.href}
        className="text-primary inline-flex min-h-11 items-center hover:underline"
      >
        {other.label} →
      </Link>
    </nav>
  );
}
