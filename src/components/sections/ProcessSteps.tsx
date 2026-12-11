import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { RevealGroup, RevealItem } from '@/components/motion/Reveal';
import type { ProcessStep } from '@/content/services/types';

/**
 * Alur kerja. Pada desktop tersusun horizontal dengan garis penghubung,
 * pada mobile menumpuk vertikal — garis tetap terbaca di kedua orientasi.
 */
export function ProcessSteps({
  steps,
  title = 'How we work',
}: {
  steps: ProcessStep[];
  title?: string;
}) {
  return (
    <Section tone="ink">
      <SectionHeading
        eyebrow="Process"
        title={title}
        lead="No surprises halfway through. Every engagement follows the same sequence, and you see output at each stage."
        invert
      />

      <RevealGroup className="relative mt-[var(--lb-block-gap)] grid gap-10 md:grid-cols-2 lg:grid-cols-5 lg:gap-6">
        {/* Garis penghubung horizontal, hanya di layar besar. */}
        <div
          aria-hidden="true"
          className="absolute left-0 right-0 top-[22px] hidden h-px bg-gradient-to-r from-transparent via-white/20 to-transparent lg:block"
        />

        {steps.map((step) => (
          <RevealItem key={step.step} className="relative">
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-ink text-base font-semibold text-lime">
              {step.step}
            </div>
            <h3 className="text-[clamp(1.125rem,1.5vw,1.375rem)] font-bold leading-tight text-white">{step.title}</h3>
            <p className="mt-3 text-[clamp(1rem,1.25vw,1.125rem)] leading-[1.5] text-muted-dark">{step.description}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
