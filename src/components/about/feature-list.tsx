import { Reveal } from "@/components/motion/reveal";
import { TextLink } from "@/components/ui/text-link";
import type { TitledItem } from "@/content/types";
import { cx } from "@/lib/cx";

type FeatureListProps = {
  items: readonly TitledItem[];
  /** Numbers the items 01, 02 and on, as an ordered list. */
  numbered?: boolean;
  /** One keeps a single column at every width, for a list set beside its heading. */
  columns?: 1 | 2;
  className?: string;
};

/** Titled points, each under a hairline: one column on phones, and two from 760px unless `columns` is 1. */
export function FeatureList({ items, numbered = false, columns = 2, className }: FeatureListProps) {
  const List = numbered ? "ol" : "ul";

  return (
    <List className={cx("grid", columns === 2 && "gap-x-12 md:grid-cols-2 lg:gap-x-20", className)}>
      {items.map((item, index) => (
        <Reveal
          as="li"
          key={item.title}
          delay={index * 70}
          className={cx(
            "relative border-t border-divider pt-5 pb-6 sm:pt-6 sm:pb-9 md:pb-10",
            numbered && "grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3 sm:grid-cols-[3.5rem_minmax(0,1fr)]",
          )}
        >
          <span aria-hidden="true" className="draw-x absolute -top-px left-0 h-px w-16 bg-brand" />
          {numbered ? (
            <span aria-hidden="true" className="pt-2 font-mono text-micro text-accent tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>
          ) : null}
          <div>
            <h3 className="text-title text-balance">{item.title}</h3>
            {item.body ? (
              <p className="mt-2 max-w-[34em] text-body text-pretty text-copy sm:mt-3">{item.body}</p>
            ) : null}
            {item.link ? (
              <TextLink href={item.link.href} arrow className="mt-2">
                {item.link.label}
              </TextLink>
            ) : null}
          </div>
        </Reveal>
      ))}
    </List>
  );
}
