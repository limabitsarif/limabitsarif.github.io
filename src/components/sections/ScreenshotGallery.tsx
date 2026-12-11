'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/cn';

type Shot = { src: string; w: number; h: number; caption: string; module: string; placeholder?: boolean };

/**
 * Galeri screen capture SCASY.
 *
 * Layout: preview besar + strip thumbnail yang bisa diklik.
 * Kotak pratinjau mengikuti rasio asli tiap capture (`w` dan `h` di data) dan
 * gambar memakai object-contain, jadi tidak ada bagian yang terpotong oleh CSS.
 * Gambar yang masih dummy menampilkan badge "Placeholder" — begitu `placeholder`
 * dihapus dari data di src/content/scasy.ts, badge hilang dengan sendirinya.
 * Tidak ada perubahan komponen yang diperlukan saat mengganti file.
 */
export function ScreenshotGallery({ shots }: { shots: readonly Shot[] }) {
  const [active, setActive] = useState(0);
  const shot = shots[active];

  const go = (dir: -1 | 1) => setActive((i) => (i + dir + shots.length) % shots.length);

  return (
    <Section id="screens" tone="alt">
      <SectionHeading
        eyebrow="Inside SCASY"
        title="What the system looks like"
        lead="Sign-in, the administrator home, academic setup, student charts and system preferences, taken from the live application."
      />

      <div className="mt-12">
        {/* --- Preview besar --- */}
        <div className="relative overflow-hidden rounded-lg border border-border bg-card shadow-md">
          {/* Bar jendela palsu — memberi konteks "ini tangkapan layar aplikasi". */}
          <div className="flex items-center gap-2 border-b border-border bg-surface-alt px-5 py-3">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-border" />
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-border" />
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-border" />
            <span className="ml-3 truncate text-[0.9375rem] font-medium text-muted">{shot.module}</span>
            {shot.placeholder && (
              <span className="ml-auto shrink-0 rounded-full bg-lime/25 px-2.5 py-1 text-[0.8125rem] font-bold uppercase tracking-wider text-lime-deep">
                Placeholder
              </span>
            )}
          </div>

          <div className="relative bg-card" style={{ aspectRatio: `${shot.w} / ${shot.h}` }}>
            <AnimatePresence mode="wait">
              <motion.img
                key={shot.src}
                src={shot.src}
                alt={`SCASY: ${shot.caption}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-contain"
              />
            </AnimatePresence>

            {/* Kontrol prev/next */}
            {shots.length > 1 && (
              <>
                <GalleryArrow direction="prev" onClick={() => go(-1)} />
                <GalleryArrow direction="next" onClick={() => go(1)} />
              </>
            )}
          </div>

          <p className="border-t border-border px-5 py-4 text-[1rem] leading-[1.45] text-ink">
            <span className="font-semibold">{shot.caption}</span>
            <span className="text-muted">, {shot.module}</span>
          </p>
        </div>

        {/* --- Thumbnail --- */}
        <div
          role="tablist"
          aria-label="SCASY screens"
          className="mt-4 grid grid-cols-5 gap-2 sm:gap-3"
        >
          {shots.map((s, i) => (
            <button
              key={s.src}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={s.caption}
              onClick={() => setActive(i)}
              className={cn(
                /* Garis 1px, sama seperti seluruh situs. Sebelumnya 2px dan jadi satu-
                   satunya ketebalan berbeda di seluruh halaman. */
                'overflow-hidden rounded-sm border bg-card transition-all duration-[var(--lb-dur-fast)]',
                i === active
                  ? 'border-purple opacity-100 shadow-md'
                  : 'border-border opacity-55 hover:opacity-90',
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.src}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="aspect-[1600/826] w-full object-cover object-top"
              />
            </button>
          ))}
        </div>

        {shots.some((s) => s.placeholder) && (
          <p className="mt-5 text-[0.8125rem] leading-relaxed text-muted">
            Screens marked <span className="font-semibold text-lime-deep">Placeholder</span> are dummy wireframes
            standing in for the real captures. Replace the files in{' '}
            <code className="rounded bg-card px-1.5 py-0.5 text-[0.8125rem]">public/assets/scasy/</code> and the badge
            disappears automatically.
          </p>
        )}
      </div>
    </Section>
  );
}

/** Tombol navigasi galeri. */
function GalleryArrow({ direction, onClick }: { direction: 'prev' | 'next'; onClick: () => void }) {
  const isPrev = direction === 'prev';
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isPrev ? 'Previous screen' : 'Next screen'}
      className={cn(
        'absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card/90 text-ink shadow-md backdrop-blur transition-all hover:bg-card hover:text-purple',
        isPrev ? 'left-4' : 'right-4',
      )}
    >
      <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {isPrev ? <path d="M12.5 4.5 7 10l5.5 5.5" /> : <path d="M7.5 4.5 13 10l-5.5 5.5" />}
      </svg>
    </button>
  );
}
