import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { RevealGroup, RevealItem } from '@/components/motion/Reveal';
import type { CapabilityGroup } from '@/content/services/types';

/**
 * Daftar kapabilitas per service.
 *
 * Prinsip fast reading: judul tebal dulu, satu kalimat penjelas, lalu chip kata kunci.
 * Mata bisa memindai judul saja dan tetap paham cakupan layanannya.
 */
export function CapabilityGroups({ groups }: { groups: CapabilityGroup[] }) {
  return (
    <>
      {groups.map((group, index) => (
        <Section key={group.id} id={group.id} tone={index % 2 === 0 ? 'alt' : 'surface'}>
          <SectionHeading eyebrow="Capabilities" title={group.title} lead={group.intro} />

          <RevealGroup className="mt-[var(--lb-block-gap)] grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {group.items.map((item) => (
              <RevealItem key={item.title} className="h-full">
                <Card className="flex h-full flex-col p-7" interactive>
                  <h3 className="lb-h4 text-ink">{item.title}</h3>
                  <p className="mt-4 flex-1 text-[clamp(1rem,1.25vw,1.125rem)] leading-[1.45] text-muted">{item.description}</p>
                  {item.tags && item.tags.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <Chip key={tag}>{tag}</Chip>
                      ))}
                    </div>
                  )}
                </Card>
              </RevealItem>
            ))}
          </RevealGroup>
        </Section>
      ))}
    </>
  );
}
