"use client";

import { useCallback, useState, type ReactNode } from "react";
import { cx } from "@/lib/cx";

type RailProps = {
  /** Names the row for screen readers once it scrolls, as in "Building blocks". */
  label: string;
  className?: string;
  children: ReactNode;
};

/**
 * A row of cards that scrolls sideways on a phone, after the card rails on
 * Antino's and Cintra's pages, so a stack of five or six cards takes the
 * height of one. Cards snap into place and the scrollbar stays hidden.
 * From sm up it is a plain wrapper and the list inside keeps its grid.
 *
 * Only while it actually scrolls does it become a named region in the tab
 * order, so keyboard users can reach it and move along it with the arrow
 * keys; on wider screens it adds no stop and no landmark.
 */
export function Rail({ label, className, children }: RailProps) {
  const [scrolls, setScrolls] = useState(false);

  const watch = useCallback((node: HTMLDivElement | null) => {
    if (!node) return;
    const check = () => setScrolls(node.scrollWidth > node.clientWidth + 1);
    const observer = new ResizeObserver(check);
    observer.observe(node);
    // The list grows when fonts and pictures settle, without the rail changing size.
    if (node.firstElementChild) observer.observe(node.firstElementChild);
    check();
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={watch}
      role={scrolls ? "region" : undefined}
      aria-label={scrolls ? label : undefined}
      tabIndex={scrolls ? 0 : undefined}
      className={cx(
        // Bleeds to the screen edges; the list inside puts the gutter back.
        // Overflow on one axis clips the other, so a little padding keeps card
        // shadows and the reveal's rise from being cut off. Relative, so text
        // kept for screen readers only stays inside the row instead of
        // widening the page.
        "max-sm:relative max-sm:-mx-gutter max-sm:-my-2 max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-px-gutter max-sm:overflow-x-auto max-sm:overflow-y-hidden max-sm:py-2",
        "max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden",
        // The ring sits inside, as the rail runs to the screen edges.
        "max-sm:focus-visible:outline-offset-[-2px]",
        className,
      )}
    >
      {children}
    </div>
  );
}
