import type { ElementType, ReactNode } from 'react';
import { cn } from '@/lib/cn';

/** Pembungkus lebar maksimum. Satu-satunya tempat lebar konten ditentukan. */
export function Container({
  as: Tag = 'div',
  className,
  children,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}) {
  return <Tag className={cn('lb-container', className)}>{children}</Tag>;
}
