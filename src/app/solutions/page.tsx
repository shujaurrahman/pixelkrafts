import { Reveal } from "@/components/motion/reveal";
import { NextSteps } from "@/components/sections/next-steps";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { SmartLink } from "@/components/ui/smart-link";
import { nextSteps } from "@/content/global";
import { offeringBySlug, offeringHref } from "@/content/offerings";
import { allSolutions, solutionsPage } from "@/content/solutions";
import { workPage } from "@/content/work";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ ...solutionsPage.meta, path: "/solutions" });

export default function SolutionsPage() {
  const { hero, groups, labels } = solutionsPage;
  return (
    <main id="main">
      <PageHero {...hero} />

      <nav aria-label={labels.jump} className="sticky top-(--header-h) z-20 border-y border-line bg-paper/90 backdrop-blur">
        <Container>
          <ul className="-mx-2 flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
            {allSolutions.map((item) => (
              <li key={item.id} className="flex-none">
                <a
                  href={`#${item.id}`}
                  className="inline-flex min-h-hit items-center gap-2 rounded-pill px-3 text-small text-copy transition-colors duration-(--duration-fast) hover:bg-panel-2 hover:text-ink"
                >
                  <Icon name={item.icon} className="size-4 text-brand" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      {groups.map((group, groupIndex) => (
        <Section key={group.id} id={group.id} tone={groupIndex === 0 ? "tint" : "paper"} aria-labelledby={`${group.id}-heading`}>
          <Container>
            <SectionHeader id={`${group.id}-heading`} eyebrow={group.eyebrow} title={group.heading} />
            <Reveal as="ul" stagger={120} className="grid gap-5 lg:grid-cols-2">
              {group.items.map((item) => {
                const cases = item.cases
                  .map((slug) => workPage.explorer.items.find((card) => card.slug === slug))
                  .filter((card) => card !== undefined);
                return (
                  <li
                    key={item.id}
                    id={item.id}
                    className="flex scroll-mt-[calc(var(--header-h)+5rem)] flex-col rounded-panel bg-paper p-6 ring-1 ring-line sm:p-8"
                  >
                    <div className="flex items-center gap-3">
                      <span className="grid size-11 place-items-center rounded-sm bg-panel-2 text-brand">
                        <Icon name={item.icon} className="size-6" />
                      </span>
                      <h3 className="font-display text-heading">{item.label}</h3>
                    </div>

                    <dl className="mt-6 grid gap-5">
                      <div>
                        <dt className="font-mono text-micro text-brand uppercase">{labels.problem}</dt>
                        <dd className="mt-1.5 text-lede text-pretty">{item.problem}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-micro text-slate uppercase">{labels.first}</dt>
                        <dd className="mt-1.5 text-pretty text-copy">{item.first}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-micro text-slate uppercase">{labels.offerings}</dt>
                        <dd className="mt-2.5">
                          <ul className="flex flex-wrap gap-2">
                            {item.offerings.map((slug) => {
                              const offering = offeringBySlug(slug);
                              return (
                                <li key={slug}>
                                  <SmartLink
                                    href={offeringHref(offering)}
                                    className="inline-flex min-h-9 items-center gap-2 rounded-pill border border-line px-3.5 text-small transition-colors duration-(--duration-fast) hover:border-ink"
                                  >
                                    <Icon name={offering.icon} className="size-4 text-brand" />
                                    {offering.name}
                                  </SmartLink>
                                </li>
                              );
                            })}
                          </ul>
                        </dd>
                      </div>
                      {cases.length ? (
                        <div className="border-t border-line pt-5">
                          <dt className="font-mono text-micro text-slate uppercase">{labels.cases}</dt>
                          <dd className="mt-2">
                            <ul className="flex flex-wrap gap-x-5 gap-y-1">
                              {cases.map((card) => (
                                <li key={card.slug}>
                                  <SmartLink
                                    href={card.href}
                                    className="inline-flex min-h-hit items-center gap-1.5 text-small font-medium hover:text-brand"
                                  >
                                    {card.client}
                                    <span aria-hidden="true">→</span>
                                  </SmartLink>
                                </li>
                              ))}
                            </ul>
                          </dd>
                        </div>
                      ) : null}
                    </dl>
                  </li>
                );
              })}
            </Reveal>
          </Container>
        </Section>
      ))}

      <NextSteps {...nextSteps} />
    </main>
  );
}
