import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { RevealGroup, RevealItem } from '@/components/motion/Reveal';
import { TIMELINE } from '@/content/about';

/**
 * Linimasa perusahaan.
 * Garis vertikal dengan titik per tahun; tiap entri kini punya judul sendiri
 * supaya bisa dipindai tanpa membaca seluruh deskripsi.
 */
export function Timeline() {
  return (
    <Section id="timeline" tone="alt">
      <SectionHeading
        eyebrow="Our journey"
        title="Four technology shifts, one team"
        lead="From hospital systems in 2002 to machine learning today. Each step added a capability without replacing the people who built the last one."
      />

      <RevealGroup className="relative mt-[var(--lb-block-gap)] pl-8 md:pl-0">
        {/* Garis linimasa */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-[7px] top-2 w-px bg-border md:left-[calc(9rem+7px)]"
        />

        <ol className="space-y-11">
          {TIMELINE.map((entry) => (
            <RevealItem key={entry.year}>
              <li className="relative md:grid md:grid-cols-[9rem_1fr] md:gap-12">
                <div className="md:pr-10 md:text-right">
                  <span className="font-display text-[clamp(1.5rem,2.2vw,2rem)] font-bold leading-none text-purple">{entry.year}</span>
                </div>

                {/* Titik di atas garis */}
                <span
                  aria-hidden="true"
                  className="absolute left-[-2rem] top-2 h-[15px] w-[15px] rounded-full bg-purple shadow-[0_0_0_3px_var(--lb-surface-alt)] md:left-[9rem]"
                />

                <div className="mt-1 md:mt-0 md:pl-8 lg:grid lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-12">
                  <h3 className="lb-h4 text-ink lg:pt-0">{entry.title}</h3>
                  <p className="mt-3 text-[clamp(1rem,1.25vw,1.125rem)] leading-[1.5] text-muted lg:mt-1">{entry.description}</p>
                </div>
              </li>
            </RevealItem>
          ))}
        </ol>
      </RevealGroup>
    </Section>
  );
}
