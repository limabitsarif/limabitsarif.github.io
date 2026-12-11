import { cn } from '@/lib/cn';

/**
 * Ikon garis sederhana per service, digambar langsung sebagai SVG
 * supaya tidak menambah request jaringan dan selalu mengikuti warna induknya.
 */
const PATHS: Record<string, React.ReactNode> = {
  design: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="9" cy="9.5" r="1.1" />
      <circle cx="14.5" cy="9" r="1.1" />
      <circle cx="16" cy="13.5" r="1.1" />
      <path d="M12 21a3 3 0 0 1 0-6 2 2 0 0 0 0-4" />
    </>
  ),
  development: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="4" />
      <path d="M9.5 9.5 7 12l2.5 2.5M14.5 9.5 17 12l-2.5 2.5" />
    </>
  ),
  'ai-algorithm': (
    <>
      <rect x="3" y="4" width="18" height="13" rx="4" />
      <path d="M8 20.5 11 17h5" />
      <path d="M9 10.5h2M13 10.5h2M9 13.5h6" />
    </>
  ),
  'managed-services': (
    <>
      <rect x="3" y="4" width="18" height="16" rx="4" />
      <path d="M7.5 15.5v-2.5M11.5 15.5V10M15.5 15.5v-4" />
    </>
  ),
};

export function ServiceIcon({ slug, className }: { slug: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn('h-10 w-10', className)}
    >
      {PATHS[slug] ?? PATHS.development}
    </svg>
  );
}
