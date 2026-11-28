import { Reveal } from "@/components/motion/reveal";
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
        <Reveal as="ul" stagger={110} className="grid gap-5 lg:grid-cols-3">
          {items.map((pillar) => (
            <li key={pillar.title} className="group/pillar lift flex flex-col rounded-panel bg-panel p-7 ring-1 ring-line sm:p-8">
              <span className="grid size-12 place-items-center rounded-sm bg-ink text-paper transition-colors duration-(--duration-base) group-hover/pillar:bg-brand">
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
                        className="group/row relative flex min-h-13 items-center gap-3 py-2 font-medium transition-colors duration-(--duration-fast) before:absolute before:inset-y-2 before:-left-3 before:w-0.5 before:origin-center before:scale-y-0 before:rounded-full before:bg-brand before:transition-transform before:duration-(--duration-base) hover:text-brand hover:before:scale-y-100 focus-visible:before:scale-y-100 motion-reduce:before:transition-none sm:before:-left-4"
                      >
                        <Icon name={offering.icon} className="size-4.5 text-brand" />
                        <span className="flex-1 transition-transform duration-(--duration-base) ease-out group-hover/row:translate-x-1 group-focus-visible/row:translate-x-1 motion-reduce:transition-none">
                          {offering.name}
                        </span>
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
        </Reveal>
      </Container>
    </Section>
  );
}
