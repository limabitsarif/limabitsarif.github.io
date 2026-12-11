import { cn } from '@/lib/cn';
import { Reveal } from '@/components/motion/Reveal';

/**
 * Judul seksi editorial.
 *
 * Reveal per kata sengaja TIDAK dipakai di sini. Saat dipasang di setiap judul,
 * efeknya berubah dari aksen jadi tic — halaman terasa gelisah dan dibuat-buat.
 * Reveal per kata kini hanya untuk satu H1 per halaman; seksi cukup fade halus.
 *
 * Finalisasi Figma tidak memakai nomor seksi maupun garis pemisah di atas judul:
 * hanya label (22px) lalu judul. Prop `index` karena itu dihapus.
 */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'left',
  invert = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: 'left' | 'center';
  invert?: boolean;
  className?: string;
}) {
  return (
    <div className={cn(align === 'center' && 'text-center', className)}>
      {eyebrow && (
        <Reveal y={12}>
          <p className={cn('lb-eyebrow mb-3.5', invert ? 'text-purple-soft' : 'text-purple')}>{eyebrow}</p>
        </Reveal>
      )}

      <Reveal y={14}>
        <h2
          className={cn(
            'lb-h2 max-w-[20ch]',
            invert ? 'text-white' : 'text-ink',
            align === 'center' && 'mx-auto',
          )}
        >
          {title}
        </h2>
      </Reveal>

      {lead && (
        <Reveal y={14} delay={0.06}>
          <p
            className={cn(
              'lb-lead mt-6 max-w-2xl leading-[1.45]',
              invert ? 'text-white/60' : 'text-muted',
              align === 'center' && 'mx-auto',
            )}
          >
            {lead}
          </p>
        </Reveal>
      )}
    </div>
  );
}
