import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

/**
 * Kartu dasar. `interactive` menambah efek angkat halus saat hover —
 * dipakai hanya pada kartu yang benar-benar bisa diklik.
 */
export function Card({
  children,
  className,
  interactive = false,
  tone = 'light',
}: {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  tone?: 'light' | 'dark';
}) {
  return (
    <div
      className={cn(
        'rounded-lg p-7 transition-all duration-[var(--lb-dur)] ease-brand',
        tone === 'light' ? 'border border-border bg-card' : 'bg-ink text-white',
        interactive && 'hover:border-purple/40 hover:shadow-md',
        className,
      )}
    >
      {children}
    </div>
  );
}
