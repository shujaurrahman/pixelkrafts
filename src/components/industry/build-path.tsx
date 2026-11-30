import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { SmartLink } from "@/components/ui/smart-link";
import { snapCardSm, snapRowSm } from "@/components/ui/snap-row";
import { industryLabels, resolveOffering, type Industry } from "@/content/industries";
import { offeringHref, offeringLabels } from "@/content/offerings";
import { cx } from "@/lib/cx";

/**
 * What we would build first, in order, as numbered cards joined by arrows. On
 * phones the cards scroll sideways in one row, so the order still reads left to right.
 */
export function BuildPath({ build }: { build: Industry["build"] }) {
  const steps = build.flatMap(({ slug, why }) => {
    const offering = resolveOffering(slug);
    return offering ? [{ offering, why }] : [];
  });

  return (
    <Section id="build" aria-labelledby="build-heading">
      <Container>
        <SectionHeader
          id="build-heading"
          eyebrow={industryLabels.build.eyebrow}
          title={industryLabels.build.heading}
          accent={industryLabels.build.accent}
        />
        <Reveal
          as="ol"
          stagger={110}
          className={cx("grid gap-4 md:grid-cols-2 lg:gap-8", steps.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3", snapRowSm)}
        >
          {steps.map(({ offering, why }, index) => (
            <li key={offering.slug} className={cx("relative", snapCardSm)}>
              {index > 0 ? (
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 -left-6.5 hidden size-5 -translate-y-1/2 place-items-center text-brand lg:grid"
                >
                  <Icon name="arrow" className="size-5" />
                </span>
              ) : null}
              <article
                className={cx(
                  "group/card lift sweep-host relative flex h-full flex-col rounded-card bg-paper p-5 ring-1 ring-line sm:p-7",
                  "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-(--tone-focus)",
                )}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-display text-heading text-brand tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                  <span className="font-mono text-micro text-slate uppercase">{offeringLabels[offering.kind]}</span>
                </div>
                <div className="mt-4 flex items-center gap-3 sm:mt-6">
                  <span className="grid size-11 flex-none place-items-center rounded-sm bg-panel-2 text-brand transition-colors duration-(--duration-base) group-hover/card:bg-brand group-hover/card:text-paper group-has-[a:focus-visible]/card:bg-brand group-has-[a:focus-visible]/card:text-paper">
                    <Icon name={offering.icon} className="size-5.5" />
                  </span>
                  <h3 className="font-display text-title text-balance">
                    <SmartLink href={offeringHref(offering)} className="after:absolute after:inset-0 focus-visible:outline-none">
                      {offering.name}
                    </SmartLink>
                  </h3>
                </div>
                <p className="mt-4 text-small text-pretty text-copy">{why}</p>
                <span
                  aria-hidden="true"
                  className="mt-auto inline-flex items-center gap-1.5 pt-4 text-small font-medium sm:pt-6 text-ink transition-colors duration-(--duration-base) group-hover/card:text-brand"
                >
                  <span className="sweep">{offeringLabels.learnMore}</span>
                  <span className="transition-transform duration-(--duration-base) ease-out group-hover/card:translate-x-1 motion-reduce:transition-none">
                    →
                  </span>
                </span>
              </article>
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
