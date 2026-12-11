import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { RevealGroup, RevealItem } from '@/components/motion/Reveal';
import { SCASY_OUTCOMES } from '@/content/scasy';

/** Nilai untuk pengambil keputusan sekolah — bukan daftar fitur. */
export function OutcomeGrid() {
  return (
    <Section tone="ink">
      <SectionHeading
        eyebrow="Why schools choose it"
        title="What changes after SCASY"
        lead="The outcomes school leadership actually measures, not the feature list."
        invert
      />

      <RevealGroup className="mt-[clamp(2.5rem,4vw,4rem)] grid gap-x-[clamp(2rem,4vw,4rem)] gap-y-0 md:grid-cols-2">
        {SCASY_OUTCOMES.map((o) => (
          <RevealItem key={o.title}>
            <div className="border-t border-white/15 pt-6">
              <h3 className="text-lg font-semibold leading-snug text-white">{o.title}</h3>
              <p className="mt-4 max-w-lg text-[clamp(1rem,1.25vw,1.125rem)] leading-[1.5] text-muted-dark">{o.description}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
