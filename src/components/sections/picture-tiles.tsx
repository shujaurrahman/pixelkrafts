import { PlayGate } from "@/components/motion/play-gate";
import { Reveal } from "@/components/motion/reveal";
import { BlockArt } from "@/components/offering/block-art";
import { snapCardSm, snapRowSm } from "@/components/ui/snap-row";
import type { PictureItem } from "@/content/types";
import { cx } from "@/lib/cx";

type PictureTilesProps = {
  items: readonly PictureItem[];
  /** Tiles in a row on wide screens. */
  columns?: 3 | 4;
  /** Steps are read in order, so they are an ordered list. */
  ordered?: boolean;
};

/**
 * Ideas shown rather than explained: a small moving picture each, with a name and one
 * line under it. On phones they scroll sideways in one row.
 */
export function PictureTiles({ items, columns = 3, ordered = false }: PictureTilesProps) {
  return (
    <PlayGate threshold={0.15}>
      <Reveal
        as={ordered ? "ol" : "ul"}
        rail
        stagger={70}
        className={cx(
          "grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:gap-y-14",
          columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3 lg:gap-x-8",
          snapRowSm,
        )}
      >
        {items.map((item) => (
          <li key={item.title} className={snapCardSm}>
            <BlockArt visual={item.visual} />
            {item.label ? <p className="mt-4 text-small font-medium text-accent sm:mt-5">{item.label}</p> : null}
            <h3 className={cx("text-title", item.label ? "mt-1" : "mt-4 sm:mt-5")}>{item.title}</h3>
            <p className="mt-1 text-pretty text-copy">{item.body}</p>
          </li>
        ))}
      </Reveal>
    </PlayGate>
  );
}
