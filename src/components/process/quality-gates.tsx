import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import type { ProcessPage } from "@/content/process";
import { cx } from "@/lib/cx";

type GateListProps = Pick<ProcessPage["gates"], "labels" | "items" | "footnote">;

// Once the list is wide enough, the label row and every gate share one column
// template, so the columns line up as a table.
const columns =
  "@2xl:grid-cols-[1.25rem_minmax(8.5rem,11rem)_minmax(0,1fr)_minmax(9rem,10.5rem)] @2xl:items-center @2xl:gap-x-5";

/**
 * The checks every release passes on ink, each with the role that signs it
 * off, then the rule for what always needs a person. On a phone the owner
 * sits under the check; from 320px the owner moves up beside the gate's name,
 * with the check below both; wide, they read as a table.
 */
export function GateList({ labels, items, footnote }: GateListProps) {
  return (
    <div className="@container">
      <div aria-hidden="true" className={cx("hidden pb-3 font-mono text-micro text-muted uppercase @2xl:grid", columns)}>
        <span className="col-start-3">{labels.check}</span>
        <span>{labels.owner}</span>
      </div>
      <ol className="@2xl:border-t @2xl:border-on-ink-line">
        {items.map((gate) => (
          <li
            key={gate.title}
            className={cx(
              "grid grid-cols-[1.25rem_minmax(0,1fr)] items-start gap-x-3.5 gap-y-1 border-b border-on-ink-line-soft py-3.5 first:pt-0 @2xl:py-4 @2xl:first:pt-4",
              "@xs:grid-cols-[1.25rem_minmax(0,1fr)_auto]",
              columns,
            )}
          >
            <span
              aria-hidden="true"
              className="mt-0.5 grid size-5 place-items-center rounded-full text-brand-bright ring-1 ring-on-ink-line @2xl:mt-0"
            >
              <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-3">
                <path d="m2.6 6.2 2.2 2.2 4.6-4.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <p className="font-medium">{gate.title}</p>
            <p className="col-start-2 text-small text-pretty text-copy @xs:col-end-4 @2xl:col-start-3 @2xl:col-end-auto @2xl:row-start-1">
              <span className="sr-only">{labels.check}: </span>
              {gate.check}
            </p>
            <p className="col-start-2 mt-1.5 @xs:col-start-3 @xs:row-start-1 @xs:mt-0 @2xl:col-start-4">
              <span className="sr-only">{labels.owner}: </span>
              <PersonTag>{gate.owner}</PersonTag>
            </p>
          </li>
        ))}
      </ol>
      {footnote ? (
        <p className="mt-5 flex items-start gap-3 font-medium text-pretty">
          <PersonIcon className="mt-0.5 size-5 flex-none text-brand-bright" />
          {footnote}
        </p>
      ) : null}
    </div>
  );
}

/** A role that signs work off, set apart from the agents on ink: paper text, a ring and a person glyph. */
export function PersonTag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-6 items-center gap-1.5 rounded-pill bg-paper/8 pr-2.5 pl-2 font-mono text-micro whitespace-nowrap text-paper uppercase ring-1 ring-paper/20 ring-inset">
      <PersonIcon className="size-3.5 flex-none" />
      {children}
    </span>
  );
}

function PersonIcon({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c1.2-3.6 3.8-5.5 7-5.5s5.8 1.9 7 5.5" strokeLinecap="round" />
    </svg>
  );
}

type QualityGatesProps = ProcessPage["gates"] & { id?: string };

/** The /process band of release checks: the gate list on a raised ink panel. */
export function QualityGates({ id = "gates", heading, lede, labels, items, footnote }: QualityGatesProps) {
  const headingId = `${id}-heading`;
  return (
    <Section id={id} tone="ink" aria-labelledby={headingId}>
      <Container>
        <SectionHeader id={headingId} title={heading} lede={lede} />
        <div className="ink-raised px-5 pt-5 pb-6 sm:px-8 sm:pt-7 sm:pb-8">
          <GateList labels={labels} items={items} footnote={footnote} />
        </div>
      </Container>
    </Section>
  );
}
