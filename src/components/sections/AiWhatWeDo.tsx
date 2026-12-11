import { Container } from '@/components/ui/Container';
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/Reveal';
import { AI_WHAT_WE_DO } from '@/content/services/ai-algorithm';
import { cn } from '@/lib/cn';

/**
 * "What We Do" pada halaman AI Algorithm.
 *
 * Satu-satunya seksi yang memakai palet lama Limabit (lime #8CE100 dan hijau
 * tua #395C00), sesuai permintaan untuk mempertahankan warna halaman ini.
 * Skala huruf dan ritme jaraknya tetap mengikuti sistem baru supaya terasa
 * satu keluarga dengan halaman lain.
 */
export function AiWhatWeDo() {
  return (
    <section className="bg-[var(--lb-ai-surface)] py-[var(--lb-section-y)]">
      <Container>
        <Reveal y={14}>
          <h2 className="lb-h2 max-w-[20ch] text-ink">{AI_WHAT_WE_DO.title}</h2>
        </Reveal>
        <Reveal y={14} delay={0.06}>
          <p className="mt-5 max-w-2xl text-[clamp(1.125rem,1.7vw,1.5rem)] leading-[1.45] text-muted">
            {AI_WHAT_WE_DO.lead}
          </p>
        </Reveal>

        <RevealGroup className="mt-[var(--lb-block-gap)] grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {AI_WHAT_WE_DO.cards.map((card) => {
            const lime = card.tone === 'lime';
            return (
              <RevealItem key={card.title} className="h-full">
                <div
                  className={cn(
                    'flex h-full flex-col rounded-sm p-7',
                    lime ? 'bg-[var(--lb-ai-lime)]' : 'bg-card',
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.icon}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="h-10 w-10 object-contain"
                  />
                  <h3
                    className={cn(
                      'mt-6 text-[clamp(1.25rem,1.8vw,1.625rem)] font-bold leading-tight',
                      lime ? 'text-[var(--lb-ai-green)]' : 'text-ink',
                    )}
                  >
                    {card.title}
                  </h3>
                  <p
                    className={cn(
                      'mt-4 text-[clamp(1rem,1.25vw,1.125rem)] leading-[1.5]',
                      lime ? 'text-[var(--lb-ai-green)]' : 'text-muted',
                    )}
                  >
                    {card.body}
                  </p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Container>
    </section>
  );
}
