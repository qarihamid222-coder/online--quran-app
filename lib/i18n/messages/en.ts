/**
 * English UI text. This file defines the shape every language must follow:
 * `Messages` is derived from it, so a missing or extra key in `ur.ts` or
 * `ar.ts` is a type error. Placeholders such as {phone} are filled by `fill()`.
 *
 * Quran, hadith, dua and azkar text is NOT here and is never translated by this
 * layer; it keeps its own verified sources (see lib/learn).
 */
export const en = {
  brand: {
    name: 'Al-Hameed Online Quran Academy',
    short: 'Al-Hameed',
    tagline: 'Online Quran Academy',
    homeLabel: 'Al-Hameed Online Quran Academy — home',
  },
  meta: {
    description:
      'Learn Noorani Qaida, Nazra Quran, Tajweed, Hifz-ul-Quran, and Arabic online — live classes for children, adults, and beginners. Start your free 3-day trial today.',
  },
  listSeparator: ', ',
  common: {
    skipToMain: 'Skip to main content',
    startTrial: 'Start Free 3-Day Trial',
    exploreCourses: 'Explore Courses',
    askOnWhatsApp: 'Ask on WhatsApp',
    freeTrial: 'Free Trial',
  },
  nav: {
    courses: 'Courses',
    teachers: 'Teachers',
    faq: 'FAQ',
    contact: 'Contact',
    learn: 'Learn',
    surahs: 'Surahs',
    juz: 'Juz',
    bookmarks: 'Bookmarks',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  theme: { label: 'Theme', light: 'Light', dark: 'Dark', system: 'System' },
  language: { label: 'Language', switchTo: 'Change language' },
  floating: { whatsapp: 'Chat with us on WhatsApp' },
  footer: {
    description:
      'Live one-on-one Quran, Tajweed, Hifz, and Arabic classes for children, adults, and beginners.',
    academy: 'Academy',
    home: 'Home',
    freeTrial: 'Free trial',
    quranAndLearn: 'Quran & Learn',
    learnIslam: 'Learn Islam',
    contact: 'Contact',
    whatsapp: 'WhatsApp',
    rights: 'All rights reserved.',
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    dataDeletion: 'Data Deletion',
  },
  hero: {
    bismillahLabel: 'Bismillah ir-Rahman ir-Rahim',
    titleBefore: 'Learn the ',
    titleQuran: 'Quran',
    titleAfter: ', beautifully',
    subtitle:
      'Noorani Qaida, Nazra, Tajweed, Hifz, and Arabic — live one-on-one classes with qualified teachers, for children, adults, and beginners, from the comfort of home.',
    trust: ['Live one-on-one classes', 'Free 3-day trial', 'Children & adults'],
    stats: {
      oneOnOne: 'Live online classes',
      trialValue: '3 days',
      trial: 'Free trial, no payment',
      coursesLabel: 'Courses, beginner to advanced',
      allAgesValue: 'All ages',
      allAges: 'Children, adults & beginners',
      oneOnOneValue: '1-on-1',
    },
    freeCardTitle: 'Free 3-day trial',
    freeCardText: 'No payment needed',
    liveBadge: 'Live online classes',
    photoPlaceholder: 'Children learning Quran — photo coming soon',
  },
  about: {
    eyebrow: 'About the academy',
    title: 'Learn the Quran with focus, care and clarity',
    description:
      'Al-Hameed Online Quran Academy teaches the Quran and Arabic through live one-on-one online classes, for children, adults and complete beginners, from the comfort of home.',
    pillars: [
      {
        title: 'Live one-on-one classes',
        text: 'Every lesson is live and personal, so the teacher can give the student their full attention.',
      },
      {
        title: 'Quran and Arabic',
        text: 'Noorani Qaida, Nazra, Tajweed, Hifz, Arabic Grammar and Arabic Language.',
      },
      {
        title: 'All ages and levels',
        text: 'Children, adults and complete beginners are all welcome, whatever their starting point.',
      },
      {
        title: 'Free 3-day trial',
        text: 'Try a class first, with no payment and no commitment.',
      },
    ],
  },
  programs: {
    eyebrow: 'Learning programs',
    title: 'For every age, every level',
    photoPlaceholder: 'Students in an online class — photo coming soon',
    coursesFor: 'Courses for',
    items: {
      children: {
        title: 'Children’s program',
        description:
          'A gentle, encouraging start — Noorani Qaida and Nazra classes paced for young learners.',
      },
      adults: {
        title: 'Adults’ program',
        description:
          'Flexible learning for working professionals, parents, and anyone starting (or restarting) their Quran journey.',
      },
      beginners: {
        title: 'Beginners’ program',
        description:
          "No prior knowledge needed. Every course starts from the basics, in the language you're most comfortable in.",
      },
    },
  },
  audience: { children: 'Children', adults: 'Adults', beginners: 'Beginners' },
  courses: {
    eyebrow: 'Our curriculum',
    title: 'Courses for every stage of the journey',
    description:
      'Live, one-on-one online classes — from your first Arabic letters to memorizing the complete Quran.',
    photoPlaceholder: 'Photo coming soon',
    items: {
      'noorani-qaida': {
        name: 'Noorani Qaida',
        description:
          'The first step on the journey: Arabic letters, correct pronunciation, and the basic rules of reading. The right foundation for young children and absolute beginners.',
      },
      'nazra-quran': {
        name: 'Nazra Quran',
        description:
          'Learn to read the Holy Quran fluently in Arabic, ayah by ayah and surah by surah, with a qualified teacher guiding every lesson.',
      },
      'quran-tajweed': {
        name: 'Quran Tajweed',
        description:
          'Master the rules of Tajweed to recite the Quran with the correct pronunciation, exactly as it was revealed.',
      },
      'hifz-ul-quran': {
        name: 'Hifz-ul-Quran',
        description:
          'Memorize the complete Holy Quran with a structured daily plan, regular revision, and one-on-one guidance from a Hifz teacher.',
      },
      'arabic-grammar': {
        name: 'Arabic Grammar',
        description:
          'Understand Quranic Arabic grammar (Nahw & Sarf) to connect directly with the meaning of the Quran, beyond translation.',
      },
      'arabic-language': {
        name: 'Arabic Language',
        description:
          'Learn to read, write, and speak Arabic for everyday life and for a deeper understanding of the Quran and Islamic texts.',
      },
    },
  },
  howItWorks: {
    eyebrow: 'Getting started',
    title: 'Begin in three simple steps',
    description: 'From your first message to your first class, we keep it easy.',
    steps: [
      {
        title: 'Book a free trial',
        description:
          'Message us on WhatsApp or fill in the short form — no payment, no commitment.',
      },
      {
        title: 'Meet your teacher',
        description:
          "Attend a live one-on-one class so we can understand the student's level and goals.",
      },
      {
        title: 'Learn with confidence',
        description: 'Continue with a steady plan, regular practice, and guidance at every step.',
      },
    ],
  },
  teachers: {
    eyebrow: 'Our teachers',
    title: 'Qualified male and female teachers',
    description:
      'Learn with a teacher you feel comfortable with. Both male and female teachers are available, and you can tell us your preference when you request your free trial.',
    male: {
      title: 'Male teachers',
      text: 'Available for students who prefer to learn with a male teacher.',
      request: 'Request a male teacher',
    },
    female: {
      title: 'Female teachers',
      text: 'Available for students who prefer to learn with a female teacher.',
      request: 'Request a female teacher',
    },
    matchTitle: 'How we match you',
    matchSteps: [
      'Tell us your preference on WhatsApp or in the enquiry form.',
      'We confirm the match with you personally.',
      'Begin with your free 3-day trial class.',
    ],
  },
  testimonials: {
    eyebrow: 'Testimonials',
    title: 'Words from our students and parents',
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Everything you may want to know',
    description: 'Quick answers about classes, the free trial, teachers and enrolment.',
    stillQuestion: 'Still have a question?',
    askUs: 'Ask us on WhatsApp',
    items: [
      {
        question: 'Who can join Al-Hameed Online Quran Academy?',
        answer:
          'Children, adults and complete beginners. Every class is live and one-on-one, online, so you learn from home at your own level.',
      },
      {
        question: 'Which courses do you offer?',
        answer: 'We offer {courses}. Each course is taught live, one-on-one.',
      },
      {
        question: 'How does the free 3-day trial work?',
        answer:
          'Message us on WhatsApp or fill in the short enquiry form, and we will schedule your first class. The trial is free, with no payment and no commitment.',
      },
      {
        question: 'How do I enrol?',
        answer:
          'Start with the free 3-day trial. Message us on WhatsApp or send the enquiry form, and the academy will guide you through the next steps personally.',
      },
      {
        question: 'What are the fees?',
        answer:
          'We share fees personally so that they match the student’s course and needs. Message us on WhatsApp and we will tell you. The 3-day trial itself costs nothing.',
      },
      {
        question: 'Can I choose a male or a female teacher?',
        answer:
          'Yes. Both male and female teachers are available. Tell us your preference on WhatsApp or in the enquiry form, and we will confirm the match personally.',
      },
      {
        question: 'Do I need any previous knowledge?',
        answer:
          'No. Every course starts from the basics, so complete beginners are welcome, including children who have never read Arabic.',
      },
      {
        question: 'Which languages can I learn in?',
        answer: 'When you request the trial you can choose your preferred language: {languages}.',
      },
      {
        question: 'Is the Quran reader on this website free?',
        answer:
          'Yes. You can read every surah and juz with Arabic text, English and Urdu translations and audio, and save bookmarks, free of charge.',
      },
      {
        question: 'How can I contact the academy?',
        answer: 'On WhatsApp at {phone}, or by email at {email}.',
      },
    ],
  },
  contact: {
    eyebrow: 'Contact us',
    title: 'Let’s begin your Quran journey',
    description:
      'Message us on WhatsApp for the quickest reply, or send an email. We are happy to answer every question about classes, teachers and the free trial.',
    whatsappTitle: 'Message us on WhatsApp',
    whatsappText:
      'The fastest way to ask a question, request a male or female teacher, or book your free 3-day trial class.',
    whatsappLabel: 'WhatsApp',
    chat: 'Chat on WhatsApp',
    emailTitle: 'Email us',
    formTitle: 'Prefer a form?',
    formText: 'Tell us about the student and we will reach out on WhatsApp.',
    formButton: 'Open the trial form',
  },
  trial: {
    badge: 'Limited offer',
    title: 'Start your free 3-day trial class',
    text: 'No payment, no commitment. Message us on WhatsApp and we’ll schedule your first class today.',
    whatsappButton: 'Start Free Trial on WhatsApp',
    orForm: 'Or tell us about the student first',
  },
  trialForm: {
    studentName: 'Student name',
    parentName: 'Parent name',
    ifApplicable: '(if applicable)',
    optional: '(optional)',
    whatsapp: 'WhatsApp number',
    age: 'Student age',
    course: 'Course',
    selectCourse: 'Select a course…',
    language: 'Preferred language',
    selectLanguage: 'Select a language…',
    message: 'Message',
    messagePlaceholder: 'Anything else we should know?',
    submit: 'Send Enquiry on WhatsApp',
    languageNames: { English: 'English', Urdu: 'Urdu', Arabic: 'Arabic' },
    success:
      'Your enquiry is ready — we’ve opened WhatsApp with your details filled in. Please tap Send there to complete it.',
    blockedBefore: 'Your browser blocked the WhatsApp pop-up, so nothing has been sent yet. ',
    blockedLink: 'Tap here to open WhatsApp',
    blockedAfter: ' and send your enquiry.',
    errors: {
      studentName: "Please enter the student's name.",
      whatsappRequired: 'Please enter a WhatsApp number.',
      whatsappInvalid: 'Please enter a valid WhatsApp number.',
      ageRequired: "Please enter the student's age.",
      ageInvalid: 'Please enter a valid age (3–90).',
      course: 'Please select a course.',
      language: 'Please select a preferred language.',
    },
  },
};

export type Messages = typeof en;
