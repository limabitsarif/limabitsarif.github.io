import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Card } from '@/components/ui/Card';
import { RevealGroup, RevealItem } from '@/components/motion/Reveal';
import { AI_CASE_STUDIES } from '@/content/services/ai-algorithm';

/**
 * "Several notable works" versi lama hanya daftar bernomor tanpa konteks.
 * Di sini tiap pekerjaan diberi label sektor dan judul, sehingga pembaca
 * langsung tahu relevansinya dengan industrinya sendiri.
 */
export function CaseStudies() {
  return (
    <Section id="work" tone="alt">
      <SectionHeading
        eyebrow="Notable work"
        title="Where these algorithms already run"
        lead="Production deployments in energy, telecommunications and research-driven organisations across Indonesia and Europe."
      />

      <RevealGroup className="mt-[clamp(2.5rem,4vw,4rem)] grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {AI_CASE_STUDIES.map((cs) => (
          <RevealItem key={cs.title} className="h-full">
            <Card className="flex h-full flex-col p-[clamp(1.5rem,2.2vw,2rem)]" interactive>
              {/* Sektor sebagai teks polos (bukan pil) agar rata kiri persis dengan judul */}
              <p className="text-[clamp(1rem,1.25vw,1.125rem)] font-medium leading-none text-lime-deep">{cs.sector}</p>
              <h3 className="lb-h4 mt-4 text-ink">{cs.title}</h3>
              <p className="mt-4 flex-1 text-[clamp(1rem,1.25vw,1.125rem)] leading-[1.5] text-muted">{cs.description}</p>
            </Card>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
