'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/motion/Reveal';
import { cn } from '@/lib/cn';

/**
 * Akordeon FAQ — judul di kiri, daftar di kanan.
 *
 * Angka mengikuti Figma pada 1440px:
 *   latar    putih, padding 56px 0 72px
 *   kiri     lebar 535px; kanan lebar 759px
 *   item     padding 18px 0, garis atas 1px #5D5D7C, jarak 14px
 *   tanya    24px/500 #080C2E
 *   jawab    20px/400 line-height 130% #5D5D7C
 *   penanda  terbuka: lingkaran 30px #640EF1 dengan tanda silang putih
 *            tertutup: lingkaran 32px bergaris #858585 dengan tanda tambah
 *
 * Memakai <button> dengan aria-expanded dan aria-controls supaya bisa
 * dioperasikan penuh lewat keyboard. Jawaban dilepas dari DOM saat tertutup,
 * tetapi teks yang sama juga dikirim sebagai FAQPage JSON-LD, jadi Google
 * tetap membacanya.
 */
export function Faq({
  items,
  title = 'Frequently asked',
}: {
  items: readonly { question: string; answer: string }[];
  title?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-surface pb-[clamp(3rem,5vw,4.5rem)] pt-[clamp(2.5rem,3.9vw,3.5rem)]">
      <Container className="pb-6 pt-[clamp(2.5rem,4.4vw,4rem)]">
        <div className="grid gap-x-[18px] gap-y-10 lg:grid-cols-[minmax(0,33.5rem)_minmax(0,1fr)]">
          <div>
            <Reveal y={12}>
              <p className="lb-eyebrow mb-3.5 text-purple">FAQ</p>
            </Reveal>
            <Reveal y={14}>
              <h2 className="lb-h2 max-w-[16ch] text-ink">{title}</h2>
            </Reveal>
          </div>

          <div>
            {items.map((item, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={item.question}
                  className={cn(
                    'border-t border-muted py-[18px]',
                    i === items.length - 1 && 'border-b',
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="flex w-full items-start justify-between gap-[14px] text-left"
                  >
                    <span className="text-[clamp(1.125rem,1.7vw,1.5rem)] font-medium leading-[1.2] text-ink">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'mt-0.5 flex shrink-0 items-center justify-center rounded-full transition-colors duration-[var(--lb-dur-fast)]',
                        isOpen
                          ? 'h-[30px] w-[30px] bg-purple text-white'
                          : 'h-8 w-8 border border-[#858585] text-ink',
                      )}
                    >
                      <svg viewBox="0 0 16 16" className="h-[15px] w-[15px]">
                        <path
                          d="M8 1.5v13M1.5 8h13"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          className={cn(
                            'origin-center transition-transform duration-[var(--lb-dur)] ease-brand',
                            isOpen && 'rotate-45',
                          )}
                        />
                      </svg>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-[14px] text-[clamp(1rem,1.4vw,1.25rem)] leading-[1.3] text-muted">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
