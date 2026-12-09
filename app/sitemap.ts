import type { MetadataRoute } from 'next';
import { LIVE_LEARN_PAGES } from '@/lib/learn/pages';
import { SITE_URL } from '@/lib/site';

// Top-level public pages. Individual surah and juz pages are deliberately not listed: each
// one is fetched live from the Quran data service, which rate-limits bursts, so pointing
// crawlers at all 144 of them at once would cause avoidable errors. They remain linked from
// /quran and /quran/juz. The chat API and the bookmarks page (personal, per-device) are left out.
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number) => ({
    url: `${SITE_URL}${path}`,
    priority,
  });

  return [
    page('/', 1),
    page('/learn', 0.8),
    ...LIVE_LEARN_PAGES.map((learnPage) => page(learnPage.path, 0.8)),
    page('/quran', 0.8),
    page('/quran/juz', 0.7),
    page('/privacy-policy', 0.3),
    page('/terms-and-conditions', 0.3),
    page('/data-deletion', 0.3),
  ];
}
