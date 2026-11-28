import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import type { homePage } from "@/content/home";
import { AiAnswerDemo } from "./ai-answer-demo";
import { AiSearchServices } from "./ai-search-services";

type HomeAiSearchProps = (typeof homePage)["aiSearch"];

/**
 * The AI search offer on an ink band, after Cintra's: the problem in one
 * line, then one AI chat that acts out the four steps, then the six pieces
 * of work, each with a small picture, and an honest note.
 */
export function HomeAiSearch({
  eyebrow,
  eyebrowDetail,
  heading,
  accent,
  lede,
  engines,
  demo,
  services,
  note,
  cta,
  secondary,
}: HomeAiSearchProps) {
  return (
    <Section id="ai-search" tone="ink" aria-labelledby="ai-search-heading" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="ink-grid absolute inset-0 -z-10 mask-radial-from-10% mask-radial-to-75% mask-radial-at-top" />
      <div aria-hidden="true" className="brand-glow absolute -top-48 -left-40 -z-10 size-[40rem]" />
      <div aria-hidden="true" className="brand-glow absolute top-[38%] -right-56 -z-10 size-[44rem] opacity-80" />

      <Container>
        <div className="grid items-end gap-x-24 gap-y-6 lg:grid-cols-2">
          <div className="flex flex-col gap-5">
            <Eyebrow detail={eyebrowDetail}>{eyebrow}</Eyebrow>
            <h2 id="ai-search-heading" className="text-display text-balance">
              {heading} <span className="text-brand-bright">{accent}</span>
            </h2>
          </div>
          <div className="flex flex-col gap-5">
            <p className="max-w-[34rem] text-body leading-[1.6] text-copy">{lede}</p>
            <div className="flex flex-wrap items-center gap-2">
              <span className="me-1 font-mono text-micro text-muted uppercase">{engines.label}</span>
              {engines.items.map((engine) => (
                <span key={engine} className="rounded-pill border border-divider px-3 py-1 text-small text-copy">
                  {engine}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-[clamp(3rem,6vw,5rem)]">
          <AiAnswerDemo steps={demo} />
        </div>

        <div className="mt-[clamp(4.5rem,9vw,7.5rem)] mb-[clamp(1.75rem,3vw,2.5rem)] flex flex-wrap items-end justify-between gap-x-12 gap-y-3">
          <h3 className="font-display text-heading">{services.heading}</h3>
          <p className="text-body text-copy">{services.lede}</p>
        </div>
        <AiSearchServices items={services.items} />

        <div className="mt-[clamp(2.5rem,4vw,3.5rem)] flex flex-col gap-6 border-t border-divider pt-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-[36rem] text-small text-muted">{note}</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={cta.href} arrow>
              {cta.label}
            </ButtonLink>
            <ButtonLink href={secondary.href} variant="secondary">
              {secondary.label}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
