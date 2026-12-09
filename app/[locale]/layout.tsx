import type { Metadata, Viewport } from 'next';
import {
  Amiri_Quran,
  Geist,
  Geist_Mono,
  Noto_Naskh_Arabic,
  Noto_Nastaliq_Urdu,
  Playfair_Display,
} from 'next/font/google';
import { I18nProvider } from '@/components/i18n/I18nProvider';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { ChatWidget } from '@/components/chat/ChatWidget';
import { WhatsAppButton } from '@/components/layout/WhatsAppButton';
<<<<<<< HEAD:app/[locale]/layout.tsx
import { HTML_LANG, LOCALES, OG_LOCALE, getDirection } from '@/lib/i18n/config';
import { getLocale } from '@/lib/i18n/server';
import { MESSAGES } from '@/lib/i18n/messages';
=======
>>>>>>> origin/claude/trusting-carson-5ts9vo:app/layout.tsx
import { SITE_URL } from '@/lib/site';
import { THEME_INIT_SCRIPT } from '@/lib/theme';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

// Display serif used only for premium headings on the home page.
const playfair = Playfair_Display({
  variable: '--font-display',
  subsets: ['latin'],
});

const notoNaskhArabic = Noto_Naskh_Arabic({
  variable: '--font-arabic',
  subsets: ['arabic'],
});

// Quran text (the ayah reader only): Amiri Quran, an open-licensed Quranic
// typeface designed for Uthmani script with full tashkeel and waqf marks.
const amiriQuran = Amiri_Quran({
  variable: '--font-quran',
  weight: '400',
  subsets: ['arabic'],
});

// Free, open-licensed substitute for Jameel Noori Nastaleeq (a proprietary
// desktop font not available for web embedding). Swap to next/font/local with
// a licensed Jameel Noori Nastaleeq file here if one becomes available.
const notoNastaliqUrdu = Noto_Nastaliq_Urdu({
  variable: '--font-nastaliq',
  subsets: ['arabic'],
});

// One static copy of every page per language. (No `dynamicParams = false` here: it
// would be inherited by the Quran pages, which generate surah and juz pages on demand.)
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

<<<<<<< HEAD:app/[locale]/layout.tsx
export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = MESSAGES[locale];
  const name = t.brand.name;
  return {
    metadataBase: new URL(SITE_URL),
    // Page titles are suffixed with the brand name via this template, so the
    // academy is named the same way on every page and in search results.
    title: {
      default: name,
      template: `%s | ${name}`,
    },
    description: t.meta.description,
    applicationName: name,
    openGraph: {
      type: 'website',
      siteName: name,
      title: name,
      description: t.meta.description,
      locale: OG_LOCALE[locale],
    },
    twitter: {
      card: 'summary_large_image',
      title: name,
      description: t.meta.description,
    },
  };
}
=======
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Page titles are suffixed with the brand name via this template, so the
  // academy is named the same way on every page and in search results.
  title: {
    default: 'Al-Hameed Online Quran Academy',
    template: '%s | Al-Hameed Online Quran Academy',
  },
  description: DESCRIPTION,
  applicationName: 'Al-Hameed Online Quran Academy',
  openGraph: {
    type: 'website',
    siteName: 'Al-Hameed Online Quran Academy',
    title: 'Al-Hameed Online Quran Academy',
    description: DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Al-Hameed Online Quran Academy',
    description: DESCRIPTION,
  },
};
>>>>>>> origin/claude/trusting-carson-5ts9vo:app/layout.tsx

export const viewport: Viewport = {
  themeColor: '#060e22',
};

export default async function RootLayout({ children }: LayoutProps<'/[locale]'>) {
  const locale = await getLocale();
  const t = MESSAGES[locale];
  return (
    <html
      lang={HTML_LANG[locale]}
      dir={getDirection(locale)}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} ${notoNaskhArabic.variable} ${amiriQuran.variable} ${notoNastaliqUrdu.variable} dark h-full antialiased`}
    >
      <head>
        {/* Applies the saved theme before first paint, avoiding a flash of the wrong theme. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col">
        <I18nProvider locale={locale} messages={t}>
          {/* A thin, site-wide navy-and-gold accent line. */}
          <div
            aria-hidden="true"
            className="from-navy-1 via-accent to-navy-1 h-1 w-full bg-gradient-to-r"
          />
          <a href="#main" className="skip-link">
            {t.common.skipToMain}
          </a>
          <Navbar />
          <main id="main" className="flex flex-1 flex-col">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
          <ChatWidget />
        </I18nProvider>
      </body>
    </html>
  );
}
