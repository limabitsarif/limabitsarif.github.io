import { Section } from '@/components/ui/Section';
import { RevealGroup, RevealItem } from '@/components/motion/Reveal';

/** Strip angka sederhana — dipakai di halaman SCASY. */
export function StatRow({ stats }: { stats: readonly { value: string; label: string }[] }) {
  return (
    <Section tone="surface" className="!py-14">
      <RevealGroup className="grid gap-8 sm:grid-cols-3">
        {stats.map((s) => (
          <RevealItem key={s.label}>
            <div className="border-t border-border pt-7">
              <p className="lb-h2-sm lb-numeral text-ink">{s.value}</p>
              <p className="mt-3 text-[clamp(1rem,1.25vw,1.125rem)] leading-[1.4] text-muted">{s.label}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
