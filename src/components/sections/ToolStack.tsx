import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { RevealGroup, RevealItem } from '@/components/motion/Reveal';
import type { Toolchain } from '@/content/services/types';

/**
 * Daftar tool per service.
 *
 * Dua fungsi sekaligus:
 *  1. Kredibilitas — calon klien enterprise mencari nama tool yang mereka kenal.
 *  2. SEO — nama tool adalah kata kunci pencarian yang nyata ("jasa Terraform",
 *     "CI/CD Jenkins"), dan di sini muncul sebagai teks HTML, bukan gambar.
 *
 * Isinya datang dari `service.toolchain`, jadi menambah service baru tidak
 * perlu menyentuh komponen ini.
 */
export function ToolStack({
  title,
  lead,
  note,
  categories,
}: Toolchain) {
  return (
    <Section id="toolchain" tone="surface">
      <SectionHeading eyebrow="Toolchain" title={title} lead={lead} />

      <RevealGroup className="mt-[var(--lb-block-gap)] grid gap-x-10 gap-y-11 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((group) => (
          <RevealItem key={group.category}>
            <h3 className="lb-micro text-purple">{group.category}</h3>
            <ul className="mt-4 space-y-2.5 border-t border-border pt-4">
              {group.tools.map((tool) => (
                <li key={tool} className="lb-small text-ink/75">
                  {tool}
                </li>
              ))}
            </ul>
          </RevealItem>
        ))}
      </RevealGroup>

      <p className="mt-12 max-w-2xl text-[0.9375rem] leading-[1.6] text-muted">{note}</p>
    </Section>
  );
}
