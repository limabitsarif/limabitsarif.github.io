'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/motion/Reveal';
import { SERVICES, SERVICE_SUMMARIES } from '@/content/services';
import { HOME_SERVICES } from '@/content/home';
import { cn } from '@/lib/cn';

/**
 * Daftar service sebagai baris di atas latar gelap.
 *
 * Angka mengikuti Figma pada 1440px:
 *   latar       #080C2E, padding bawah 100px
 *   judul       padding 100px 64px 0, judul kiri (maks 603px), lead kanan (561px)
 *   baris aktif tinggi 110px, padding 30px, latar #320084, garis atas-bawah #2B3485
 *   baris lain  tinggi 109px, padding 30px 0, garis bawah #2B3485
 *   isi baris   ikon 44px, nama 36px/700, keterangan 20px/400, panah 48px
 *
 * Baris menjadi ungu hanya saat disentuh kursor atau difokus keyboard. Saat
 * halaman dibuka tidak ada yang ungu — keadaan ungu di Figma adalah gambaran
 * hover, bukan keadaan diam.
 */
export function ServiceCards() {
  /* Tidak ada baris yang ungu sampai kursor masuk. */
  const [active, setActive] = useState<number | null>(null);

  return (
    <section
      id="services"
      data-nav-theme="dark"
      className="bg-ink pb-[clamp(3.5rem,7vw,6.25rem)] text-white"
    >
      <Container className="pt-[clamp(3.5rem,7vw,6.25rem)]">
        <div className="flex flex-col gap-y-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div>
            <Reveal y={12}>
              <p className="lb-eyebrow mb-3.5 text-purple-soft">{HOME_SERVICES.eyebrow}</p>
            </Reveal>
            <Reveal y={14}>
              <h2 className="lb-h2 max-w-[37.7rem] text-white">{HOME_SERVICES.title}</h2>
            </Reveal>
          </div>
          <Reveal y={14} delay={0.06}>
            <p className="max-w-[35rem] text-[clamp(1.125rem,1.7vw,1.5rem)] leading-[1.3] text-muted-dark">
              {HOME_SERVICES.lead}
            </p>
          </Reveal>
        </div>
      </Container>

      <Container className="pt-10">
        {SERVICES.map((service, i) => {
          const on = active === i;
          return (
            <Link
              key={service.slug}
              href={`/services/${service.slug}/`}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className={cn(
                'group flex items-center gap-x-[46px] transition-colors duration-[var(--lb-dur)] ease-brand',
                on
                  ? 'border-y border-border-dark bg-purple-deep px-[30px] py-[30px]'
                  : 'border-b border-border-dark px-0 py-[30px]',
              )}
            >
              <span className="flex min-w-0 flex-1 flex-col gap-y-3 md:flex-row md:items-center md:gap-x-10">
                {/* Ikon resmi dari Figma — PNG putih, hanya dipakai di atas latar
                    gelap. Halaman service yang berlatar terang tetap memakai
                    ServiceIcon (SVG) supaya tetap terlihat. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/assets/icons/service-${service.slug}.png`}
                  alt=""
                  aria-hidden="true"
                  className="h-11 w-11 shrink-0 object-contain"
                />
                <span className="w-full shrink-0 text-[clamp(1.5rem,2.5vw,2.25rem)] font-bold leading-none text-white md:w-[clamp(14rem,22vw,25rem)]">
                  {service.name}
                </span>
                <span
                  className={cn(
                    'min-w-0 text-[clamp(1rem,1.4vw,1.25rem)] leading-[1.2] transition-colors',
                    on ? 'text-white' : 'text-muted-dark',
                  )}
                >
                  {SERVICE_SUMMARIES[service.slug]}
                </span>
              </span>

              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="hidden h-12 w-12 shrink-0 text-white md:block"
              >
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          );
        })}
      </Container>
    </section>
  );
}
