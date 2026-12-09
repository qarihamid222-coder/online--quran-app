import Link from 'next/link';
import { CONTACT_EMAIL, PHONE_DISPLAY, whatsappLink } from '@/lib/academy/contact';
import { SECTION_IDS } from '@/lib/academy/sections';
import { GOLD_BUTTON, OUTLINE_BUTTON } from '@/components/ui/buttonStyles';
import { getMessages } from '@/lib/i18n/server';
import { ChatIcon, MailIcon, SparkIcon } from './icons';
import { SectionHeading } from './SectionHeading';

export async function ContactSection() {
  const { t } = await getMessages();
  return (
    <section
      id={SECTION_IDS.contact}
      className="section-royal relative overflow-hidden px-4 py-20 sm:px-6 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pattern-zellige animate-pattern-drift absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)] opacity-25"
      />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          description={t.contact.description}
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          <div className="reveal border-accent/50 from-navy-1 to-navy-2 relative flex flex-col overflow-hidden rounded-3xl border bg-gradient-to-br p-8 text-white shadow-2xl shadow-black/30 lg:col-span-2">
            <div aria-hidden="true" className="pattern-islamic absolute inset-0 opacity-30" />
            <div className="relative flex h-full flex-col lg:justify-center">
              <span className="bg-accent/15 text-accent ring-accent/40 grid size-14 place-items-center rounded-2xl ring-1">
                <ChatIcon className="size-7" />
              </span>
              <h3 className="font-display mt-6 text-3xl font-semibold">
                {t.contact.whatsappTitle}
              </h3>
              <p className="mt-3 max-w-xl text-lg leading-relaxed text-blue-100">
                {t.contact.whatsappText}
              </p>
              <p className="mt-8 text-sm tracking-wide text-blue-200">
                {t.contact.whatsappLabel}: <bdi dir="ltr">{PHONE_DISPLAY}</bdi>
              </p>
              <div className="mt-4">
                <a
                  href={whatsappLink(
                    'Assalam o Alaikum! I would like to know more about the academy.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={GOLD_BUTTON}
                >
                  {t.contact.chat}
                </a>
              </div>
            </div>
          </div>

          <ul className="grid gap-6">
            <li className="reveal border-card-border bg-surface hover:border-accent/70 rounded-3xl border p-7 shadow-sm transition duration-300 hover:-translate-y-1">
              <span className="bg-accent/15 text-gold-text ring-accent/30 grid size-12 place-items-center rounded-2xl ring-1">
                <MailIcon className="size-6" />
              </span>
              <h3 className="font-display text-heading mt-4 text-xl font-semibold">
                {t.contact.emailTitle}
              </h3>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                dir="ltr"
                className="text-primary mt-2 inline-block text-sm font-medium [overflow-wrap:anywhere] underline-offset-4 hover:underline sm:text-base lg:text-sm xl:text-base"
              >
                {CONTACT_EMAIL}
              </a>
            </li>
            <li className="reveal border-card-border bg-surface hover:border-accent/70 rounded-3xl border p-7 shadow-sm transition duration-300 hover:-translate-y-1">
              <span className="bg-accent/15 text-gold-text ring-accent/30 grid size-12 place-items-center rounded-2xl ring-1">
                <SparkIcon className="size-6" />
              </span>
              <h3 className="font-display text-heading mt-4 text-xl font-semibold">
                {t.contact.formTitle}
              </h3>
              <p className="mt-2 text-base text-zinc-600 dark:text-zinc-400">
                {t.contact.formText}
              </p>
              <Link href={`#${SECTION_IDS.trial}`} className={`${OUTLINE_BUTTON} mt-4`}>
                {t.contact.formButton}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
