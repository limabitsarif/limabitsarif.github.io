'use client';

import { useState } from 'react';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/motion/Reveal';
import { SHOWCASE } from '@/content/home';
import { cn } from '@/lib/cn';

/**
 * Selected work — accordion horizontal.
 *
 * Satu panel terbuka, tiga lainnya menyempit jadi strip vertikal. Mengarahkan
 * kursor ke strip memindahkan panel yang terbuka; lebarnya beranimasi, urutan
 * panel tidak pernah berubah. Proporsi mengikuti Figma: 691px terbuka dan
 * 203px tertutup dari total konten 1312px.
 *
 * Catatan implementasi:
 *  - Panel adalah <button> sungguhan, jadi keyboard (Tab lalu fokus) dan layar
 *    sentuh (ketuk) membuka panel yang sama seperti hover. Hover saja akan
 *    membuat bagian ini mati total di ponsel.
 *  - Di bawah lg semua panel ditumpuk vertikal dan terbuka penuh — strip
 *    vertikal selebar 203px tidak masuk akal pada layar sempit.
 *  - Judul dan deskripsi adalah teks HTML, bukan bagian dari gambar, supaya
 *    terbaca crawler dan pembaca layar.
 */
export function SelectedWork() {
  const [active, setActive] = useState(0);

  return (
    <Section id="work" tone="surface">
      <div className="grid items-end gap-x-10 gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)]">
        <div>
          <Reveal y={12}>
            <p className="lb-eyebrow mb-3.5 text-purple">Selected work</p>
          </Reveal>
          <Reveal y={14}>
            <h2 className="lb-h2 max-w-[37.7rem] text-ink">{SHOWCASE.title}</h2>
          </Reveal>
        </div>
        <Reveal y={14} delay={0.06}>
          <p className="lb-lead text-muted">{SHOWCASE.lead}</p>
        </Reveal>
      </div>

      <div
        className={cn(
          'mt-[var(--lb-block-gap)] flex flex-col gap-2',
          'lg:h-[clamp(26rem,41vw,37.125rem)] lg:flex-row',
        )}
      >
        {SHOWCASE.items.map((item, i) => {
          const open = active === i;
          return (
            <button
              key={item.src}
              type="button"
              aria-expanded={open}
              aria-label={`${item.title}: ${item.description}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              style={{ flexGrow: open ? 691 : 203 }}
              className={cn(
                'group relative block h-[18rem] w-full flex-shrink overflow-hidden text-left',
                'transition-[flex-grow] duration-[600ms] ease-brand',
                'lg:h-full lg:w-auto lg:basis-0 lg:min-w-0',
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.alt}
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className={cn(
                  'absolute inset-0 h-full w-full object-cover transition-[filter,transform] duration-[600ms] ease-brand',
                  !open && 'lg:scale-[1.08] lg:brightness-[0.45]',
                )}
              />

              {/* Gradien bawah supaya caption tetap terbaca di atas gambar apa pun,
                  termasuk yang terang seperti panel CrediBook dan Jooalan. */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/90 via-black/55 to-transparent lg:h-1/2 lg:via-black/45"
              />

              {/* Tombol +/x, mengikuti Figma: 34px, latar hitam 24%, garis putih. */}
              <span
                aria-hidden="true"
                className="absolute right-3 top-3 flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white bg-black/25"
              >
                <svg viewBox="0 0 16 16" className="h-[15px] w-[15px]">
                  <path
                    d="M8 1.5v13M1.5 8h13"
                    stroke="#fff"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    className={cn('origin-center transition-transform duration-[400ms] ease-brand', open && 'rotate-45')}
                  />
                </svg>
              </span>

              {/* Label vertikal — hanya saat tertutup, dan hanya di desktop. */}
              <span
                aria-hidden="true"
                className={cn(
                  'absolute bottom-5 left-4 hidden text-[1.25rem] font-medium uppercase text-lime',
                  '[writing-mode:vertical-rl] [transform:rotate(180deg)]',
                  !open && 'lg:block',
                )}
              >
                {item.sector}
              </span>

              {/* Caption penuh — saat terbuka di desktop, dan selalu di mobile. */}
              <span
                className={cn(
                  'absolute bottom-6 left-6 right-6 flex flex-col gap-2 transition-opacity duration-[400ms]',
                  'lg:bottom-7 lg:left-7 lg:right-7',
                  open ? 'lg:opacity-100' : 'lg:pointer-events-none lg:opacity-0',
                )}
              >
                <span className="text-[1.25rem] font-medium uppercase leading-tight text-lime">{item.sector}</span>
                <span className="text-[1.125rem] font-bold leading-tight text-white">{item.title}</span>
                <span className="text-[1.125rem] font-medium leading-tight text-border">{item.description}</span>
              </span>
            </button>
          );
        })}
      </div>
    </Section>
  );
}
