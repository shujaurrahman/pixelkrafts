"use client";

import { useRef, type ReactNode } from "react";
import { Icon } from "./icon";

type RailProps = {
  /** The section's heading, set beside the buttons. */
  header: ReactNode;
  labels: { previous: string; next: string };
  /** List items. Each is as wide as its own content asks, and snaps to the left edge of the page column. */
  children: ReactNode;
};

/**
 * A row of tiles that scrolls sideways at every width and runs off both edges of the
 * screen. Two buttons move it a tile at a time; touch and trackpads scroll it directly.
 */
export function Rail({ header, labels, children }: RailProps) {
  const list = useRef<HTMLUListElement>(null);

  function move(direction: 1 | -1) {
    const row = list.current;
    const tile = row?.firstElementChild;
    if (!row || !tile) return;
    row.scrollBy({ left: direction * (tile.clientWidth + Number.parseFloat(getComputedStyle(row).columnGap)), behavior: "smooth" });
  }

  return (
    <>
      <div className="mb-head flex items-end justify-between gap-8">
        {header}
        <div className="flex flex-none gap-2 max-sm:hidden">
          {([-1, 1] as const).map((direction) => (
            <button
              key={direction}
              type="button"
              aria-label={direction === 1 ? labels.next : labels.previous}
              onClick={() => move(direction)}
              className="grid size-12 cursor-pointer place-items-center rounded-full ring-1 ring-divider transition-colors duration-(--duration-fast) ring-inset hover:bg-ink hover:text-paper"
            >
              <Icon name="arrow" className={direction === 1 ? "size-5" : "size-5 rotate-180"} />
            </button>
          ))}
        </div>
      </div>
      {/* --edge is the space beside the page column. The margins carry the row across it to the
          screen's edges; the same padding lines its first tile up with the page. */}
      <ul
        ref={list}
        className="[--edge:max(var(--spacing-gutter),(100vw-var(--container-site))/2)] -mx-(--edge) flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-smooth px-(--edge) scroll-px-(--edge) py-1 [scrollbar-width:none] sm:gap-6 [&::-webkit-scrollbar]:hidden [&>li]:flex-none [&>li]:snap-start"
      >
        {children}
      </ul>
    </>
  );
}
