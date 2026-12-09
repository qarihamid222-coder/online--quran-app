import { whatsappLink } from '@/lib/academy/contact';
import { SECTION_IDS } from '@/lib/academy/sections';
import { getMessages } from '@/lib/i18n/server';
import { TrialForm } from './TrialForm';

export async function TrialSection() {
  const { t } = await getMessages();
  return (
    <section
      id={SECTION_IDS.trial}
      className="bg-background px-4 py-20 text-center sm:px-6 lg:py-28"
    >
      <div className="from-navy-1 to-navy-2 relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] bg-gradient-to-br px-6 py-14 shadow-2xl shadow-blue-900/25 sm:px-12">
        <div aria-hidden="true" className="pattern-islamic absolute inset-0 opacity-50" />
        <div
          aria-hidden="true"
          className="bg-accent/25 absolute -top-24 -right-24 size-72 rounded-full blur-3xl"
        />
        <div className="relative">
          <span className="bg-accent text-accent-foreground inline-block rounded-full px-4 py-1 text-xs font-semibold tracking-wide uppercase">
            {t.trial.badge}
          </span>
          <h2 className="font-display mt-5 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            {t.trial.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-blue-100">
            {t.trial.text}
          </p>
          <a
            href={whatsappLink(
              'Assalam o Alaikum! I would like to start a free 3-day trial class.',
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent text-accent-foreground mt-8 inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-semibold shadow-lg transition hover:-translate-y-0.5 hover:brightness-105"
          >
            {t.trial.whatsappButton}
            <span aria-hidden="true" className="rtl:-scale-x-100">
              →
            </span>
          </a>
        </div>
      </div>
      <p className="text-heading mt-12 text-sm font-semibold tracking-[0.18em] uppercase dark:text-zinc-300">
        {t.trial.orForm}
      </p>
      <TrialForm />
    </section>
  );
}
