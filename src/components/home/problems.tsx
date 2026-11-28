import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { SmartLink } from "@/components/ui/smart-link";
import type { homePage } from "@/content/home";
import { offeringBySlug, offeringHref } from "@/content/offerings";

type HomeProblemsProps = (typeof homePage)["problems"];

/** Six problems in the visitor's own words, each turned into the fix we already build. */
export function HomeProblems({ eyebrow, heading, accent, lede, labels, items }: HomeProblemsProps) {
  return (
    <Section id="problems" tone="tint" aria-labelledby="problems-heading">
      <Container>
        <SectionHeader id="problems-heading" eyebrow={eyebrow} title={heading} accent={accent} lede={lede} />
        <Reveal as="ul" stagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const offering = offeringBySlug(item.offering);
            return (
              <li
                key={item.offering}
                className="group/problem lift sweep-host relative flex flex-col rounded-card bg-paper p-6 ring-1 ring-line sm:p-7"
              >
                <p className="font-mono text-micro text-brand uppercase">{labels.problem}</p>
                <p className="mt-3 font-display text-title text-balance">“{item.problem}”</p>
                <div className="mt-6 border-t border-dashed border-line-strong pt-5">
                  <p className="flex items-center gap-2 font-mono text-micro text-ok uppercase">
                    <Icon name="check" stroke={2.5} className="size-3.5" />
                    {labels.fix}
                  </p>
                  <p className="mt-2 text-small text-pretty text-copy">{item.fix}</p>
                </div>
                <p className="mt-auto pt-6">
                  <SmartLink
                    href={offeringHref(offering)}
                    className="inline-flex items-center gap-2.5 font-medium after:absolute after:inset-0 after:rounded-card focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-(--tone-focus)"
                  >
                    <span className="grid size-8 place-items-center rounded-sm bg-panel-2 text-brand transition-colors duration-(--duration-base) group-hover/problem:bg-brand group-hover/problem:text-paper group-has-focus-visible/problem:bg-brand group-has-focus-visible/problem:text-paper">
                      <Icon name={offering.icon} className="size-4" />
                    </span>
                    <span className="sweep">{offering.name}</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-(--duration-base) ease-out group-hover/problem:translate-x-1 motion-reduce:transition-none"
                    >
                      →
                    </span>
                  </SmartLink>
                </p>
              </li>
            );
          })}
        </Reveal>
      </Container>
    </Section>
  );
}
