import type { ReactNode } from "react";
import { Film } from "@/components/media/film";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import type { FeaturedCase as FeaturedCaseData } from "@/content/types";

const headingId = "featured-case-heading";

type FeaturedCaseProps = {
  featured: FeaturedCaseData;
  /** The case's status pill, set beside the eyebrow. */
  status: ReactNode;
  /**
   * Set where the case sits just under the hero (/work), where its poster is often the largest
   * paint: the film shows at once, its poster is preloaded, and the copy does not wait for it.
   */
  aboveFold?: boolean;
};

/** A featured case: its film beside the copy from 1080px, the film first below that. */
export function FeaturedCase({ featured, status, aboveFold = false }: FeaturedCaseProps) {
  const { eyebrow, heading, lede, facts, media, cta } = featured;
  const film = (
    <Film
      film={media}
      playLabel={media.playLabel}
      pauseLabel={media.pauseLabel}
      sizes="(min-width: 1280px) 680px, (min-width: 1080px) 54vw, 100vw"
      preload={aboveFold}
    />
  );

  return (
    <Section id="featured-case" divider aria-labelledby={headingId}>
      <Container className="grid gap-6 sm:gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-center lg:gap-16">
        {aboveFold ? film : <Reveal>{film}</Reveal>}
        {/* The copy follows the film's reveal by a beat; a film that shows at once leaves nothing to follow. */}
        <Reveal delay={aboveFold ? undefined : 70}>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <Eyebrow>{eyebrow}</Eyebrow>
            {status}
          </div>
          <h2 id={headingId} className="mt-3 text-display text-balance sm:mt-5">
            {heading}
          </h2>
          <p className="mt-4 max-w-[34em] text-lede text-pretty text-copy">{lede}</p>
          <dl className="mt-5 sm:mt-7">
            {facts.map((fact) => (
              <div key={fact.label} className="border-t border-divider py-3 last:border-b sm:py-4">
                <dt className="font-mono text-micro text-muted uppercase">{fact.label}</dt>
                <dd className="mt-2 text-small text-pretty">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <TextLink href={cta.href} arrow className="mt-3">
            {cta.label}
          </TextLink>
        </Reveal>
      </Container>
    </Section>
  );
}
