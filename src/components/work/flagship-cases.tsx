import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { MetricValue } from "@/components/ui/metric-value";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { SmartLink } from "@/components/ui/smart-link";
import { snapCardSm, snapRowSm } from "@/components/ui/snap-row";
import { TextLink } from "@/components/ui/text-link";
import { casePage } from "@/content/work/case-page";
import { workPage, type FlagshipCase, type WorkCard } from "@/content/work/work-page";
import { cx } from "@/lib/cx";
import { CaseThumb } from "./case-thumb";
import { StatusMark } from "./case-status";

const headingId = "flagship-heading";

// Two even columns, so the tiles in a row share one picture height and their copy starts
// on the same line.
const thumbSizes = "(min-width: 1320px) 636px, (min-width: 760px) 50vw, 100vw";

/** The flagship cases as large tiles: picture, industry and index, name, what was built, a line, and figures. */
export function FlagshipCases() {
  const { flagship, explorer } = workPage;
  const cards: readonly WorkCard[] = explorer.items;

  return (
    <Section id="flagship" divider aria-labelledby={headingId}>
      <Container>
        <SectionHeader
          id={headingId}
          eyebrow={flagship.eyebrow}
          eyebrowDetail={flagship.eyebrowDetail}
          title={flagship.heading}
          accent={flagship.accent}
          lede={flagship.lede}
          action={<TextLink href={flagship.allLink.href}>{flagship.allLink.label}</TextLink>}
        />
        {/* On a phone the tiles scroll sideways in a row, so the four take one tile's height. */}
        <Reveal as="ul" stagger={120} className={cx("grid gap-6 md:grid-cols-2", snapRowSm)}>
          {flagship.items.map((item, position) => {
            const index = cards.findIndex((card) => card.slug === item.slug);
            const card = cards[index];
            return (
              <Reveal as="li" key={item.slug} delay={(position % 2) * 80} className={cx("flex", snapCardSm)}>
                <FlagshipTile item={item} card={card} index={index + 1} preload={position < 2} />
              </Reveal>
            );
          })}
        </Reveal>
      </Container>
    </Section>
  );
}

type FlagshipTileProps = {
  item: FlagshipCase;
  card: WorkCard;
  index: number;
  preload: boolean;
};

function FlagshipTile({ item, card, index, preload }: FlagshipTileProps) {
  const selfReported = item.figures.some((figure) => figure.selfReported);
  return (
    <article
      data-thumb-host
      className={cx(
        "group/flag lift relative flex w-full flex-col rounded-panel bg-paper ring-1 ring-line",
        "has-[h3_a:focus-visible]:outline-2 has-[h3_a:focus-visible]:outline-offset-2 has-[h3_a:focus-visible]:outline-(--tone-focus)",
      )}
    >
      <CaseThumb
        slug={card.slug}
        image={card.image}
        name={card.name}
        sizes={thumbSizes}
        preload={preload}
        className="m-1.5 rounded-card"
      />
      <div className="flex flex-1 flex-col px-5 pt-5 pb-5 sm:px-8 sm:pt-7 sm:pb-7">
        <p className="flex items-start justify-between gap-4 font-mono text-eyebrow text-muted uppercase">
          <span className="flex items-center gap-2.5">
            <span aria-hidden="true" className="signal-dot flex-none" />
            {card.industry}
          </span>
          <span aria-hidden="true" className="tabular-nums">
            ({String(index).padStart(3, "0")})
          </span>
        </p>
        <h3 className="mt-4 font-display text-display leading-[1.05] text-balance sm:mt-5">
          <SmartLink
            href={card.href}
            className="after:absolute after:inset-0 after:z-1 after:rounded-panel focus-visible:outline-none"
          >
            {card.name}
          </SmartLink>
        </h3>
        <p className="mt-3 font-mono text-micro text-accent uppercase">{card.kind}</p>
        <p className="mt-3 max-w-[52ch] text-small text-pretty text-copy sm:mt-4 sm:text-body">{item.summary}</p>

        <dl
          className={cx(
            "mt-6 grid gap-x-6 gap-y-4 border-t border-line pt-5 sm:mt-8 sm:gap-y-5 sm:pt-6",
            // Three figures share a row only where the tile is wide enough for three values.
            item.figures.length === 3 ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-2 xl:grid-cols-3" : "grid-cols-2",
          )}
        >
          {item.figures.map((figure) => (
            // Reversed so the label stays first in the reading order; justify-end packs the
            // pair to the top, so values line up whatever their labels' length.
            <div key={figure.label} className="flex flex-col-reverse justify-end gap-1.5">
              <dt className="text-caption text-pretty text-muted">{figure.label}</dt>
              <dd className="font-display text-[1.75rem] leading-none tabular-nums sm:text-[clamp(2rem,1.6rem+1.2vw,2.75rem)]">
                <MetricValue value={figure.value} />
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-5 sm:pt-7">
          <StatusMark status={card.status} className="text-copy" />
          {card.chips.length ? (
            <>
              <span aria-hidden="true" className="h-3 w-px bg-line-strong" />
              <span className="font-mono text-micro text-muted uppercase">{card.chips.join(" · ")}</span>
            </>
          ) : null}
          {selfReported ? (
            <span className="inline-flex h-5 items-center rounded-pill border border-divider px-2 font-mono text-micro whitespace-nowrap text-muted uppercase">
              {casePage.labels.selfReported}
            </span>
          ) : null}
          <span
            aria-hidden="true"
            className="ms-auto inline-flex items-center gap-1.5 text-caption font-medium text-copy transition-colors duration-(--duration-base) group-hover/flag:text-accent"
          >
            {workPage.flagship.readLabel}
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              focusable="false"
              className="size-3.5 transition-[translate] duration-(--duration-base) ease-out group-hover/flag:translate-x-1 motion-reduce:transition-none"
            >
              <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
            </svg>
          </span>
        </div>
      </div>
    </article>
  );
}
