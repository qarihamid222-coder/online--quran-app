import { whatsappLink } from '@/lib/academy/contact';
import { SECTION_IDS } from '@/lib/academy/sections';
import { GOLD_BUTTON, OUTLINE_BUTTON } from '@/components/ui/buttonStyles';
import { getMessages } from '@/lib/i18n/server';
import { CheckIcon, UsersIcon } from './icons';
import { SectionHeading } from './SectionHeading';

export async function TeachersSection() {
  const { t } = await getMessages();
  const teacherTypes = [
    { ...t.teachers.male, message: 'a male teacher' },
    { ...t.teachers.female, message: 'a female teacher' },
  ];
  return (
    <section id={SECTION_IDS.teachers} className="relative px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={t.teachers.eyebrow}
          title={t.teachers.title}
          description={t.teachers.description}
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <ul className="grid gap-6 sm:grid-cols-2">
            {teacherTypes.map((type) => (
              <li
                key={type.title}
                className="reveal border-card-border bg-surface hover:border-accent/70 flex flex-col rounded-3xl border p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/30"
              >
                <span className="bg-accent/15 text-gold-text ring-accent/30 grid size-14 place-items-center rounded-2xl ring-1">
                  <UsersIcon className="size-7" />
                </span>
                <h3 className="font-display text-heading mt-6 text-2xl font-semibold">
                  {type.title}
                </h3>
                <p className="mt-3 flex-1 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {type.text}
                </p>
                <a
                  href={whatsappLink(
                    `Assalam o Alaikum! I would like to request ${type.message} for a free 3-day trial class.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${OUTLINE_BUTTON} mt-6`}
                >
                  {type.request}
                </a>
              </li>
            ))}
          </ul>

          <div className="reveal border-accent/40 from-navy-1 to-navy-2 relative overflow-hidden rounded-3xl border bg-gradient-to-br p-8 text-white shadow-2xl shadow-black/30">
            <div aria-hidden="true" className="pattern-islamic absolute inset-0 opacity-40" />
            <div className="relative">
              <h3 className="font-display text-2xl font-semibold">{t.teachers.matchTitle}</h3>
              <ol className="mt-6 space-y-4">
                {t.teachers.matchSteps.map((step) => (
                  <li key={step} className="flex gap-3 text-base leading-relaxed text-blue-100">
                    <CheckIcon className="text-accent mt-1 size-5 shrink-0" />
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <a
                href={whatsappLink(
                  'Assalam o Alaikum! I would like to start a free 3-day trial class.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={`${GOLD_BUTTON} mt-8`}
              >
                {t.common.startTrial}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
