import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/motion/Reveal';
import { AI_TEASER } from '@/content/home';

/**
 * Seksi research-led.
 *
 * Angka mengikuti Figma pada 1440px:
 *   latar    #320084, padding 100px 64px, jarak dua kolom 70px
 *   kiri     komposit 548x550 (foto tim bermask + dua kartu + lencana mahkota)
 *   kanan    lebar 694px; eyebrow 22px/400 #B78BFF, judul 48px/500,
 *            paragraf 22px/400 line-height 130% putih
 *   daftar   tiap baris padding 16px 0, garis 1px putih, teks 22px/400
 *   tombol   168x57, latar #B78BFF, teks 20px/500 #080C2E
 */
export function AiTeaser() {
  return (
    <section data-nav-theme="dark" className="bg-purple-deep text-white">
      <Container className="py-[clamp(3.5rem,7vw,6.25rem)]">
        <div className="grid items-center gap-[clamp(2.5rem,4.9vw,4.375rem)] lg:grid-cols-[minmax(0,34.25rem)_minmax(0,1fr)]">
          <Reveal y={16}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={AI_TEASER.image}
              alt={AI_TEASER.imageAlt}
              loading="lazy"
              decoding="async"
              className="w-full object-contain"
            />
          </Reveal>

          <div>
            <Reveal y={12}>
              <p className="lb-eyebrow mb-3.5 text-purple-soft">Research-led</p>
            </Reveal>
            <Reveal y={14}>
              <h2 className="lb-h2 text-white">{AI_TEASER.title}</h2>
            </Reveal>
            <Reveal y={14} delay={0.06}>
              <p className="mt-7 text-[clamp(1rem,1.55vw,1.375rem)] leading-[1.4] text-white">
                {AI_TEASER.lead}
              </p>
            </Reveal>

            <Reveal y={14} delay={0.1}>
              <ul className="mt-11 border-t border-white/70">
                {AI_TEASER.bullets.map((b) => (
                  <li
                    key={b}
                    className="border-b border-white/70 py-[18px] text-[clamp(1rem,1.55vw,1.375rem)] leading-[1.3] text-white"
                  >
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal y={14} delay={0.14}>
              <div className="mt-10">
                <Button href={AI_TEASER.cta.href} variant="onDark">
                  {AI_TEASER.cta.label}
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
