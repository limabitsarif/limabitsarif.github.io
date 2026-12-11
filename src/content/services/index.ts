import { DESIGN } from './design';
import { DEVELOPMENT } from './development';
import { AI_ALGORITHM } from './ai-algorithm';
import { MANAGED_SERVICES } from './managed-services';
import type { ServiceContent } from './types';

/** Registry service — urutan di sini menentukan urutan di homepage & halaman /services. */
export const SERVICES: ServiceContent[] = [DESIGN, DEVELOPMENT, AI_ALGORITHM, MANAGED_SERVICES];

/** Ringkasan untuk kartu di homepage. Satu kalimat, maksimal ~14 kata. */
export const SERVICE_SUMMARIES: Record<string, string> = {
  design: 'UI/UX design, design systems, interaction design and interactive prototypes.',
  development: 'Web, mobile, desktop and portal development, plus API and system integration.',
  'ai-algorithm': 'Machine learning, process optimisation, forecasting and model life-cycle management.',
  'managed-services': 'DevOps, cloud operations, observability and 24/7 tiered L1/L2 application support.',
};

export function getService(slug: string): ServiceContent | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export { DESIGN, DEVELOPMENT, AI_ALGORITHM, MANAGED_SERVICES };
export type { ServiceContent };
