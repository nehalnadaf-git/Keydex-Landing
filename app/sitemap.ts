import type { MetadataRoute } from 'next';
import { SITE_URL, LAST_VERIFIED_DATE } from '@/lib/site';
import { ALL_SEO_PAGES } from '@/data/seo-pages';
import { COMPETITOR_COMPARISONS } from '@/data/competitors';

export default function sitemap(): MetadataRoute.Sitemap {
  const updated = new Date(LAST_VERIFIED_DATE);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: updated, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${SITE_URL}/features`, lastModified: updated, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/compare`, lastModified: updated, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITE_URL}/guides`, lastModified: updated, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITE_URL}/for`, lastModified: updated, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/pricing`, lastModified: updated, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITE_URL}/privacy`, lastModified: new Date('2026-12-08'), changeFrequency: 'yearly', priority: 0.4 },
    { url: `${SITE_URL}/terms`, lastModified: new Date('2026-12-08'), changeFrequency: 'yearly', priority: 0.4 },
  ];

  const seoRoutes: MetadataRoute.Sitemap = ALL_SEO_PAGES.map((page) => ({
    url: `${SITE_URL}/${page.category}/${page.slug}`,
    lastModified: updated,
    changeFrequency: 'monthly',
    priority: page.regionTag === 'India-First' ? 0.9 : 0.8,
  }));

  const compareRoutes: MetadataRoute.Sitemap = COMPETITOR_COMPARISONS.map((item) => ({
    url: `${SITE_URL}/compare/${item.slug}`,
    lastModified: updated,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  return [...staticRoutes, ...seoRoutes, ...compareRoutes];
}
