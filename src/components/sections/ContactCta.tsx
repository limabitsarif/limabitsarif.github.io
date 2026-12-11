import { Button } from '@/components/ui/Button';
import { WhatsappIcon } from '@/components/ui/WhatsappIcon';
import { Reveal } from '@/components/motion/Reveal';
import { CONTACT_CTA } from '@/content/home';
import { CONTACT } from '@/content/site';

/**
 * Seksi kontak penutup.
 *
 * Angka mengikuti Figma pada 1440px:
 *   latar    #000000, tinggi 403px
 *   kiri     padding 72px 0, lebar 783px, jarak antar blok 36px
 *   eyebrow  22px/400 putih; judul 48px/500 putih
 *   paragraf 26px/400 line-height 31px #5D5D7C
 *   tombol   WhatsApp 238x55 (#640EF1) dan email 223x55 (outline putih), jarak 12px
 *   kanan    gambar 594x403 menempel ke tepi kanan, dicerminkan vertikal
 */
export function ContactCta() {
  return (
    <section id="contact" data-nav-theme="dark" className="relative overflow-hidden bg-black text-white">
      {/* Figma: tinggi section tepat 403px (72px padding + 259px isi + 72px).
          Dipatok supaya gambar di kanan tidak ikut memanjang mengikuti sisa
          ruang — itu yang membuatnya terlihat terlalu besar. Di bawah lg
          tingginya kembali mengikuti isi. */}
      <div className="lb-bleed-right flex flex-col gap-9 lg:h-[25.1875rem] lg:flex-row lg:items-stretch">
        <div className="flex w-full flex-col justify-center py-[clamp(3rem,5vw,4.5rem)] lg:w-[clamp(28rem,54vw,48.9rem)] lg:shrink-0 lg:py-0">
          <Reveal y={12}>
            <p className="lb-eyebrow mb-3.5 text-white">Let&rsquo;s talk</p>
          </Reveal>
          <Reveal y={14}>
            <h2 className="lb-h2 text-white">{CONTACT_CTA.title}</h2>
          </Reveal>
          <Reveal y={14} delay={0.06}>
            <p className="mt-[18px] text-[clamp(1.125rem,1.8vw,1.625rem)] leading-[1.19] text-muted">
              {CONTACT_CTA.lead}
            </p>
          </Reveal>
          <Reveal y={14} delay={0.1}>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={CONTACT.whatsapp} icon={<WhatsappIcon />}>
                {CONTACT.whatsappLabel}
              </Button>
              <Button href={`mailto:${CONTACT.email}`} variant="onDarkGhost">
                {CONTACT.email}
              </Button>
            </div>
          </Reveal>
        </div>

        {/* Tepi kiri gambar dipotong miring, seperti di Figma: sudut kiri-atas
            masuk ~16% sementara sudut kiri-bawah menempel pada tepi blok.
            Di bawah lg potongannya memakai sudut kemiringan yang sama (offset = tinggi x 0,23). */}
        <div className="relative h-40 w-full self-stretch [clip-path:polygon(37px_0,100%_0,100%_100%,0_100%)] sm:h-48 sm:[clip-path:polygon(44px_0,100%_0,100%_100%,0_100%)] lg:h-auto lg:flex-1 lg:[clip-path:polygon(16.4%_0,100%_0,100%_100%,0_100%)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/art/hero-blob.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full scale-y-[-1] object-cover"
          />
        </div>
      </div>
    </section>
  );
}
