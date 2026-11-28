import type { ToneRun } from "@/content/types";
import { cx } from "@/lib/cx";

type ToneTextProps = { runs: readonly ToneRun[]; stacked?: boolean };

/**
 * A line in the voices of Antino's pages: quiet words, ink words and accent
 * words. The accent follows the surface, so it stays readable on ink too.
 */
export function ToneText({ runs, stacked = false }: ToneTextProps) {
  return runs.map((run, index) => (
    <span
      key={run.text}
      className={cx(run.tone === "muted" && "text-muted", run.tone === "accent" && "text-accent", stacked && "block")}
    >
      {index > 0 && !stacked ? " " : null}
      {run.text}
    </span>
  ));
}

type ToneHeadingProps = ToneTextProps & {
  as?: "h1" | "h2" | "h3" | "p";
  id?: string;
  className?: string;
};

/** ToneText as its own heading or line, for where no SectionHeader fits. */
export function ToneHeading({ runs, as: Tag = "h2", id, stacked, className }: ToneHeadingProps) {
  return (
    <Tag id={id} className={cx("text-balance", className)}>
      <ToneText runs={runs} stacked={stacked} />
    </Tag>
  );
}
