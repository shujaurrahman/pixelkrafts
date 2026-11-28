import Link from "next/link";
import type { ReactNode } from "react";
import { labels } from "@/content/global";
import type { Href } from "@/content/types";

/** True for links that leave the site and open in a new tab. */
export function isWebLink(href: Href): href is Extract<Href, `https://${string}`> {
  return href.startsWith("https://");
}

function isAppLink(href: Href): href is Extract<Href, `mailto:${string}` | `tel:${string}`> {
  return href.startsWith("mailto:") || href.startsWith("tel:");
}

type SmartLinkProps = {
  href: Href;
  className?: string;
  /** Marks the link to the page being viewed, as in a breadcrumb. */
  current?: boolean;
  children: ReactNode;
};

/**
 * One link for every kind of href: next/link for pages on the site, a new tab
 * (announced to screen readers) for other sites, and a plain link for email
 * and phone.
 */
export function SmartLink({ href, className, current = false, children }: SmartLinkProps) {
  const ariaCurrent = current ? "page" : undefined;

  if (isWebLink(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" aria-current={ariaCurrent} className={className}>
        {children}
        <span className="sr-only"> {labels.opensInNewTab}</span>
      </a>
    );
  }

  if (isAppLink(href)) {
    return (
      <a href={href} aria-current={ariaCurrent} className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} aria-current={ariaCurrent} className={className}>
      {children}
    </Link>
  );
}
