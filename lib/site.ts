// The public address of the site, used for absolute metadata URLs, canonical
// links and the sitemap. Set NEXT_PUBLIC_SITE_URL to the live domain; on Vercel
// the production URL is used otherwise.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')
).replace(/\/+$/, '');
