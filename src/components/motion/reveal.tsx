"use client";

import { useCallback, useState, type CSSProperties, type ReactNode } from "react";
import { useMediaQuery } from "./use-media-query";

type RevealTag = "div" | "section" | "li" | "article" | "ul" | "ol" | "dl" | "figure" | "header" | "aside";

type RevealProps = {
  as?: RevealTag;
  /** Milliseconds before it (or, with stagger, its first child) rises. */
  delay?: number;
  /**
   * Its children rise in turn instead of the element as a whole, as a grid of
   * cards does. A number sets the step between children in milliseconds (70 by default).
   */
  stagger?: boolean | number;
  /**
   * The element is a row that scrolls sideways below this breakpoint (see
   * ui/snap-row.ts). While it does, it is a tab stop, so a keyboard can scroll
   * cards that hold no link; on wider screens it is a plain grid and is skipped.
   */
  rail?: "sm" | "md";
  className?: string;
  id?: string;
  role?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  children: ReactNode;
};

// The breakpoints a rail scrolls below: sm and md in globals.css.
const railQueries = { sm: "(width < 37.5rem)", md: "(width < 47.5rem)" } as const;

// One observer for every Reveal on the page, rather than one each.
const callbacks = new WeakMap<Element, () => void>();
let shared: IntersectionObserver | null = null;

function watch(element: Element, onShow: () => void) {
  shared ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        callbacks.get(entry.target)?.();
        callbacks.delete(entry.target);
        shared?.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  callbacks.set(element, onShow);
  shared.observe(element);
  return () => {
    callbacks.delete(element);
    shared?.unobserve(element);
  };
}

/**
 * Fades its content up once it scrolls into view, or with stagger, each child
 * in turn. The motion runs on opacity and transform only, once, and readers
 * who prefer reduced motion (or have no script) see everything in place.
 */
export function Reveal({ as: Tag = "div", delay, stagger, rail, className, children, ...rest }: RevealProps) {
  const [shown, setShown] = useState(false);
  // "not all" never matches, so a Reveal that is no rail never becomes a tab stop.
  const scrolls = useMediaQuery(rail ? railQueries[rail] : "not all");

  const observe = useCallback((element: HTMLElement | null) => {
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    return watch(element, () => setShown(true));
  }, []);

  const style: Record<string, string> = {};
  if (delay) style["--reveal-delay"] = `${delay}ms`;
  if (typeof stagger === "number") style["--stagger-step"] = `${stagger}ms`;

  return (
    <Tag
      ref={shown ? undefined : observe}
      data-reveal={shown ? "shown" : "hidden"}
      data-stagger={stagger ? "" : undefined}
      className={className}
      tabIndex={scrolls ? 0 : undefined}
      style={Object.keys(style).length ? (style as CSSProperties) : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}
