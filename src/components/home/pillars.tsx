import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { SmartLink } from "@/components/ui/smart-link";
import type { homePage } from "@/content/home";
import { offeringBySlug, offeringHref } from "@/content/offerings";

type HomePillarsProps = (typeof homePage)["pillars"];

/** Build, automate, get found: the three things we do, each listing the offerings under it. */
export function HomePillars({ eyebrow, heading, accent, items }: HomePillarsProps) {
  return (
    <Section id="what-we-do" aria-labelledby="pillars-heading">
      <Container>
        <SectionHeader id="pillars-heading" eyebrow={eyebrow} title={heading} accent={accent} align="center" />
        <ul className="grid gap-5 lg:grid-cols-3">
          {items.map((pillar) => (
            <li key={pillar.title} className="flex flex-col rounded-panel bg-panel p-7 ring-1 ring-line sm:p-8">
              <span className="grid size-12 place-items-center rounded-sm bg-ink text-paper">
                <Icon name={pillar.icon} className="size-6" />
              </span>
              <Eyebrow dot={false} className="mt-8 text-muted">
                {pillar.eyebrow}
              </Eyebrow>
              <h3 className="mt-3 font-display text-heading text-balance">{pillar.title}</h3>
              <p className="mt-3 text-pretty text-copy">{pillar.body}</p>
              <ul className="mt-7 grid border-t border-line">
                {pillar.links.map((slug) => {
                  const offering = offeringBySlug(slug);
                  return (
                    <li key={slug} className="border-b border-line">
                      <SmartLink
                        href={offeringHref(offering)}
                        className="group/row flex min-h-13 items-center gap-3 py-2 font-medium transition-colors duration-(--duration-fast) hover:text-brand"
                      >
                        <Icon name={offering.icon} className="size-4.5 text-brand" />
                        <span className="flex-1">{offering.name}</span>
                        <span
                          aria-hidden="true"
                          className="text-faint transition-[translate,color] duration-(--duration-base) ease-out group-hover/row:translate-x-1 group-hover/row:text-brand motion-reduce:transition-none"
                        >
                          →
                        </span>
                      </SmartLink>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
