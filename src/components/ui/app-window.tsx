import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type AppWindowProps = {
  /** The name in the title bar's tab. */
  title: string;
  children: ReactNode;
  className?: string;
};

/**
 * A desktop-app window for drawn screens: three dots, a title tab and a white
 * body. Whatever it stands on carries the Illustrative tag.
 */
export function AppWindow({ title, children, className }: AppWindowProps) {
  return (
    <div className={cx("overflow-hidden rounded-panel border border-line bg-paper text-ink shadow-card", className)}>
      <div className="relative flex h-9 items-center border-b border-line bg-panel px-3">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
        </span>
        <span className="absolute left-1/2 max-w-[calc(100%-9rem)] -translate-x-1/2 truncate rounded-sm border border-line bg-paper px-4 py-0.5 text-caption whitespace-nowrap text-slate">
          {title}
        </span>
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
