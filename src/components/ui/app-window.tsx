import type { ReactNode } from "react";
import { labels } from "@/content/global";
import { cx } from "@/lib/cx";

type AppWindowProps = {
  /** The name in the title bar's tab. */
  title: string;
  children: ReactNode;
  className?: string;
  /** The line under the window; false leaves it out. */
  caption?: string | false;
};

/**
 * A desktop-app window for illustrative screens: three dots, a title tab and
 * a white body. The caption marks the data as an example.
 */
export function AppWindow({ title, children, className, caption }: AppWindowProps) {
  return (
    <figure className={cx("flex flex-col", className)}>
      <div className="overflow-hidden rounded-panel border border-line bg-paper text-ink shadow-card">
        <div className="relative flex h-9 items-center border-b border-line bg-panel px-3">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
          </span>
          <span className="absolute left-1/2 max-w-[calc(100%-7rem)] -translate-x-1/2 truncate rounded-sm border border-line bg-paper px-4 py-0.5 text-caption whitespace-nowrap text-slate">
            {title}
          </span>
        </div>
        <div className="relative">{children}</div>
      </div>
      {caption === false ? null : (
        <figcaption className="mt-3 font-mono text-micro text-muted uppercase">
          {caption ?? labels.illustrativeScreen}
        </figcaption>
      )}
    </figure>
  );
}
