import type { ReactNode } from "react";
import type { Href } from "@/content/types";
import { cx } from "@/lib/cx";
import { SmartLink } from "./smart-link";

type InlineLinkProps = {
  href: Href;
  children: ReactNode;
  /** Placement, such as margins or tabular figures, or a resting colour such as text-ink; without one the link takes the colour of the sentence around it. */
  className?: string;
};

/**
 * An underlined link that sits in a line of text, such as an email address or a
 * live site, with a 44px hit area. It turns the accent colour on hover.
 */
export function InlineLink({ href, children, className }: InlineLinkProps) {
  return (
    <SmartLink
      href={href}
      className={cx(
        "inline-flex min-h-hit items-center font-medium underline decoration-line-strong underline-offset-4",
        "transition-colors duration-(--duration-fast) ease-out hover:text-accent hover:decoration-current",
        className,
      )}
    >
      {children}
    </SmartLink>
  );
}
