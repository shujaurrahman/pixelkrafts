import type { ReactNode } from "react";
import type { Href } from "@/content/types";
import { cx } from "@/lib/cx";
import { isWebLink, SmartLink } from "./smart-link";

type TextLinkProps = {
  href: Href;
  children: ReactNode;
  /** Adds an arrow that nudges on hover: across for pages, diagonal for other sites. */
  arrow?: boolean;
  className?: string;
};

/** A medium-weight link with a 44px hit area. It turns the accent colour on hover. */
export function TextLink({ href, children, arrow = true, className }: TextLinkProps) {
  return (
    <SmartLink
      href={href}
      className={cx(
        "group/link inline-flex min-h-hit items-center gap-1.5 font-medium",
        "transition-[color] duration-(--duration-fast) ease-out hover:text-accent",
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
              ? "group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              : "group-hover/link:translate-x-1",
          )}
        >
          {isWebLink(href) ? "↗" : "→"}
        </span>
      ) : null}
    </SmartLink>
  );
}
