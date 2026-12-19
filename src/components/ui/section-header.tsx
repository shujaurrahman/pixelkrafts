import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { cx } from "@/lib/cx";

type SectionHeaderProps = {
  /** Goes on the heading, so the Section can point aria-labelledby at it. */
  id: string;
  title: string;
  lede?: string;
  /** A link set on the heading's last line, such as "See all work". */
  action?: ReactNode;
  className?: string;
};

/** The heading at the top of a section, with the gap to its content. */
export function SectionHeader({ id, title, lede, action, className }: SectionHeaderProps) {
  return (
    <div className={cx("mb-head flex flex-wrap items-baseline-last justify-between gap-x-8 gap-y-3", className)}>
      {/* The heading and the lede rise in turn as the section scrolls in. */}
      <Reveal stagger={90} className="max-w-[52rem]">
        <h2 id={id} className="text-display text-balance">
          {title}
        </h2>
        {lede ? <p className="mt-3 max-w-[38em] text-lede text-pretty text-copy sm:mt-5">{lede}</p> : null}
      </Reveal>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
