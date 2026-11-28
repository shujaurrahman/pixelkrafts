import { MetricValue } from "@/components/ui/metric-value";
import type { Outcome } from "@/content/types";
import { casePage } from "@/content/work/case-page";

// An outcome that opens with a figure ("1,043 automated tests…", "95% accuracy…") is proof:
// the hero shows the figure large and the rest of the sentence as its key. The words never change.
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

/**
 * The figures in the case hero, over its overview: one row each on phones, side by side from
 * 600px, set like the hub's key facts. A short accent tick marks each figure's rule, like a
 * mark on a chart axis.
 */
export function CaseProof({ figures }: { figures: readonly FigureOutcome[] }) {
  return (
    <>
      <ul className="grid border-t border-divider sm:grid-cols-[repeat(auto-fit,minmax(13rem,1fr))] sm:gap-x-6">
        {figures.map((outcome) => (
          <li
            key={outcome.text}
            className="relative border-b border-divider py-3.5 before:absolute before:-top-px before:left-0 before:h-px before:w-10 before:bg-accent sm:border-b-0 sm:pt-5 sm:pb-0"
          >
            <p className="grid grid-cols-[6rem_minmax(0,1fr)] items-baseline gap-x-4 sm:block">
              <span className="font-display text-heading leading-none tabular-nums sm:block sm:text-display sm:leading-none">
                <MetricValue value={outcome.figure} />
              </span>{" "}
              <span className="text-small text-pretty text-copy sm:mt-3 sm:block">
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
      {figures.some((outcome) => outcome.selfReported) ? (
        <p className="mt-3 text-caption text-muted">{casePage.labels.selfReportedHint}</p>
      ) : null}
    </>
  );
}

/** Results so far: the outcomes that read as statements, the figures having led the hero. */
export function CaseOutcomes({ outcomes }: { outcomes: readonly Outcome[] }) {
  return (
    <div>
      <ul>
        {outcomes.map((outcome) => (
          <li key={outcome.text} className="flex gap-3.5 border-t border-divider py-4 last:border-b">
            <span aria-hidden="true" className="mt-[11px] size-1.5 flex-none rounded-[1.5px] bg-accent" />
            <p className="text-lede font-medium text-pretty">
              {outcome.text}
              {outcome.selfReported ? (
                <>
                  {" "}
                  <SelfReported />
                </>
              ) : null}
            </p>
          </li>
        ))}
      </ul>

      {outcomes.some((outcome) => outcome.selfReported) ? (
        <p className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-small text-muted">
          <SelfReported />
          {casePage.labels.selfReportedHint}
        </p>
      ) : null}
    </div>
  );
}
