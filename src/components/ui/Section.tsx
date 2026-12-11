import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Container } from './Container';

type Tone = 'surface' | 'alt' | 'ink' | 'card' | 'purple' | 'purpleDeep' | 'black';

/**
 * Nada seksi sesuai finalisasi Figma:
 *   surface    putih murni — dasar halaman
 *   alt        #F5F5F5 — seksi selang-seling (value propositions)
 *   ink        #080C2E — seksi statistik, "what we do", dan footer
 *   purpleDeep #320084 — seksi research-led
 *   black      #000000 — seksi kontak
 * `purple` (#640EF1) disisakan untuk aksen, bukan latar seksi penuh.
 */
const TONES: Record<Tone, string> = {
  surface: 'bg-surface text-ink',
  alt: 'bg-card text-ink',
  card: 'bg-card text-ink',
  ink: 'bg-ink text-white relative',
  purple: 'bg-purple text-white relative',
  purpleDeep: 'bg-purple-deep text-white relative',
  black: 'bg-black text-white relative',
};

/** Nada yang membuat Header membalik warnanya jadi terang. */
const DARK_TONES = new Set<Tone>(['ink', 'purple', 'purpleDeep', 'black']);

/** Pembungkus seksi dengan ritme vertikal fluid (lihat --lb-section-y). */
export function Section({
  id,
  tone = 'surface',
  className,
  containerClassName,
  children,
}: {
  id?: string;
  tone?: Tone;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      // Dibaca oleh Header untuk membalik warnanya saat melintasi seksi gelap.
      data-nav-theme={DARK_TONES.has(tone) ? 'dark' : undefined}
      className={cn('lb-section', TONES[tone], className)}
    >
      <Container className={cn('relative', containerClassName)}>{children}</Container>
    </section>
  );
}
