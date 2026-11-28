import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type ChipProps = {
  children: ReactNode;
  /** "default" follows the surface's tone; "inverse" forces the on-ink colours. */
  tone?: "default" | "inverse";
  /** Mono for technical tags such as a stack; sans for plain labels. */
  mono?: boolean;
  className?: string;
};

/** A small outlined pill for tags such as a stack, a platform or a capability. */
export function Chip({ children, tone = "default", mono = false, className }: ChipProps) {
  return (
    <span
      className={cx(
        "inline-flex min-h-7.5 items-center gap-1.5 rounded-pill border px-3 leading-none whitespace-nowrap",
        mono ? "font-mono text-caption" : "text-[0.875rem]",
        tone === "inverse" ? "border-on-ink-line text-on-ink-muted" : "border-divider text-copy",
        className,
      )}
    >
      {children}
    </span>
  );
}
