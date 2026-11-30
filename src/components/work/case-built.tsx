import { Reveal } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";
import { snapCardSm, snapRowSm } from "@/components/ui/snap-row";
import type { BuiltItem } from "@/content/work/case-page";
import { cx } from "@/lib/cx";

/**
 * Which cards run wide so the grid closes without a gap: three to a row from 1080px and
 * two from 760px. A wide card takes the corner wash, so the longest pieces lead.
 */
function spans(count: number, index: number) {
  const first = index === 0;
  const last = index === count - 1;
  const lg =
    count === 1 ||
    (count > 3 && count % 3 === 2 && first) ||
    (count > 3 && count % 3 === 1 && (first || last));
  const md = count === 1 || (count % 2 === 1 && first);
  return { lg, md };
}

/**
 * What we built, as a grid of icon cards: a short name for each piece, then what it does.
 * On phones the cards scroll sideways in one row, as they sit side by side on desktop.
 */
export function CaseBuilt({ items }: { items: readonly BuiltItem[] }) {
  const twoUp = items.length === 2 || items.length === 4;
  return (
    <Reveal
      as="ul"
      stagger={80}
      rail="sm"
      className={cx("grid gap-4 md:grid-cols-2 lg:gap-6", twoUp ? "lg:grid-cols-2" : "lg:grid-cols-3", snapRowSm)}
    >
      {items.map((item, index) => {
        const { lg, md } = twoUp ? { lg: false, md: false } : spans(items.length, index);
        const wide = lg || md;
        return (
          <li
            key={item.title}
            className={cx(
              "relative flex flex-col overflow-hidden rounded-card p-5 ring-1 ring-line sm:p-6 lg:p-7",
              snapCardSm,
              wide ? "wash-corner" : "bg-paper",
              md && "md:col-span-2",
              lg ? "lg:col-span-2" : md && "lg:col-span-1",
            )}
          >
            <div className="flex items-start justify-between gap-4">
              <span aria-hidden="true" className="grid size-11 place-items-center rounded-card bg-brand-soft text-brand ring-1 ring-brand/10">
                <Icon name={item.icon} className="size-5" />
              </span>
              <span aria-hidden="true" className="font-mono text-micro text-muted tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-4 text-title text-balance sm:mt-6">{item.title}</h3>
            <p className={cx("mt-2.5 text-small text-pretty text-copy", wide && "max-w-[60ch]")}>{item.body}</p>
          </li>
        );
      })}
    </Reveal>
  );
}
