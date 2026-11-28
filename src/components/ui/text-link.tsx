import type { ReactNode } from "react";
import type { Href } from "@/content/types";
import { cx } from "@/lib/cx";
import { ArrowSwap } from "./button-link";
import { isWebLink, SmartLink } from "./smart-link";

type TextLinkProps = {
  href: Href;
  children: ReactNode;
  /** Adds an arrow that nudges on hover: across for pages, diagonal for other sites. */
  arrow?: boolean;
  className?: string;
};

/** A medium-weight link with a 44px hit area. On hover or focus it turns the accent colour, an underline draws in and the arrow slides through. */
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
      <span className="sweep">{children}</span>
      {arrow ? <ArrowSwap external={isWebLink(href)} group="link" /> : null}
    </SmartLink>
  );
}
