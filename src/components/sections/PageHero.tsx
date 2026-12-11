import { Container } from '@/components/ui/Container';
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/Reveal';

/**
 * Hero halaman interior (service & SCASY).
 *
 * Satu baris dua kolom: seluruh teks di kiri, ilustrasi di kanan dan rata
 * tengah secara vertikal. Versi sebelumnya menaruh judul melebar penuh di atas
 * lalu teks dan gambar di bawahnya, sehingga pada halaman tanpa proof point
 * (SCASY) sisi kiri jadi pendek dan menyisakan ruang kosong besar di tengah.
 *
 * Tidak ada breadcrumb visual: baris "Home / Services / X" dihilangkan atas
 * permintaan. BreadcrumbList JSON-LD tetap dikirim dari masing-masing
 * page.tsx, jadi jalur navigasi tetap terbaca Google tanpa muncul di layar.
 */
export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  imageAlt,
  imageWidth = 100,
  proofPoints,
}: {
  eyebrow?: string;
  title: string;
  lead: string;
  image?: string;
  imageAlt?: string;
  /** Lebar gambar dalam % kolom (default 100), rata tengah. */
  imageWidth?: number;
  proofPoints?: readonly string[];
}) {
  return (
    <section className="relative overflow-hidden pb-[clamp(3.5rem,6.5vw,5.5rem)] pt-[calc(var(--lb-header-h)+clamp(2.75rem,6vw,5rem))]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[16vw] -top-[14vw] h-[44vw] w-[44vw] rounded-full bg-purple/10 blur-3xl"
      />

      <Container className="relative">
        <div className="grid items-center gap-[clamp(2.5rem,4.4vw,4rem)] lg:grid-cols-[minmax(0,clamp(24rem,44vw,38rem))_minmax(0,1fr)]">
          <div>
            {eyebrow && (
              <Reveal>
                <p className="lb-eyebrow mb-5 text-purple">{eyebrow}</p>
              </Reveal>
            )}

            <h1 className="lb-h1 block text-ink">{title}</h1>

            <Reveal delay={0.08}>
              <p className="lb-lead mt-7 leading-[1.45] text-muted">{lead}</p>
            </Reveal>

            {proofPoints && proofPoints.length > 0 && (
              <RevealGroup className="mt-11 border-t border-border">
                {proofPoints.map((point, i) => (
                  <RevealItem key={point}>
                    <div className="flex items-baseline gap-5 border-b border-border py-5">
                      <span className="lb-numeral text-[0.8125rem] text-purple">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[clamp(1rem,1.25vw,1.125rem)] leading-[1.4] text-ink">
                        {point}
                      </span>
                    </div>
                  </RevealItem>
                ))}
              </RevealGroup>
            )}
          </div>

          {image && (
            <Reveal y={16} delay={0.12}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image}
                alt={imageAlt ?? ''}
                className="mx-auto h-auto rounded-sm object-contain"
                style={{ width: `${imageWidth}%` }}
                loading="eager"
                fetchPriority="high"
              />
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}
