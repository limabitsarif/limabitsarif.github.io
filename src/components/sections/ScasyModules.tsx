import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Card } from '@/components/ui/Card';
import { RevealGroup, RevealItem } from '@/components/motion/Reveal';
import { SCASY_MODULES, SCASY_CAPABILITIES } from '@/content/scasy';

/**
 * Inti perbaikan halaman SCASY.
 *
 * Versi lama menyebut semua modul di dalam kalimat panjang, sehingga pembaca
 * harus membaca utuh untuk tahu SCASY terdiri dari apa. Di sini setiap modul
 * jadi kartu tersendiri dengan NAMA MODUL sebagai judul tebal dan poin-poin
 * pendek di bawahnya — bisa dipahami dalam sekali pandang.
 */
export function ScasyModules() {
  return (
    <>
      <Section id="modules" tone="alt">
        <SectionHeading
          eyebrow="Core modules"
          title="Four modules, one platform"
          lead="Each module runs on its own but shares the same student record, which is what removes the re-keying between admission, academic and finance teams."
        />

        <RevealGroup className="mt-[clamp(2.5rem,4vw,4rem)] grid gap-5 md:grid-cols-2">
          {SCASY_MODULES.map((module, i) => (
            <RevealItem key={module.name} className="h-full">
              <Card className="flex h-full flex-col" interactive>
                <div className="flex items-start justify-between gap-4">
                  {/* Nama modul sengaja besar & tebal: ini yang dicari pembaca. */}
                  <h3 className="text-xl font-bold leading-snug text-ink">{module.name}</h3>
                  <span className="shrink-0 font-display text-[0.9375rem] font-semibold text-purple">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                <p className="mt-4 text-[clamp(1rem,1.25vw,1.125rem)] leading-[1.5] text-muted">{module.summary}</p>

                <ul className="mt-6 space-y-2.5 border-t border-border pt-5">
                  {module.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-[1rem] leading-[1.45] text-ink">
                      <svg
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                        className="mt-[3px] h-4 w-4 shrink-0 text-purple"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m4 10.5 4 4 8-9" />
                      </svg>
                      <span className="leading-snug">{point}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section id="capabilities" tone="surface">
        <SectionHeading
          eyebrow="Across every module"
          title="What teachers, finance and parents actually use"
          lead="The day-to-day features that decide whether a school system gets adopted or quietly abandoned."
        />

        <RevealGroup className="mt-[clamp(2.5rem,4vw,4rem)] grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4" stagger={0.05}>
          {SCASY_CAPABILITIES.map((cap) => (
            <RevealItem key={cap.title}>
              <div className="border-t border-border pt-5">
                <h3 className="text-base font-semibold leading-snug text-ink">{cap.title}</h3>
                <p className="mt-3 text-[clamp(1rem,1.25vw,1.125rem)] leading-[1.5] text-muted">{cap.description}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>
    </>
  );
}
