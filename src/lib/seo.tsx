import type { Metadata } from 'next';
import { SITE } from '@/content/site';

type MetaInput = {
  title: string;
  description: string;
  /** Path absolut dengan trailing slash, mis. '/services/design/'. */
  path: string;
  keywords?: readonly string[];
  image?: string;
  /** Pakai judul apa adanya, tanpa menambahkan "| Limabit" dari template layout. */
  absoluteTitle?: boolean;
};

/**
 * Membangun metadata konsisten untuk setiap halaman:
 * title, description, canonical, Open Graph, dan Twitter card.
 * Canonical wajib — tanpa ini Google bisa mengindeks duplikat www/non-www.
 */
export function buildMetadata({ title, description, path, keywords, image, absoluteTitle }: MetaInput): Metadata {
  const url = `${SITE.url}${path}`;
  const ogImage = `${SITE.url}${image ?? SITE.ogImage}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: keywords ? [...keywords] : undefined,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      siteName: SITE.name,
      locale: SITE.locale,
      title: `${title} | ${SITE.name}`,
      description,
      url,
      images: [{ url: ogImage, width: 1200, height: 630, alt: SITE.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE.name}`,
      description,
      images: [ogImage],
    },
  };
}

/** Komponen kecil untuk menyuntikkan JSON-LD. Dipakai di setiap halaman. */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      // Data berasal dari file konten kami sendiri, bukan input pengguna.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** Schema organisasi — dipasang sekali di layout root. */
export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.url,
    logo: `${SITE.url}${SITE.logo}`,
    description: SITE.description,
    foundingDate: SITE.founded,
    address: { '@type': 'PostalAddress', addressLocality: 'Jakarta', addressCountry: 'ID' },
    email: 'info@limabit.com',
  };
}

/** Schema layanan untuk tiap halaman service. */
export function serviceSchema(name: string, description: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: `${SITE.url}${path}`,
    provider: { '@id': `${SITE.url}/#organization` },
    areaServed: ['ID', 'Global'],
  };
}

/** Schema FAQ — sering memunculkan rich result di hasil pencarian. */
export function faqSchema(items: readonly { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.question,
      acceptedAnswer: { '@type': 'Answer', text: i.answer },
    })),
  };
}

/** Breadcrumb membantu Google menampilkan jalur navigasi di SERP. */
export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      item: `${SITE.url}${t.path}`,
    })),
  };
}
