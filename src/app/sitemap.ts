import type { MetadataRoute } from 'next';
import { SITE } from '@/content/site';
import { SERVICES } from '@/content/services';

/**
 * Wajib untuk `output: export` — memberi tahu Next bahwa file ini
 * dihasilkan sekali saat build, bukan per request.
 */
export const dynamic = 'force-static';


/**
 * Sitemap dibangun dari data, bukan daftar manual —
 * menambah service baru otomatis menambah entri di sini.
 * Next menuliskannya sebagai sitemap.xml statis saat build.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE.url}/`, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE.url}/scasy/`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE.url}/about/`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES.map((s) => ({
    url: `${SITE.url}/services/${s.slug}/`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...serviceRoutes];
}
