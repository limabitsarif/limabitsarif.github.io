import { notFound } from 'next/navigation';
import { SERVICES, getService } from '@/content/services';
import { PageHero } from '@/components/sections/PageHero';
import { CapabilityGroups } from '@/components/sections/CapabilityGroups';
import { AiWhatWeDo } from '@/components/sections/AiWhatWeDo';
import { ProcessSteps } from '@/components/sections/ProcessSteps';
import { ToolStack } from '@/components/sections/ToolStack';
import { CaseStudies } from '@/components/sections/CaseStudies';
import { Faq } from '@/components/sections/Faq';
import { ContactCta } from '@/components/sections/ContactCta';
import { buildMetadata, JsonLd, serviceSchema, faqSchema, breadcrumbSchema } from '@/lib/seo';

/**
 * Satu template untuk keempat halaman service.
 * Menambah service baru cukup dengan menambah file di src/content/services/
 * dan mendaftarkannya di index.ts — tidak perlu menyentuh halaman ini.
 */

/** Wajib untuk static export: memberi tahu Next rute mana saja yang harus di-render. */
export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return buildMetadata({
    title: service.seo.title,
    description: service.seo.description,
    path: `/services/${service.slug}/`,
    keywords: service.seo.keywords,
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const path = `/services/${service.slug}/`;
  const trail = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services/' },
    { name: service.name, path },
  ];

  return (
    <>
      <JsonLd
        data={[
          serviceSchema(service.seo.title, service.seo.description, path),
          breadcrumbSchema(trail),
          ...(service.faq ? [faqSchema(service.faq)] : []),
        ]}
      />

      <PageHero
        eyebrow={service.name}
        title={service.title}
        lead={service.lead}
        image={service.heroImage}
        imageAlt={service.heroImageAlt}
        imageWidth={service.heroImageWidth}
        proofPoints={service.proofPoints}
      />

      {/* Halaman AI Algorithm memakai susunan "What We Do" versi lamanya
          (enam kartu selang-seling lime dan putih) atas permintaan; halaman
          service lain memakai kelompok kapabilitas standar. */}
      {service.slug === 'ai-algorithm' ? (
        <AiWhatWeDo />
      ) : (
        <CapabilityGroups groups={service.groups} />
      )}

      {/* Setiap service punya toolchain-nya sendiri; yang belum punya, dilewati. */}
      {service.toolchain && <ToolStack {...service.toolchain} />}

      {/* Studi kasus hanya ada untuk AI. */}
      {service.slug === 'ai-algorithm' && <CaseStudies />}

      {service.process && <ProcessSteps steps={service.process} />}
      {service.faq && <Faq items={service.faq} />}

      <ContactCta />
    </>
  );
}
