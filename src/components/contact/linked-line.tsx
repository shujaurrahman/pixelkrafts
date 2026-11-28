import { InlineLink } from "@/components/ui/inline-link";
import type { LinkedLine as LinkedLineContent } from "@/content/contact";
import { cx } from "@/lib/cx";

type LinkedLineProps = LinkedLineContent & { className?: string };

/** A sentence that ends in a link, such as "Prefer email? Write to …", with a full-height tap area on the link. */
export function LinkedLine({ text, label, href, after, className }: LinkedLineProps) {
  return (
    <p className={cx("flex flex-wrap items-center gap-x-1.5", className)}>
      <span>{text}</span>
      {/* The link and the words after it wrap as one, so "instead." never sits alone on a line. */}
      <span className="inline-flex flex-wrap items-center gap-x-1.5">
        {/* Ink, so the link stands out from the muted sentence around it. */}
        <InlineLink href={href} className="text-ink">
          {label}
        </InlineLink>
        {after ? <span>{after}</span> : null}
      </span>
    </p>
  );
}
