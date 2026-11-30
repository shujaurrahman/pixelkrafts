import type { CSSProperties } from "react";
import { PlayGate } from "@/components/motion/play-gate";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { TextLink } from "@/components/ui/text-link";
import type { FileEntry, TitledItem, Week, WeekDay } from "@/content/types";
import { cx } from "@/lib/cx";
import { Checklist } from "./checklist";
import { HandoverTree } from "./handover-tree";
import styles from "./week-rail.module.css";

// Week content may set variant: "detailed"; anything else renders the compact rail.
type WeekRailProps = Omit<Week, "variant"> & {
  variant?: "compact" | "detailed";
  id?: string;
  tone?: "paper" | "tint";
  /** Titles the last day's handover tree, which is shown only with it. */
  hold?: { heading: string; lede?: string; list?: readonly TitledItem[] };
};

/**
 * The 7-day build as one panel of stops on a progress line that draws once.
 * "compact" (home) runs left to right from 1280px; "detailed" (/process) adds
 * what the client provides and always runs top to bottom.
 */
export function WeekRail({
  variant = "compact",
  id = "week",
  tone = "paper",
  heading,
  lede,
  labels,
  items,
  cta,
  hold,
}: WeekRailProps) {
  const detailed = variant === "detailed";
  const headingId = `${id}-heading`;
  const stops = timeline(items);
  const handover = items.find((item) => item.handoverTree?.length)?.handoverTree;

  return (
    <Section id={id} tone={tone} aria-labelledby={headingId}>
      <Container>
        <Reveal>
          <SectionHeader
            id={headingId}
            title={heading}
            lede={lede}
            action={
              cta ? (
                <TextLink href={cta.href} arrow>
                  {cta.label}
                </TextLink>
              ) : null
            }
          />
        </Reveal>
        <Reveal>
          <PlayGate className={cx(styles.rail, !detailed && styles.across)}>
            <ol
              aria-labelledby={headingId}
              className={cx(
                "divide-y divide-line overflow-hidden rounded-panel bg-paper shadow-[0_1px_2px_rgb(11_11_15/0.04)] ring-1 ring-line",
                !detailed && "xl:grid xl:grid-cols-(--cols) xl:divide-x xl:divide-y-0",
              )}
              style={
                detailed
                  ? undefined
                  : ({ "--cols": stops.map((stop) => `minmax(0,${stop.weight}fr)`).join(" ") } as CSSProperties)
              }
            >
              {stops.map((stop, index) => (
                <Stop
                  key={stop.item.day}
                  stop={stop}
                  labels={labels}
                  last={index === stops.length - 1}
                  detailed={detailed}
                />
              ))}
            </ol>
          </PlayGate>
        </Reveal>
        {handover && hold ? <Hold id={id} tree={handover} {...hold} /> : null}
      </Container>
    </Section>
  );
}

type StopProps = {
  stop: ReturnType<typeof timeline>[number];
  labels: Week["labels"];
  last: boolean;
  detailed: boolean;
};

