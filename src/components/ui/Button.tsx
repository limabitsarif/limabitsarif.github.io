import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'secondary' | 'ghost' | 'onDark' | 'onDarkGhost';
type Size = 'sm' | 'md';

/**
 * Tombol universal — bentuk pil mengikuti Figma (radius 100px).
 *
 * Ukuran dari Figma:
 *   md : padding 16px 40px 17px, teks 18px  -> tinggi 55px (tombol dalam konten)
 *   sm : padding 16px 24px 17px, teks 16px  -> tinggi 53px (CTA di header)
 *
 * Hover hanya mengubah warna. Versi sebelumnya mengangkat tombol dan menariknya
 * ke arah kursor — dua gerakan yang tidak diminta pengguna dan membuat tata
 * letak terasa goyah.
 */
const BASE =
  'inline-flex items-center justify-center gap-2.5 rounded-pill font-medium ' +
  'transition-colors duration-[var(--lb-dur-fast)] ease-brand';

const SIZES: Record<Size, string> = {
  sm: 'px-6 pb-[17px] pt-4 text-[1rem] leading-[20px]',
  md: 'px-10 pb-[17px] pt-4 text-[1.125rem] leading-[22px]',
};

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-purple text-white hover:bg-ink',
  secondary: 'bg-ink text-white hover:bg-purple',
  /* Outline ungu — "Start a project" pada hero. */
  ghost: 'border border-purple text-purple hover:bg-purple hover:text-white',
  /* Lavender di atas latar gelap — "More info" pada section research-led. */
  onDark: 'bg-purple-soft text-ink hover:bg-white',
  /* Outline putih di atas latar gelap — tombol email pada section kontak. */
  onDarkGhost: 'border border-white text-white hover:bg-white hover:text-ink',
};

export function Button({
  href,
  variant = 'primary',
  size = 'md',
  className,
  icon,
  children,
}: {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Ikon kecil di kiri label, misalnya logo WhatsApp. */
  icon?: ReactNode;
  children: ReactNode;
}) {
  const classes = cn(BASE, SIZES[size], VARIANTS[variant], className);
  const isExternal = /^(https?:|mailto:|tel:)/.test(href);

  if (isExternal) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {icon}
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {icon}
      {children}
    </Link>
  );
}
