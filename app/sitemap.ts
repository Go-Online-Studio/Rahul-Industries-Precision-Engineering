import type { MetadataRoute } from 'next';
import { SERVICES } from '@/src/data/services';
import { canonicalUrl } from '@/src/lib/site-config';

export const dynamic = 'force-static';

const LAST_MODIFIED = new Date('2026-12-19T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: canonicalUrl('/'),
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 1.0,
    },
    {
      url: canonicalUrl('/services/'),
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES.map((service) => ({
    url: canonicalUrl(`/services/${service.slug}/`),
    lastModified: LAST_MODIFIED,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  return [...staticRoutes, ...serviceRoutes];
}
