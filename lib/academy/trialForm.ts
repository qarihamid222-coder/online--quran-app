import { en } from '../i18n/messages/en';
import { COURSES } from './courses';

export type TrialErrorMessages = typeof en.trialForm.errors;

export const PREFERRED_LANGUAGES = ['English', 'Urdu', 'Arabic'] as const;
export type PreferredLanguage = (typeof PREFERRED_LANGUAGES)[number];

export interface TrialFormValues {
  studentName: string;
  parentName: string;
  whatsappNumber: string;
  studentAge: string;
  courseSlug: string;
  preferredLanguage: string;
  message: string;
}

export const EMPTY_TRIAL_FORM_VALUES: TrialFormValues = {
  studentName: '',
  parentName: '',
  whatsappNumber: '',
  studentAge: '',
  courseSlug: '',
  preferredLanguage: '',
  message: '',
};

export type TrialFormErrors = Partial<Record<keyof TrialFormValues, string>>;

/** Only digits, spaces, "+", and "-" — permissive about formatting, strict about content. */
const PHONE_PATTERN = /^[0-9+\s-]{7,20}$/;

/** A real number has 7–15 digits (the international E.164 maximum); "-------" or "+++" do not. */
function hasValidDigitCount(value: string): boolean {
  const digits = value.replace(/\D/g, '').length;
  return digits >= 7 && digits <= 15;
}

/** Error text defaults to English; the form passes the visitor's language. */
export function validateTrialForm(
  values: TrialFormValues,
  messages: TrialErrorMessages = en.trialForm.errors,
): TrialFormErrors {
  const errors: TrialFormErrors = {};

  if (!values.studentName.trim()) {
    errors.studentName = messages.studentName;
  }

  const whatsappNumber = values.whatsappNumber.trim();
  if (!whatsappNumber) {
    errors.whatsappNumber = messages.whatsappRequired;
  } else if (!PHONE_PATTERN.test(whatsappNumber) || !hasValidDigitCount(whatsappNumber)) {
    errors.whatsappNumber = messages.whatsappInvalid;
  }

  const studentAge = values.studentAge.trim();
  const age = Number(studentAge);
  if (!studentAge) {
    errors.studentAge = messages.ageRequired;
  } else if (!Number.isInteger(age) || age < 3 || age > 90) {
    errors.studentAge = messages.ageInvalid;
  }

  if (!values.courseSlug) {
    errors.courseSlug = messages.course;
  }

  if (!values.preferredLanguage) {
    errors.preferredLanguage = messages.language;
  }

  return errors;
}

export function isTrialFormValid(values: TrialFormValues): boolean {
  return Object.keys(validateTrialForm(values)).length === 0;
}

/** Builds the WhatsApp message sent on submission, so what's typed is exactly what's sent. */
export function buildTrialEnquiryMessage(values: TrialFormValues): string {
  const course = COURSES.find((c) => c.slug === values.courseSlug);
  const lines = [
    'Assalam o Alaikum! I would like to enquire about the free 3-day trial.',
    `Student name: ${values.studentName.trim()}`,
  ];

  if (values.parentName.trim()) {
    lines.push(`Parent name: ${values.parentName.trim()}`);
  }

  lines.push(`Student age: ${values.studentAge.trim()}`);
  lines.push(`Course: ${course?.name ?? values.courseSlug}`);
  lines.push(`Preferred language: ${values.preferredLanguage}`);
  lines.push(`WhatsApp number: ${values.whatsappNumber.trim()}`);

  if (values.message.trim()) {
    lines.push(`Message: ${values.message.trim()}`);
  }

  return lines.join('\n');
}
