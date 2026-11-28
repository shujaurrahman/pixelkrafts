import { caseStatusLabels, type CaseState } from "@/content/work/case-page";
import { cx } from "@/lib/cx";

// The word carries the status; the dot only echoes it: filled once live, a ring while
// in private production, a muted ring before launch, muted and filled once retired, and a
// dashed ring for a prototype. All follow the surface's tone.
const dots: Record<CaseState, string> = {
  live: "bg-accent",
  "in-production": "border-2 border-accent",
  "pre-launch": "border-[1.5px] border-muted",
  offline: "bg-muted/60",
  prototype: "border-[1.5px] border-dashed border-muted",
};

/** A case's status as a pill: Live, In production, Pre-launch, Offline or Prototype. */
export function StatusChip({ status }: { status: CaseState }) {
  return (
    <span className="inline-flex h-7 items-center gap-2 rounded-pill border border-divider bg-wash px-3 font-mono text-micro whitespace-nowrap uppercase">
      <span aria-hidden="true" className={cx("size-2 flex-none rounded-full", dots[status])} />
      {caseStatusLabels[status]}
    </span>
  );
}

/** The same status as a quiet mono label with its dot, for the foot of a card. */
export function StatusMark({ status, className }: { status: CaseState; className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-2 font-mono text-micro whitespace-nowrap uppercase", className)}>
      <span aria-hidden="true" className={cx("size-2 flex-none rounded-full", dots[status])} />
      {caseStatusLabels[status]}
    </span>
  );
}

/** An arrow pointing out of the page, for links that open another site. Size it with a class. */
export function ExternalArrow({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cx("flex-none", className)}
    >
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  );
}
