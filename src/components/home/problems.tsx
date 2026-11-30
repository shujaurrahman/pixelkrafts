import { PlayGate } from "@/components/motion/play-gate";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { SmartLink } from "@/components/ui/smart-link";
import type { homePage } from "@/content/home";
import { offeringBySlug, offeringHref } from "@/content/offerings";
import { cx } from "@/lib/cx";
import { ProblemScene } from "./problem-scenes";
import { snapCard, snapRow } from "./snap-row";

type HomeProblemsProps = (typeof homePage)["problems"];

/**
 * Six everyday problems, each as a small moving picture and a few words, with
 * the fix we already build as one linked line. The whole card follows the link.
 */
export function HomeProblems({ eyebrow, heading, accent, lede, fixLabel, items }: HomeProblemsProps) {
  return (
    <Section id="problems" tone="tint" aria-labelledby="problems-heading">
      <Container>
        <SectionHeader id="problems-heading" eyebrow={eyebrow} title={heading} accent={accent} lede={lede} />
        {/* On phones the cards run in one row that scrolls sideways. */}
        <Reveal as="ul" stagger={90} className={cx("grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5", snapRow)}>
          {items.map((item) => {
            const offering = offeringBySlug(item.offering);
            return (
              <li key={item.scene} className={cx("group/problem lift sweep-host relative rounded-card bg-paper p-2 ring-1 ring-line", snapCard)}>
                <PlayGate threshold={0.6}>
                  <ProblemScene scene={item.scene} />
                </PlayGate>
                <div className="flex flex-col gap-3 px-3.5 pt-5 pb-4">
                  <h3 className="font-display text-title text-balance">{item.title}</h3>
                  <p className="flex items-start gap-2.5 text-small text-copy">
                    <span className="mt-px rounded-xs bg-brand-soft px-1.5 py-0.5 font-mono text-micro text-brand uppercase">
                      {fixLabel}
                    </span>
                    <SmartLink
                      href={offeringHref(offering)}
                      className="flex-1 text-pretty after:absolute after:inset-0 after:rounded-card focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-(--tone-focus)"
                    >
                      <span className="sweep">{item.fix}</span>
                    </SmartLink>
                    <span
                      aria-hidden="true"
                      className="text-brand transition-transform duration-(--duration-base) ease-out group-hover/problem:translate-x-1 motion-reduce:transition-none"
                    >
                      →
                    </span>
                  </p>
                </div>
              </li>
            );
          })}
        </Reveal>
      </Container>
    </Section>
  );
}
