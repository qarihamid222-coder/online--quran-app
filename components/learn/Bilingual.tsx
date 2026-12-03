import type { Bilingual } from '@/lib/learn/types';

const URDU_CLASSES =
  'font-nastaliq text-lg leading-[2.2] text-zinc-800 dark:text-zinc-200 [overflow-wrap:anywhere]';
const ENGLISH_CLASSES = 'text-base leading-relaxed text-zinc-700 dark:text-zinc-300';

/** English and Urdu side by side on wide screens, stacked on phones. */
export function BilingualText({ text, className = '' }: { text: Bilingual; className?: string }) {
  return (
    <div className={`grid gap-3 md:grid-cols-2 md:gap-8 ${className}`}>
      <p lang="en" className={ENGLISH_CLASSES}>
        {text.en}
      </p>
      <p lang="ur" dir="rtl" className={URDU_CLASSES}>
        {text.ur}
      </p>
    </div>
  );
}

/** A heading that shows the English title with its Urdu title beneath it. */
export function BilingualHeading({
  id,
  title,
  level = 2,
}: {
  id?: string;
  title: Bilingual;
  level?: 2 | 3;
}) {
  const Tag = level === 2 ? 'h2' : 'h3';
  return (
    <div>
      <Tag
        id={id}
        className={`font-display text-heading font-semibold tracking-tight ${
          level === 2 ? 'text-2xl sm:text-3xl' : 'text-xl'
        }`}
      >
        <span lang="en">{title.en}</span>
      </Tag>
      <p lang="ur" dir="rtl" className="font-nastaliq text-gold-text mt-1 text-xl leading-[2]">
        {title.ur}
      </p>
    </div>
  );
}
