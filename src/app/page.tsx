import { HomeHero } from '@/components/sections/HomeHero';
import { ServiceCards } from '@/components/sections/ServiceCards';
import { AiTeaser } from '@/components/sections/AiTeaser';
import { ClientLogos } from '@/components/sections/ClientLogos';
import { ProofBar } from '@/components/sections/ProofBar';
import { Faq } from '@/components/sections/Faq';
import { SelectedWork } from '@/components/sections/SelectedWork';
import { ValueProps } from '@/components/sections/ValueProps';
import { ContactCta } from '@/components/sections/ContactCta';
import { buildMetadata, JsonLd, faqSchema } from '@/lib/seo';
import { SITE } from '@/content/site';
import { HOME_FAQ } from '@/content/home';

export const metadata = buildMetadata({
  // Judul absolut: homepage memakai nama brand di depan, bukan template "| Limabit".
  title: `${SITE.name} | ${SITE.tagline}`,
  absoluteTitle: true,
  description: SITE.description,
  path: '/',
  keywords: [
    'digital agency Indonesia',
    'software development company Jakarta',
    'UI UX design agency',
    'managed services provider Indonesia',
    'AI algorithm development',
    'web and mobile app development',
  ],
});

/** Schema WebSite membantu Google memahami situs sebagai satu entitas. */
const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE.name,
  url: SITE.url,
  description: SITE.description,
  publisher: { '@id': `${SITE.url}/#organization` },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={[websiteSchema, faqSchema(HOME_FAQ)]} />

      {/* Urutan mengikuti pola tiga situs pembanding (Monterail, STRV, Locomotive):
          karya dan bukti lebih dulu, daftar layanan menyusul. Versi sebelumnya
          menaruh karya di posisi kelima — terlalu dalam untuk hal yang paling
          menentukan apakah pengunjung percaya atau tidak. */}
      <HomeHero />
      <ClientLogos />
      <SelectedWork />
      <ProofBar />
      <ServiceCards />
      <AiTeaser />
      <ValueProps />
      <Faq items={HOME_FAQ} title="Questions we get before a first call" />
      <ContactCta />
    </>
  );
}
