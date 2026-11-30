import { AiEngineMark, aiEngines, type AiEngineId } from "@/components/brand/ai-engines";
import { PlayGate } from "@/components/motion/play-gate";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import type { homePage } from "@/content/home";
import { AiAnswerDemo } from "./ai-answer-demo";
import styles from "./ai-search.module.css";

type HomeAiSearchProps = (typeof homePage)["aiSearch"];

// The names that turn in the heading, then the first again so the loop closes.
const tickerNames: Partial<Record<AiEngineId, string>> = { "google-ai": "Google AI" };
const engineName = (id: AiEngineId) => aiEngines.find((engine) => engine.id === id)?.name ?? id;

/**
 * AI search visibility, the first big band after the figures, after Cintra's hero:
 * a centred question whose subject turns through the assistants' names, the
 * assistants we check, and one demo that sends a buyer's question to four of
 * them and counts how many answers name the shop.
 */
export function HomeAiSearch({
  eyebrow,
  eyebrowDetail,
  heading,
  spoken,
  accent,
  lede,
  engines,
  demo,
  meter,
  caption,
  note,
  cta,
  secondary,
}: HomeAiSearchProps) {
  const turning = [...engines.marks, engines.marks[0]];

  return (
    <Section id="ai-search" tone="ink" aria-labelledby="ai-search-heading" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="ink-grid absolute inset-0 -z-10 mask-radial-from-10% mask-radial-to-70% mask-radial-at-top" />
      <div aria-hidden="true" className="brand-glow absolute -top-56 left-1/2 -z-10 size-[46rem] -translate-x-1/2 opacity-90" />
      <div aria-hidden="true" className="brand-glow absolute top-[52%] -right-72 -z-10 size-[40rem] opacity-60" />
      <div aria-hidden="true" className="brand-glow absolute top-[60%] -left-72 -z-10 size-[34rem] opacity-50" />

      <Container>
        <PlayGate threshold={0.5} className="mx-auto flex max-w-[56rem] flex-col items-center gap-5 text-center sm:gap-6">
          <Eyebrow detail={eyebrowDetail}>{eyebrow}</Eyebrow>
          <h2 id="ai-search-heading" className="text-page text-balance">
            <span className="block">
              {heading} <span className="sr-only">{spoken},</span>
              <span aria-hidden="true" className={styles.ticker}>
                <span className={styles.tickerTrack}>
                  {turning.map((id, index) => (
                    <span key={`${id}-${index}`} className={styles.tickerItem}>
                      <AiEngineMark id={id} className={styles.tickerMark} />
                      {tickerNames[id] ?? engineName(id)}
                    </span>
                  ))}
                </span>
              </span>
              <span aria-hidden="true">,</span>
            </span>
            <span className="block text-brand-bright">{accent}</span>
          </h2>
          <p className="max-w-[40rem] text-lede leading-[1.55] text-copy">{lede}</p>
          <div className="flex flex-wrap justify-center gap-3">
            {/* On a phone the label is wider than the screen, so it may wrap to two lines there. */}
            <ButtonLink href={cta.href} arrow className="max-sm:py-3 max-sm:whitespace-normal">
              {cta.label}
            </ButtonLink>
            <ButtonLink href={secondary.href} variant="secondary">
              {secondary.label}
            </ButtonLink>
          </div>
          <div className="mt-2 flex flex-col items-center gap-3 sm:mt-4">
            <p className="font-mono text-micro tracking-[0.08em] text-muted uppercase">{engines.label}</p>
            <ul className="flex flex-wrap justify-center gap-2">
              {engines.marks.map((id) => (
                <li
                  key={id}
                  className="inline-flex h-9 items-center gap-2 rounded-pill border border-divider bg-white/[0.04] px-3.5 text-small text-copy"
                >
                  <AiEngineMark id={id} className="size-4 text-paper" />
                  {engineName(id)}
                </li>
              ))}
              {engines.more.map((name) => (
                <li
                  key={name}
                  className="inline-flex h-9 items-center rounded-pill border border-divider bg-white/[0.04] px-3.5 text-small text-copy"
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </PlayGate>

        <div className="mt-[clamp(3.5rem,7vw,6rem)] max-sm:mt-10">
          <AiAnswerDemo steps={demo} meter={meter} caption={caption} />
        </div>

        <p className="mx-auto mt-6 max-w-[40rem] text-center text-small text-muted sm:mt-8">{note}</p>
      </Container>
    </Section>
  );
}
