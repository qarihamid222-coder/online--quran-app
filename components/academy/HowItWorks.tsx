import { SECTION_IDS } from '@/lib/academy/sections';
import { getMessages } from '@/lib/i18n/server';
import { SectionHeading } from './SectionHeading';

export async function HowItWorks() {
  const { t } = await getMessages();
  return (
    <section
      id={SECTION_IDS.howItWorks}
      className="section-royal relative overflow-hidden px-4 py-20 sm:px-6 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pattern-islamic absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_70%)] opacity-40"
      />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={t.howItWorks.eyebrow}
          title={t.howItWorks.title}
          description={t.howItWorks.description}
        />
        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {t.howItWorks.steps.map((step, index) => (
            <li
              key={step.title}
              className="reveal border-card-border bg-surface/80 hover:border-accent/70 relative rounded-3xl border p-8 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/30"
            >
              <span className="font-display text-gold-text/80 text-6xl leading-none font-semibold">
                {index + 1}
              </span>
              <h3 className="font-display text-heading mt-4 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
