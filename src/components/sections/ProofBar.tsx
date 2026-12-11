import { Container } from '@/components/ui/Container';
import { RevealGroup, RevealItem } from '@/components/motion/Reveal';
import { Reveal } from '@/components/motion/Reveal';
import { STATS } from '@/content/site';
import { PROOF } from '@/content/home';
import { cn } from '@/lib/cn';

/**
 * Seksi statistik di atas latar gelap.
 *
 * Angka mengikuti Figma pada 1440px:
 *   latar    #080C2E, dengan satu lingkaran blur #2B305A (blur 200px) di kanan atas
 *   judul    padding 100px 64px 24px, h2 48px/500, lead 22px/400 #888994
 *   statistik padding 40px 64px, angka 68px/700, label 22px/400 #888994,
 *            tiap kolom selain yang pertama diberi garis kiri 1px #2B3485
 *   footer   garis atas 1px #2B3485, "Recognized by" 20px/500 #888994
 */
export function ProofBar() {
  return (
    <section data-nav-theme="dark" className="relative overflow-hidden bg-ink text-white">
      {/* Cahaya latar — di Figma: 624x906, blur 200px, diputar 49.89deg. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-[-38rem] h-[56.6rem] w-[39rem] rotate-[49.89deg] bg-glow blur-[200px]"
      />

      <Container className="relative pb-6 pt-[clamp(3.5rem,7vw,6.25rem)]">
        <Reveal y={14}>
          <h2 className="lb-h2 max-w-[35.5rem] text-white">{PROOF.title}</h2>
        </Reveal>
        <Reveal y={14} delay={0.06}>
          <p className="mt-[18px] max-w-[30rem] text-[clamp(1rem,1.55vw,1.375rem)] leading-[1.18] text-muted-dark">
            {PROOF.lead}
          </p>
        </Reveal>
      </Container>

      <Container className="relative py-10">
        <RevealGroup className="grid grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <RevealItem key={stat.label}>
              <div
                className={cn(
                  // Di mobile garis pemisah kolom dilepas: pada dua kolom ia
                  // jatuh di tengah baris dan terbaca sebagai garis nyasar.
                  'h-full py-6 pr-6 lg:px-[30px]',
                  i === 0 && 'lg:pl-0',
                  i > 0 && 'lg:border-l lg:border-border-dark',
                )}
              >
                <p className="lb-stat text-white">
                  {stat.value}
                  <span>{stat.suffix}</span>
                </p>
                <p className="mt-2.5 text-[clamp(1rem,1.55vw,1.375rem)] leading-[1.18] text-muted-dark">
                  {stat.label}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>

      <Container className="relative pb-[clamp(2.5rem,4vw,4rem)]">
        <div className="flex flex-col gap-4 border-t border-border-dark py-6 sm:flex-row sm:items-center sm:gap-8 lg:gap-10">
          <span className="shrink-0 text-[1.25rem] font-medium text-muted-dark">
            {PROOF.recognitionLabel}
          </span>
          {/* Logo INAICTA & Indonesia ICT Award — versi putih untuk latar gelap.
              Nama penghargaan tetap dikirim sebagai alt, jadi terbaca mesin. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/art/inaicta-award.webp"
            alt={PROOF.recognitions.join(' and ')}
            loading="lazy"
            decoding="async"
            className="-ml-[3px] h-[clamp(3.75rem,8vw,5.125rem)] lg:h-[clamp(3rem,5.7vw,5.125rem)] w-auto max-w-full object-contain object-left"
          />
        </div>
      </Container>
    </section>
  );
}
