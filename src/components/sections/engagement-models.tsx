import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { ScrollRail } from "@/components/ui/scroll-rail";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { snapCardMd, snapRowMd } from "@/components/ui/snap-row";
import type { EngagementModel, PriceFactors, Section as SectionData } from "@/content/types";
import { cx } from "@/lib/cx";

type EngagementModelsProps = SectionData<EngagementModel> & {
  id?: string;
  /** Shown as a list beside the models. */
  priceFactors?: PriceFactors;
};

const monoLabel = "font-mono text-[0.6875rem] leading-4 font-medium tracking-[0.14em] uppercase";

/**
 * Ways to engage as plan cards, the first one on ink, with what moves the price beside them.
 * Below tablet width the plans and the price list become one row that scrolls sideways,
 * so they can be compared side by side as on a desktop instead of read as a long stack.
 */
export function EngagementModels({ id = "engage", heading, lede, items, footnote, cta, priceFactors }: EngagementModelsProps) {
  const headingId = `${id}-heading`;
  const priceId = `${id}-price`;

  return (
    <Section id={id} aria-labelledby={headingId}>
      <Container>
        <SectionHeader id={headingId} title={heading} lede={lede} />
        <ScrollRail below="md" className={cx("grid gap-4 md:grid-cols-2 lg:grid-cols-3", snapRowMd)}>
          {items.map((model, index) => {
            const modelId = `${id}-${index}`;
            const featured = index === 0;
            return (
              <article
                key={model.name}
                aria-labelledby={modelId}
                className={cx(
                  "relative isolate flex flex-col overflow-hidden rounded-panel p-5 sm:p-8",
                  snapCardMd,
                  // Side by side, the cards share four rows, so terms and hairlines line up across them.
                  "md:row-span-4 md:grid md:grid-rows-subgrid md:gap-y-0",
                  featured ? "tone-ink" : "bg-paper ring-1 ring-divider",
                  // In the two-column tablet grid an odd last card spans the row instead of sitting alone.
                  index === items.length - 1 && items.length % 2 === 1 && "md:max-lg:col-span-2",
                )}
              >
                {featured ? (
                  <div
                    aria-hidden="true"
                    className="ink-grid absolute inset-0 -z-10 mask-radial-at-top-right mask-radial-from-0% mask-radial-to-75%"
                  />
                ) : null}
                <div className="flex items-baseline justify-between gap-4">
                  <h3 id={modelId} className={cx(monoLabel, "text-muted")}>
                    {model.name}
                  </h3>
                  <span aria-hidden="true" className={cx(monoLabel, "text-muted tabular-nums")}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-4 text-[2.25rem] leading-[1.05] max-sm:text-[1.875rem] sm:mt-5 font-semibold tracking-[-0.04em] text-balance tabular-nums">
                  {model.term}
                </p>
                <p className="mt-3 text-small text-pretty text-muted">{model.for}</p>
                <ul className="mt-5 grid content-start gap-3 border-t border-divider pt-5 text-[15px] sm:mt-7 sm:pt-6 leading-[1.4]">
                  {model.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <svg
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                        className="mt-[2px] size-4 flex-none fill-none stroke-current text-accent"
                      >
                        <path d="m3.5 8.5 3 3 6-6.5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
          {priceFactors ? (
            <aside
              aria-labelledby={priceId}
              className={cx(
                "rounded-panel bg-paper p-5 ring-1 ring-divider sm:p-8 md:col-span-2 lg:col-span-1 lg:row-span-4 lg:self-stretch",
                snapCardMd,
              )}
            >
              <h3 id={priceId} className={cx(monoLabel, "text-muted")}>
                {priceFactors.heading}
              </h3>
              <ul className="mt-4 divide-y divide-divider">
                {priceFactors.items.map((factor) => (
                  <li key={factor} className="flex gap-3 py-3 text-[15px] leading-[1.4] font-medium last:pb-0">
                    <span aria-hidden="true" className="font-mono text-accent">
                      +
                    </span>
                    {factor}
                  </li>
                ))}
              </ul>
            </aside>
          ) : null}
        </ScrollRail>
        {footnote || cta ? (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 sm:mt-8">
            {footnote ? <p className="text-small text-muted">{footnote}</p> : null}
            {cta ? <ButtonLink href={cta.href}>{cta.label}</ButtonLink> : null}
          </div>
        ) : null}
      </Container>
    </Section>
  );
}
