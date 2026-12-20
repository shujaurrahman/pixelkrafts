import { AiEngineMark, aiEngines, type AiEngineId } from "@/components/brand/ai-engines";
import { PlayGate } from "@/components/motion/play-gate";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import type { homePage } from "@/content/home";
import { AiAnswerDemo } from "./ai-answer-demo";
import styles from "./ai-search.module.css";

// The names that turn in the heading, where the full one is too long.
const tickerNames: Partial<Record<AiEngineId, string>> = { "google-ai": "Google AI" };
const engineName = (id: AiEngineId) => tickerNames[id] ?? aiEngines.find((engine) => engine.id === id)?.name ?? id;

/**
 * AI search visibility, after Cintra's hero: a question whose subject turns through the
 * assistants' names, then one demo that sends a buyer's question to four of them and
 * counts how many answers name the shop.
 */
export function HomeAiSearch({ heading, spoken, accent, lede, cta, engines, demo, meter, caption, link }: (typeof homePage)["aiSearch"]) {
  // The first name again at the end, so the loop closes.
  const turning = [...engines, engines[0]];

  return (
    <Section id="ai-search" tone="ink" aria-labelledby="ai-search-heading" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="ink-grid absolute inset-0 -z-10 mask-radial-from-10% mask-radial-to-70% mask-radial-at-top" />
      <div aria-hidden="true" className="brand-glow absolute -top-56 left-1/2 -z-10 size-[46rem] -translate-x-1/2 opacity-90" />

      <Container>
        <PlayGate threshold={0.5} className="text-center">
          <h2 id="ai-search-heading" className="text-page text-balance">
            <span className="block">
              {heading} <span className="sr-only">{spoken},</span>
              <span aria-hidden="true" className={styles.ticker}>
                <span className={styles.tickerTrack}>
                  {turning.map((id, index) => (
                    <span key={`${id}-${index}`} className={styles.tickerItem}>
                      <AiEngineMark id={id} className={styles.tickerMark} />
                      {engineName(id)}
                    </span>
                  ))}
                </span>
              </span>
            </span>
            <span className="block text-brand-bright">{accent}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[30em] text-lede text-balance text-copy">{lede}</p>
          <ButtonLink href={cta.href} className="mt-7">
            {cta.label}
          </ButtonLink>
        </PlayGate>

        <div className="mt-10 sm:mt-16">
          <AiAnswerDemo steps={demo} meter={meter} caption={caption} link={<TextLink href={link.href}>{link.label}</TextLink>} />
        </div>
      </Container>
    </Section>
  );
}
