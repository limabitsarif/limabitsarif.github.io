import { Marquee } from '@/components/motion/Marquee';
import { CLIENT_LOGOS } from '@/content/client-logos';

/**
 * Deretan logo klien — dua baris berjalan, arah berlawanan.
 *
 * Caption mengikuti Figma: padding 24px 0, garis bawah 1px #DDDDDD, teks
 * 22px/500 rata tengah. Logo dibuat lebih besar dari versi sebelumnya dan
 * tidak lagi di-grayscale, sesuai desain.
 *
 * Kedua baris memakai durasi berbeda supaya tidak terlihat seperti satu blok
 * yang bergeser; arah berlawanan membuat keduanya tidak pernah sejajar.
 */
export function ClientLogos() {
  const half = Math.ceil(CLIENT_LOGOS.length / 2);
  const rows = [CLIENT_LOGOS.slice(0, half), CLIENT_LOGOS.slice(half)];

  return (
    <section className="bg-surface pb-[clamp(2.5rem,5vw,4.5rem)] pt-[clamp(2.5rem,4.4vw,4rem)]">
      <div className="lb-container">
        <p className="border-b border-border py-6 text-center text-[clamp(1rem,1.55vw,1.375rem)] font-medium leading-[1.27] text-ink">
          Trusted across retail, education, energy, telecommunications and government
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-7">
        {rows.map((row, i) => (
          <Marquee key={i} reverse={i === 1} duration={i === 0 ? '46s' : '54s'}>
            {row.map((logo, j) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={`${i}-${j}`}
                src={logo.src}
                alt={logo.alt}
                loading="lazy"
                decoding="async"
                className="mx-[clamp(1.25rem,2.4vw,2.2rem)] h-[clamp(2.25rem,3.4vw,3.4rem)] w-auto max-w-[13rem] shrink-0 object-contain"
              />
            ))}
          </Marquee>
        ))}
      </div>
    </section>
  );
}
