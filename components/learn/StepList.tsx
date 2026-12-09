import { getHadith, hadithReference } from '@/lib/learn/hadith';
import type { Step, StepKind } from '@/lib/learn/types';
import { BilingualText } from './Bilingual';
import { HadithCard } from './HadithCard';

const KIND_LABEL: Record<StepKind, { en: string; ur: string; classes: string }> = {
  fard: { en: 'Fard', ur: 'فرض', classes: 'bg-emerald/15 text-emerald' },
  wajib: { en: 'Wajib', ur: 'واجب', classes: 'bg-primary/15 text-primary' },
  sunnah: { en: 'Sunnah', ur: 'سنت', classes: 'bg-accent/20 text-gold-text' },
  adab: { en: 'Adab', ur: 'آداب', classes: 'bg-zinc-500/15 text-zinc-600 dark:text-zinc-300' },
};

/** Numbered steps, each with an expandable "evidence" panel showing its hadith. */
export function StepList({ steps, idPrefix }: { steps: readonly Step[]; idPrefix: string }) {
  return (
    <ol className="flex flex-col gap-4">
      {steps.map((step, index) => {
        const kind = KIND_LABEL[step.kind];
        return (
          <li
            key={step.id}
            id={`${idPrefix}-${step.id}`}
            className="border-card-border bg-surface scroll-mt-28 rounded-2xl border p-4 shadow-sm sm:p-6"
          >
            <div className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="bg-cta text-primary-foreground ring-accent/60 flex size-11 shrink-0 items-center justify-center rounded-full text-lg font-bold ring-2"
              >
                {index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="text-heading text-lg font-semibold">
                    <span lang="en">{step.title.en}</span>
                  </h3>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${kind.classes}`}
                  >
                    {kind.en} · <span lang="ur">{kind.ur}</span>
                  </span>
                </div>
                <p
                  lang="ur"
                  dir="rtl"
                  className="font-nastaliq text-gold-text mt-0.5 text-lg leading-[2]"
                >
                  {step.title.ur}
                </p>
                <BilingualText text={step.detail} className="mt-2" />
              </div>
            </div>

            {step.hadithIds?.length ? (
              <details className="group border-card-border mt-4 rounded-xl border">
                <summary className="text-primary flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-xl px-4 py-2 text-sm font-semibold">
                  <span>
                    Evidence from the Sunnah —{' '}
                    {step.hadithIds.map((id) => hadithReference(getHadith(id))).join(' · ')}
                  </span>
                  <span aria-hidden="true" className="transition-transform group-open:rotate-90">
                    ›
                  </span>
                </summary>
                <div className="flex flex-col gap-3 p-3 sm:p-4">
                  {step.hadithIds.map((id) => (
                    <HadithCard key={id} id={id} compact />
                  ))}
                </div>
              </details>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
