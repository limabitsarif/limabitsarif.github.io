import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

/**
 * Baris berjalan tanpa putus.
 *
 * Isinya dirender dua kali lalu digeser -50%, sehingga saat animasi mengulang
 * posisinya identik dan sambungannya tidak terlihat. Salinan kedua
 * aria-hidden supaya pembaca layar tidak membacanya dua kali.
 *
 * Animasi berhenti sendiri bila pengguna menyalakan "reduce motion"
 * (lihat --lb-dur di tokens.css) dan saat kursor berada di atasnya.
 */
export function Marquee({
  children,
  className,
  reverse = false,
  duration = '42s',
}: {
  children: ReactNode;
  className?: string;
  reverse?: boolean;
  duration?: string;
}) {
  return (
    <div
      className={cn(
        'group relative flex w-full overflow-hidden',
        // Tepi kiri-kanan dilembutkan supaya logo yang terpotong terbaca
        // sebagai "berjalan keluar", bukan sebagai tata letak yang rusak.
        '[mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]',
        className,
      )}
    >
      <div
        className="flex w-max shrink-0 animate-marquee items-center group-hover:[animation-play-state:paused] motion-reduce:animate-none"
        style={{ animationDuration: duration, animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
