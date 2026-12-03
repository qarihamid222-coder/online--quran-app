import { describe, expect, it } from 'vitest';
import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import { LEARN_PAGES } from '@/lib/learn/pages';

describe('sitemap', () => {
  const urls = sitemap().map((entry) => entry.url);

  it('lists the home page, Learn hub and every live Learn page', () => {
    expect(urls.some((url) => /^https?:\/\/[^/]+\/$/.test(url))).toBe(true);
    for (const page of LEARN_PAGES.filter((p) => p.status === 'live')) {
      expect(urls.some((url) => url.endsWith(page.path))).toBe(true);
    }
    expect(urls.some((url) => url.endsWith('/learn'))).toBe(true);
  });

  it('does not list announced pages that do not exist yet', () => {
    for (const page of LEARN_PAGES.filter((p) => p.status === 'soon')) {
      expect(urls.some((url) => url.endsWith(page.path))).toBe(false);
    }
  });

  it('has no duplicates and never lists the API or bookmarks', () => {
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls.some((url) => url.includes('/api/') || url.endsWith('/bookmarks'))).toBe(false);
  });
});

describe('robots', () => {
  it('allows crawling, blocks the API and points at the sitemap', () => {
    const result = robots();
    expect(result.sitemap).toMatch(/\/sitemap\.xml$/);
    expect(JSON.stringify(result.rules)).toContain('/api/');
  });
});
