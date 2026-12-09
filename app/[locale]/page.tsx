import { AboutSection } from '@/components/academy/AboutSection';
import { AudienceSection } from '@/components/academy/AudienceSection';
import { ContactSection } from '@/components/academy/ContactSection';
import { CoursesSection } from '@/components/academy/CoursesSection';
import { Hero } from '@/components/academy/Hero';
import { FaqSection } from '@/components/academy/FaqSection';
import { HowItWorks } from '@/components/academy/HowItWorks';
import { TeachersSection } from '@/components/academy/TeachersSection';
import { TestimonialsSection } from '@/components/academy/TestimonialsSection';
import { TrialSection } from '@/components/academy/TrialSection';
import { CONTACT_EMAIL, PHONE_DISPLAY } from '@/lib/academy/contact';
import { COURSES } from '@/lib/academy/courses';
import { HTML_LANG, type Locale } from '@/lib/i18n/config';
import { courseText, localizedFaq } from '@/lib/i18n/content';
import { MESSAGES } from '@/lib/i18n/messages';
import { getLocale } from '@/lib/i18n/server';

// Structured data built only from facts already on the site, in the visitor's language.
function organizationJsonLd(locale: Locale) {
  const t = MESSAGES[locale];
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: t.brand.name,
    description: t.meta.description,
    inLanguage: HTML_LANG[locale],
    email: CONTACT_EMAIL,
    telephone: PHONE_DISPLAY,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: t.nav.courses,
      itemListElement: COURSES.map((course) => ({
        '@type': 'Course',
        name: courseText(t, course).name,
        description: courseText(t, course).description,
        provider: { '@type': 'EducationalOrganization', name: t.brand.name },
      })),
    },
  };
}

// FAQPage structured data from the same questions and answers shown on the page.
function faqJsonLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: HTML_LANG[locale],
    mainEntity: localizedFaq(MESSAGES[locale]).map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

function jsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export default async function Home() {
  const locale = await getLocale();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(organizationJsonLd(locale)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd(locale)) }}
      />
      <Hero />
      <AboutSection />
      <CoursesSection />
      <AudienceSection />
      <TeachersSection />
      <HowItWorks />
      <TrialSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
