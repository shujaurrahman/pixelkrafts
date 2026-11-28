import type { ReactNode } from "react";
import type { Href } from "@/content/types";
import { cx } from "@/lib/cx";
import { isWebLink, SmartLink } from "./smart-link";

const variants = {
  // The surface's own fill (--tone-fill), set by its tone: violet on light and ink, white on violet.
  primary: "bg-(--tone-fill) text-(--tone-on-fill) hover:bg-(--tone-hover) hover:text-paper",
  // Solid ink, the second button beside a violet one.
  dark: "bg-ink text-paper ring-1 ring-ink hover:bg-black",
  // An outline in the surface's text colour, so it works on any tone.
  secondary: "ring-1 ring-current/30 ring-inset hover:bg-wash hover:ring-current/60",
} as const;

type ButtonLinkProps = {
  href: Href;
  children: ReactNode;
  variant?: keyof typeof variants;
  /** Adds an arrow: across for pages, diagonal for other sites. */
  arrow?: boolean;
  fullWidth?: boolean;
  size?: "default" | "small";
  className?: string;
};

/** A link styled as a square-cornered button. Pick the variant by the surface it sits on. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = true,
  fullWidth = false,
  size = "default",
  className,
}: ButtonLinkProps) {
  return (
    <SmartLink
      href={href}
      className={cx(
        "group/button inline-flex items-center justify-center gap-2 rounded-sm text-center leading-5 font-medium tracking-[-0.005em] whitespace-nowrap",
        size === "small" ? "min-h-10 px-4 text-small" : "min-h-12 px-5 text-base",
        "transition-[background-color,color,box-shadow,scale] duration-(--duration-base) ease-out active:scale-[0.98] motion-reduce:active:scale-100",
        variants[variant],
        fullWidth && "w-full",
        className,
      )}
    >
      {children}
      {arrow ? <ArrowSwap external={isWebLink(href)} group="button" /> : null}
    </SmartLink>
  );
}

/**
 * The arrow on a button or link. On hover or keyboard focus it slides out
 * along its direction while a twin slides in behind it; reduced motion keeps
 * one still arrow.
 */
export function ArrowSwap({ external, group }: { external: boolean; group: "button" | "link" }) {
  const glyph = external ? "↗" : "→";
  const out = {
    button: external
      ? "group-hover/button:translate-x-[0.9em] group-hover/button:-translate-y-[0.9em] group-focus-visible/button:translate-x-[0.9em] group-focus-visible/button:-translate-y-[0.9em]"
      : "group-hover/button:translate-x-[1.1em] group-focus-visible/button:translate-x-[1.1em]",
    link: external
      ? "group-hover/link:translate-x-[0.9em] group-hover/link:-translate-y-[0.9em] group-focus-visible/link:translate-x-[0.9em] group-focus-visible/link:-translate-y-[0.9em]"
      : "group-hover/link:translate-x-[1.1em] group-focus-visible/link:translate-x-[1.1em]",
  }[group];
  const into = {
    button: "group-hover/button:translate-0 group-focus-visible/button:translate-0",
    link: "group-hover/link:translate-0 group-focus-visible/link:translate-0",
  }[group];
  const motion = "transition-transform duration-(--duration-slow) ease-out motion-reduce:transition-none";
  return (
    <span aria-hidden="true" className="relative inline-grid overflow-hidden leading-none">
      <span className={cx("[grid-area:1/1]", motion, out, "motion-reduce:translate-0")}>{glyph}</span>
      <span
        className={cx(
          "[grid-area:1/1] motion-reduce:hidden",
          motion,
          external ? "-translate-x-[0.9em] translate-y-[0.9em]" : "-translate-x-[1.1em]",
          into,
        )}
      >
        {glyph}
      </span>
    </span>
  );
}
