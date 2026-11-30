import { TextLink } from "@/components/ui/text-link";
import type { TitledItem } from "@/content/types";
import { cx } from "@/lib/cx";

type ChecklistProps = {
  /** Plain lines, or titled items with an optional body and link. */
  items: readonly (string | TitledItem)[];
  columns?: 1 | 2;
  className?: string;
};

/** A list of what is included, each line marked with a small square in the accent colour. */
export function Checklist({ items, columns = 1, className = "" }: ChecklistProps) {
  // When some items carry a body, every title takes the heavier weight so the list reads evenly.
  const titled = items.some((item) => typeof item !== "string" && item.body);
  return (
    <ul className={cx("grid gap-x-10 border-b border-divider", columns === 2 && "sm:grid-cols-2", className)}>
      {items.map((item) => {
        const entry = typeof item === "string" ? { title: item } : item;
        return (
          <li key={entry.title} className="flex gap-3.5 border-t border-divider py-3 text-[15.5px] sm:py-3.5 leading-[1.45]">
            <span aria-hidden="true" className="mt-[9px] size-1.5 flex-none rounded-[1.5px] bg-accent" />
            <span>
              <span className={titled ? "font-medium" : undefined}>{entry.title}</span>
              {entry.body ? <span className="mt-0.5 block text-muted">{entry.body}</span> : null}
              {entry.link ? (
                <TextLink href={entry.link.href} arrow className="text-[15px]">
                  {entry.link.label}
                </TextLink>
              ) : null}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
