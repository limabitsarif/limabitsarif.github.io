import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/motion/Reveal';
import { Timeline } from '@/components/sections/Timeline';
import { ClientLogos } from '@/components/sections/ClientLogos';
import { ContactCta } from '@/components/sections/ContactCta';
import { ABOUT, MUNTILAN } from '@/content/about';
import { buildMetadata, JsonLd, breadcrumbSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'About Limabit: ICT solutions since 2002',
  description:
    'Limabit was founded in 2002 by five ICT professionals in Jakarta. Two decades of design, development, AI and managed services, including SCASY and the Muntilan framework.',
  path: '/about/',
  keywords: [
    'Limabit company profile',
    'ICT company Indonesia',
    'software house Jakarta since 2002',
    'Muntilan framework',
  ],
});

export default function AboutPage() {
  const trail = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about/' },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />

      <section className="bg-surface pb-14 pt-[calc(var(--lb-header-h)+4rem)] md:pb-20 md:pt-[calc(var(--lb-header-h)+6rem)]">
        <Container>
          <Reveal>
            <p className="lb-eyebrow mb-4 text-purple">About Limabit</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="lb-h1 block max-w-[16ch]">{ABOUT.title}</h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lb-lead-lg mt-6 max-w-3xl leading-[1.4] text-muted">{ABOUT.lead}</p>
          </Reveal>
        </Container>
      </section>

      <Section tone="surface" className="!pt-0">
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal>
            <Card className="h-full p-[clamp(1.75rem,3vw,3rem)]">
              <h2 className="lb-eyebrow text-purple">Our vision</h2>
              <p className="lb-lead mt-5 leading-[1.4] text-ink">{ABOUT.vision}</p>
            </Card>
          </Reveal>
          <Reveal delay={0.08}>
            <Card className="h-full p-[clamp(1.75rem,3vw,3rem)]" tone="dark">
              <h2 className="lb-eyebrow text-lime">Our mission</h2>
              <p className="lb-lead mt-5 leading-[1.4] text-white/90">{ABOUT.mission}</p>
            </Card>
          </Reveal>
        </div>
      </Section>

      <Timeline />

      <Section id="muntilan" tone="surface">
        <SectionHeading eyebrow="In-house technology" title={MUNTILAN.title} />
        <Reveal>
          <p className="lb-lead mt-6 max-w-4xl leading-[1.45] text-muted">{MUNTILAN.description}</p>
        </Reveal>
        <Reveal delay={0.08}>
          <ul className="mt-[var(--lb-block-gap)] grid gap-5 md:grid-cols-3">
            {MUNTILAN.points.map((p) => (
              <li
                key={p}
                className="rounded-lg border border-border bg-card p-[clamp(1.5rem,2.2vw,2rem)] text-[clamp(1.125rem,1.5vw,1.375rem)] font-medium leading-[1.3] text-ink"
              >
                <span aria-hidden="true" className="mb-5 block h-2 w-8 rounded-full bg-lime" />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <ClientLogos />
      <ContactCta />
    </>
  );
}
