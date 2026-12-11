import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/motion/Reveal';
import { HOME_HERO } from '@/content/home';

/**
 * Hero homepage.
 *
 * Angka mengikuti Figma pada 1440px:
 *   section  padding 24px 0 64px 64px, tinggi 694px, isi rata tengah
 *   kiri     lebar 616px; jarak judul ke paragraf 24px, ke tombol 40px
 *   judul    64px/700, line-height 100%
 *   paragraf 22px/400, line-height 130%, #5D5D7C, lebar 599px
 *   tombol   199x55, outline 1px #640EF1, teks 18px/500
 *   kanan    gambar 727x606, menempel ke tepi kanan layar
 *
 * Hero kanan kini video showreel (mp4 muted, autoplay, loop: berperilaku seperti GIF
 * tapi 2,7 MB, bukan puluhan MB) yang menempel langsung di bawah navbar tanpa jarak.
 *
 * Kolom kanan sengaja tidak ikut padding kanan container: di Figma gambarnya
 * memotong sampai tepi, dan itu yang memberi hero-nya ketegangan asimetris.
 */
export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-surface" style={{ paddingTop: 'var(--lb-header-h)' }}>
      <div className="lb-bleed-right flex flex-col lg:flex-row lg:items-stretch">
        {/* Teks: padding vertikal ada di kolom ini, bukan di section, agar video bisa menempel ke navbar */}
        <div className="w-full shrink-0 self-center py-[clamp(2.5rem,4vw,4rem)] pr-[var(--lb-gutter)] lg:w-[38.5rem] lg:pr-0">
          <Reveal y={16}>
            <h1 className="lb-display text-ink">{HOME_HERO.title}</h1>
          </Reveal>

          <Reveal y={14} delay={0.06}>
            <p className="mt-6 max-w-[37.4rem] text-[clamp(1rem,1.55vw,1.375rem)] leading-[1.3] text-muted">
              {HOME_HERO.lead}
            </p>
          </Reveal>

          <Reveal y={14} delay={0.12}>
            <div className="mt-10">
              <Button href={HOME_HERO.primaryCta.href} variant="ghost">
                {HOME_HERO.primaryCta.label}
              </Button>
            </div>
          </Reveal>
        </div>

        {/* Video: di mobile tampil lebih dulu, full-bleed di bawah navbar */}
        <div className="relative order-first -ml-[var(--lb-gutter)] min-w-0 flex-1 lg:order-none lg:ml-0">
          <video
            className="aspect-[4/3] w-full object-cover sm:aspect-video lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
            src="/assets/art/hero-showreel.mp4"
            poster="/assets/art/hero-showreel-poster.webp"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
          />
          {/* Tinggi minimum di desktop, karena video diposisikan absolut mengisi kolom */}
          <div aria-hidden="true" className="hidden lg:block lg:h-[clamp(26rem,42vw,37.875rem)]" />
        </div>
      </div>
    </section>
  );
}
