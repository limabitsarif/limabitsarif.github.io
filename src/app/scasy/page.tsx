import { PageHero } from '@/components/sections/PageHero';
import { StatRow } from '@/components/sections/StatRow';
import { ScasyModules } from '@/components/sections/ScasyModules';
import { ScreenshotGallery } from '@/components/sections/ScreenshotGallery';
import { OutcomeGrid } from '@/components/sections/OutcomeGrid';
import { Faq } from '@/components/sections/Faq';
import { ContactCta } from '@/components/sections/ContactCta';
import { SCASY, SCASY_SCREENS, SCASY_FAQ, SCASY_SEO } from '@/content/scasy';
import { SITE } from '@/content/site';
import { buildMetadata, JsonLd, faqSchema, breadcrumbSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: SCASY_SEO.title,
  description: SCASY_SEO.description,
  path: '/scasy/',
  keywords: SCASY_SEO.keywords,
});

/** SCASY adalah produk, jadi dideklarasikan sebagai SoftwareApplication. */
const productSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: SCASY.fullName,
  alternateName: SCASY.name,
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'School Management System',
  operatingSystem: 'Web',
  url: `${SITE.url}/scasy/`,
  description: SCASY_SEO.description,
  author: { '@id': `${SITE.url}/#organization` },
  featureList: [
    'E-Admission Management',
    'Academic System',
    'E-School Payment Management',
    'Parent Portal',
    'Daily scoring and assessment tools',
    'Attendance tracking',
    'Graduation counselling',
    'Reports and analytics',
  ],
};

export default function ScasyPage() {
  const trail = [
    { name: 'Home', path: '/' },
    { name: 'SCASY', path: '/scasy/' },
  ];

  return (
    <>
      <JsonLd data={[productSchema, breadcrumbSchema(trail), faqSchema(SCASY_FAQ)]} />

      <PageHero
        eyebrow={`${SCASY.name} · Since ${SCASY.since}`}
        title={SCASY.title}
        lead={SCASY.lead}
        image={SCASY.heroImage}
        imageAlt={SCASY.heroImageAlt}
      />

      <StatRow stats={SCASY.stats} />

      {/* Modul & kapabilitas — pengganti tiga paragraf panjang versi lama. */}
      <ScasyModules />

      {/* Galeri tangkapan layar (tangkapan layar asli). */}
      <ScreenshotGallery shots={SCASY_SCREENS} />

      <OutcomeGrid />
      <Faq items={SCASY_FAQ} title="SCASY questions" />
      <ContactCta />
    </>
  );
}
