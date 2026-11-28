import { Icon } from "@/components/ui/icon";
import { MetricValue } from "@/components/ui/metric-value";
import type { Outcome } from "@/content/types";
import { casePage } from "@/content/work/case-page";
import { cx } from "@/lib/cx";

// An outcome that opens with a figure ("1,043 automated tests…", "95% accuracy…") shows the
// figure large and the rest of the sentence as its key. The words never change.
const LEADING_FIGURE = /^(\d(?:[\d,.]*\d)?[KM]?\+?%?)\s+(.+)$/;

type FigureOutcome = Outcome & { figure: string; key: string };

/** A case's outcomes in content order: those that open with a figure, and plain statements. */
export function splitOutcomes(outcomes: readonly Outcome[]) {
  const figures: FigureOutcome[] = [];
  const statements: Outcome[] = [];
  for (const outcome of outcomes) {
    const match = LEADING_FIGURE.exec(outcome.text);
    if (match) figures.push({ ...outcome, figure: match[1], key: match[2] });
    else statements.push(outcome);
  }
  return { figures, statements };
}

function SelfReported() {
  return (
    <span
      title={casePage.labels.selfReportedHint}
      className="inline-flex h-5.5 items-center rounded-pill border border-divider px-2 align-[2px] font-mono text-micro whitespace-nowrap text-muted uppercase"
    >
      {casePage.labels.selfReported}
    </span>
  );
}

function Statement({ text, selfReported }: { text: string; selfReported?: boolean }) {
  return (
    <li className="flex gap-3.5 border-t border-divider py-4">
      <span aria-hidden="true" className="mt-0.5 grid size-6 flex-none place-items-center rounded-pill bg-brand text-paper">
        <Icon name="check" className="size-3.5" stroke={2.25} />
      </span>
      <p className="text-body font-medium text-pretty">
        {text}
        {selfReported ? (
          <>
            {" "}
            <SelfReported />
          </>
        ) : null}
      </p>
    </li>
  );
}

/**
 * Results, on ink: the outcomes that open with a figure as large tiles, the rest as checked
 * statements, and what changed for the client in plain words where the case has few figures.
 */
export function CaseResults({ outcomes, changes = [] }: { outcomes: readonly Outcome[]; changes?: readonly string[] }) {
  const { figures, statements } = splitOutcomes(outcomes);
  const { headings } = casePage.labels;
  return (
    <div className="grid gap-12">
      {figures.length ? (
        <ul className="grid gap-4 sm:grid-cols-[repeat(auto-fit,minmax(15rem,1fr))]">
          {figures.map((outcome) => (
            <li key={outcome.text} className="ink-raised relative overflow-hidden p-6 lg:p-7">
              <span aria-hidden="true" className="absolute top-0 left-6 h-0.5 w-10 bg-brand-bright lg:left-7" />
              <p>
                <span className="block font-display text-metric leading-none tabular-nums">
                  <MetricValue value={outcome.figure} count />
                </span>
                <span className="mt-4 block text-small text-pretty text-copy">
                  {outcome.key}
                  {outcome.selfReported ? (
                    <>
                      {" "}
                      <SelfReported />
                    </>
                  ) : null}
                </span>
              </p>
            </li>
          ))}
        </ul>
      ) : null}
      {statements.length || changes.length ? (
        <div className={cx("grid gap-10 lg:gap-12", statements.length > 0 && changes.length > 0 && "lg:grid-cols-2")}>
          {statements.length ? (
            <ul className="border-b border-divider">
              {statements.map((outcome) => (
                <Statement key={outcome.text} {...outcome} />
              ))}
            </ul>
          ) : null}
          {changes.length ? (
            <div>
              {/* Under figures or statements it needs its own heading; alone it is the section's. */}
              {outcomes.length ? <h3 className="mb-4 font-mono text-micro text-muted uppercase">{headings.changes}</h3> : null}
              <ul className="border-b border-divider">
                {changes.map((text) => (
                  <Statement key={text} text={text} />
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ) : null}
      {outcomes.some((outcome) => outcome.selfReported) ? (
        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-small text-muted">
          <SelfReported />
          {casePage.labels.selfReportedHint}
        </p>
      ) : null}
    </div>
  );
}