// One stop: a row that, from 1080px, sets the day beside what happens. In the
// compact rail from 1280px it is one column of the panel, on six rows shared
// with the other columns (day, the three rows of the list, note, lock), so
// each line of the panel reads straight across. The last stop, the handover,
// is ink.
function Stop({ stop, labels, last, detailed }: StopProps) {
  const { item, from, span, ticks } = stop;
  const across = !detailed;
  // What the client provides and gets lead; what we and the agents do follows, quieter.
  const rows = [
    detailed && item.youProvide && labels.youProvide
      ? { label: labels.youProvide, value: item.youProvide, client: true }
      : null,
    { label: labels.youGet, value: item.youGet, client: true },
    { label: labels.weDo, value: item.weDo, client: false },
    { label: labels.agentsDo, value: item.agentsDo, client: false },
  ].filter((row) => row !== null);

  return (
    <li
      className={cx(
        "relative py-5 pr-5 pl-12 sm:py-6 sm:pr-7 sm:pl-14 lg:grid lg:gap-x-10 lg:py-7",
        detailed
          ? "lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]"
          : "lg:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] xl:row-span-6 xl:grid-cols-1 xl:grid-rows-subgrid xl:px-6 xl:pt-14 xl:pb-7",
        last && "tone-ink",
      )}
      style={{ "--from": from, "--span": span } as CSSProperties}
    >
      {/* The stop's dot and, but for the last stop, the line on to the next dot. Both
          sit level with the day label, so they move up with the phone's tighter padding. */}
      <span
        aria-hidden="true"
        className={cx(
          "absolute top-[1.4375rem] left-5 z-2 size-2.5 rounded-full bg-accent sm:top-[1.6875rem] sm:left-6 lg:top-[1.9375rem]",
          across && "xl:top-[1.6875rem]",
          last && "ring-4 ring-accent/25",
          styles.dot,
        )}
      />
      {across
        ? ticks.map((tick) => (
            <span
              key={tick.day}
              aria-hidden="true"
              className={cx(
                "absolute top-[1.8125rem] left-[calc(1.625rem_+_var(--x)_*_100%)] z-2 hidden size-1.5 rounded-full bg-accent xl:block",
                styles.dot,
              )}
              style={{ "--x": tick.x, "--at": tick.at } as CSSProperties}
            />
          ))
        : null}
      {last ? null : (
        <span
          aria-hidden="true"
          className={cx(
            "absolute top-7 left-6 z-1 h-full w-0.5 bg-divider sm:top-8 sm:left-7 lg:top-9",
            across && "xl:top-[1.9375rem] xl:left-[1.8125rem] xl:h-0.5 xl:w-full",
          )}
        >
          <span className={cx("absolute inset-0 bg-accent", styles.fill)} />
        </span>
      )}

      <div>
        <p className="font-mono text-micro leading-4 text-muted uppercase">{item.day}</p>
        <h3 className="mt-1.5 text-[1.125rem] leading-[1.3] font-semibold tracking-[-0.015em] text-balance">
          {item.title}
        </h3>
      </div>

      <div className={cx("mt-3 sm:mt-4 lg:mt-0", across && "xl:contents")}>
        <dl
          className={cx(
            "grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-2.5",
            detailed
              ? "md:grid-cols-2 md:gap-x-8 md:gap-y-5 lg:grid-cols-4 lg:gap-x-6"
              : "md:grid-cols-3 md:gap-x-8 xl:row-span-3 xl:mt-5 xl:grid-cols-1 xl:grid-rows-subgrid xl:gap-y-4",
          )}
        >
          {rows.map((row) => (
            <div
              key={row.label}
              className="col-span-2 grid grid-cols-subgrid items-baseline md:col-span-1 md:flex md:flex-col md:gap-1"
            >
              <dt className="font-mono text-micro leading-4 text-muted uppercase">{row.label}</dt>
              <dd className={cx("text-small text-pretty", row.client ? "font-medium" : "text-muted")}>{row.value}</dd>
            </div>
          ))}
        </dl>
        {item.subtitle ? <p className="mt-4 text-caption text-pretty text-muted">{item.subtitle}</p> : null}
        {item.locked ? (
          <p className={cx("mt-5 flex gap-2.5 border-t border-divider pt-4 text-caption", across && "xl:row-end-[-1]")}>
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
              className="mt-px size-3.5 flex-none text-muted"
            >
              <path d="M5.5 7V5.5a2.5 2.5 0 0 1 5 0V7M4.5 7h7a1 1 0 0 1 1 1v4.5a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z" />
            </svg>
            <span>
              <span className="mr-2 font-mono text-micro text-muted uppercase">{labels.locked}</span>
              {item.locked}
            </span>
          </p>
        ) : null}
      </div>
    </li>
  );
}

type HoldProps = NonNullable<WeekRailProps["hold"]> & { id: string; tree: readonly FileEntry[] };

// What the client owns on Day 7: the heading, lede and list beside the file tree.
function Hold({ id, heading, lede, list, tree }: HoldProps) {
  return (
    <Reveal className="mt-10 grid gap-6 sm:mt-14 sm:gap-8 lg:mt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-16">
      <div>
        <h3 className="text-heading text-balance">{heading}</h3>
        {lede ? <p className="mt-3 max-w-[34em] text-lede text-pretty text-muted">{lede}</p> : null}
        {list?.length ? <Checklist items={list} className="mt-5 sm:mt-7" /> : null}
      </div>
      <HandoverTree tree={tree} id={`${id}-tree`} />
    </Reveal>
  );
}

/**
 * When the line reaches each stop, as shares of the draw. A stop is one
 * column wide, or one and a half for a range of days, which also gets a
 * tick for each day after its first. The line ends at the last dot.
 */
function timeline(items: readonly WeekDay[]) {
  const weights = items.map((item) => (dayNumbers(item.day).length > 1 ? 1.5 : 1));
  const length = weights.slice(0, -1).reduce((sum, weight) => sum + weight, 0);
  let start = 0;
  return items.map((item, index) => {
    const weight = weights[index];
    const from = start / length;
    const span = index < items.length - 1 ? weight / length : 0;
    start += weight;
    const days = dayNumbers(item.day);
    const ticks = days.slice(1).map((day, position) => {
      const x = (position + 1) / days.length;
      return { day, x, at: from + span * x };
    });
    return { item, weight, from, span, ticks };
  });
}

/** "Day 0" gives [0]; "Days 2–5" gives [2, 3, 4, 5]. */
function dayNumbers(day: string) {
  const [from, to = from] = (day.match(/\d+/g) ?? []).map(Number);
  if (from === undefined) return [];
  return Array.from({ length: to - from + 1 }, (_, step) => from + step);
}
