"use client";

import type { ReactNode } from "react";
import { useMediaQuery } from "@/components/motion/use-media-query";

// The breakpoints a rail scrolls below: sm and md in globals.css.
const queries = { sm: "(width < 37.5rem)", md: "(width < 47.5rem)" } as const;

type ScrollRailProps = {
  /** The breakpoint below which the row scrolls sideways (see snap-row.ts). */
  below: "sm" | "md";
  className?: string;
  children: ReactNode;
};

/**
 * A plain block that is a tab stop only while it scrolls sideways, so a keyboard
 * can scroll a row of cards that hold no link. For rows that do not rise into
 * view; a Reveal takes rail="sm" or rail="md" for the same thing.
 */
export function ScrollRail({ below, className, children }: ScrollRailProps) {
  const scrolls = useMediaQuery(queries[below]);
  return (
    <div className={className} tabIndex={scrolls ? 0 : undefined}>
      {children}
    </div>
  );
}
