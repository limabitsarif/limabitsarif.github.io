import type { MetadataRoute } from 'next';
import { SITE } from '@/content/site';

/**
 * Wajib untuk `output: export` — memberi tahu Next bahwa file ini
 * dihasilkan sekali saat build, bukan per request.
 */
export const dynamic = 'force-static';


/** robots.txt + penunjuk sitemap, supaya crawler menemukan seluruh halaman sejak kunjungan pertama. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
