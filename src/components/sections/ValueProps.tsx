import { Container } from '@/components/ui/Container';
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/Reveal';
import { VALUE_PROPS } from '@/content/home';

/**
 * Value proposition — dua kolom, empat butir.
 *
 * Angka mengikuti Figma pada 1440px:
 *   latar    #F5F5F5, padding 48px 0 72px
 *   judul    padding 64px 64px 24px, jarak antar elemen 18px
 *   lead     30px/400, line-height 36px, #5D5D7C
 *   grid     padding 40px 64px, jarak antar kolom & baris 40px, kolom 636px
 *   butir    nomor & judul 26px/500, isi 22px/400 line-height 130%
 */
export function ValueProps() {
  return (
    <section className="bg-surface-alt pb-[clamp(3rem,5vw,4.5rem)] pt-[clamp(2rem,3.4vw,3rem)]">
      <Container className="pb-6 pt-[clamp(2.5rem,4.4vw,4rem)]">
        <Reveal y={12}>
          <p className="lb-eyebrow mb-3.5 text-purple">Value propositions</p>
        </Reveal>
        <Reveal y={14}>
          <h2 className="lb-h2 max-w-[22ch] text-ink">{VALUE_PROPS.title}</h2>
        </Reveal>
        <Reveal y={14} delay={0.06}>
          <p className="mt-[18px] max-w-[40rem] text-[clamp(1.25rem,2.1vw,1.875rem)] leading-[1.2] text-muted">
            {VALUE_PROPS.lead}
          </p>
        </Reveal>
      </Container>

      <Container className="py-10">
        <RevealGroup className="grid gap-10 md:grid-cols-2">
          {VALUE_PROPS.items.map((item) => (
            <RevealItem key={item.number}>
              <div className="flex flex-col gap-3">
                <span className="text-[clamp(1.25rem,1.8vw,1.625rem)] font-medium leading-[1.3] text-muted">
                  {item.number}
                </span>
                <h3 className="lb-h4 text-ink">{item.title}</h3>
                <p className="text-[clamp(1rem,1.55vw,1.375rem)] leading-[1.3] text-muted">
                  {item.description}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
