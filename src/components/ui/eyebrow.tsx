import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type EyebrowProps = {
  children: ReactNode;
  /** A second, quieter run after a dash, as in "PROOF — CASE STUDIES". */
  detail?: ReactNode;
  /** Leaves out the violet dot, for labels inside cards. */
  dot?: boolean;
  className?: string;
  as?: "p" | "span";
};

/** The small mono caps label above a heading, led by a violet signal dot. */
export function Eyebrow({ children, detail, dot = true, className, as: Tag = "p" }: EyebrowProps) {
  return (
    <Tag
      className={cx(
        "flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-eyebrow uppercase",
        className,
      )}
    >
      {dot ? <span aria-hidden="true" className="signal-dot" /> : null}
      <span>{children}</span>
      {detail ? (
        <>
          <span aria-hidden="true" className="h-px w-5 bg-current opacity-40" />
          <span className="text-muted">{detail}</span>
        </>
      ) : null}
    </Tag>
  );
}
