import { cn } from '@/lib/cn';

/** Label kata kunci kecil. Juga berfungsi sebagai sinyal kata kunci untuk SEO. */
export function Chip({ children, tone = 'default' }: { children: string; tone?: 'default' | 'lime' | 'dark' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-[0.8125rem] font-medium leading-none',
        tone === 'default' && 'bg-surface-alt text-muted',
        tone === 'lime' && 'bg-lime/20 text-lime-deep',
        tone === 'dark' && 'bg-white/10 text-white/80',
      )}
    >
      {children}
    </span>
  );
}
