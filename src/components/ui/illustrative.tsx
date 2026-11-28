import { labels } from "@/content/global";
import { cx } from "@/lib/cx";

/** Marks a mock-up or demo that shows invented data. Its colours follow the surface. */
export function Illustrative({ className }: { className?: string }) {
  return (
    <span className={cx("font-mono text-micro whitespace-nowrap text-muted uppercase", className)}>
      {labels.illustrative}
    </span>
  );
}
