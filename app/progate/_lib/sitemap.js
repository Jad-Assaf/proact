import { pillars, abs } from './content';

/**
 * ProGate URLs for the main ProAct sitemap.
 * In app/sitemap.(js|ts) add:
 *   import { progateSitemap } from './progate/_lib/sitemap';
 *   ...and append ...progateSitemap() to the returned array.
 */
export function progateSitemap() {
  const now = new Date();
  return [
    { url: abs(), lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: abs('/services'), lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    ...pillars.map((p) => ({ url: abs(`/services/${p.slug}`), lastModified: now, changeFrequency: 'monthly', priority: 0.8 })),
    { url: abs('/projects'), lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: abs('/brands'), lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: abs('/about'), lastModified: now, changeFrequency: 'yearly', priority: 0.7 },
    { url: abs('/contact'), lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
  ];
}
