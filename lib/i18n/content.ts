import { CONTACT_EMAIL, PHONE_DISPLAY } from '../academy/contact';
import { COURSES, type Course } from '../academy/courses';
import { PREFERRED_LANGUAGES } from '../academy/trialForm';
import { fill, type Messages } from './messages';

export interface LocalizedFaqItem {
  question: string;
  answer: string;
}

type CourseSlug = keyof Messages['courses']['items'];

export function courseText(t: Messages, course: Course): { name: string; description: string } {
  return t.courses.items[course.slug as CourseSlug];
}

/**
 * The FAQ in the visitor's language, with the live course list, languages and
 * contact details filled in. `isolate` wraps phone and email in Unicode
 * directional isolates so they read left-to-right inside right-to-left text
 * on screen; leave it off for structured data.
 */
export function localizedFaq(t: Messages, isolate = false): LocalizedFaqItem[] {
  const keep = (value: string) => (isolate ? `⁦${value}⁩` : value);
  const values = {
    courses: COURSES.map((course) => courseText(t, course).name).join(t.listSeparator),
    languages: PREFERRED_LANGUAGES.map((language) => t.trialForm.languageNames[language]).join(
      t.listSeparator,
    ),
    phone: keep(PHONE_DISPLAY),
    email: keep(CONTACT_EMAIL),
  };
  return t.faq.items.map((item) => ({
    question: fill(item.question, values),
    answer: fill(item.answer, values),
  }));
}
