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
        "transition-[background-color,color,box-shadow] duration-(--duration-base) ease-out",
        variants[variant],
        fullWidth && "w-full",
        className,
      )}
    >
      {children}
      {arrow ? (
        <span
          aria-hidden="true"
          className={cx(
            "inline-block transition-transform duration-(--duration-base) ease-out motion-reduce:transition-none",
            isWebLink(href)
              ? "group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
              : "group-hover/button:translate-x-1",
          )}
        >
          {isWebLink(href) ? "↗" : "→"}
        </span>
      ) : null}
    </SmartLink>
  );
}
