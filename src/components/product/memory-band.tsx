import { LogoMark } from "@/components/brand/logo";
import { PlayGate } from "@/components/motion/play-gate";
import { Icon } from "@/components/ui/icon";
import type { ProductStory } from "@/content/types";
import { cx } from "@/lib/cx";
import styles from "./memory.module.css";

type MemoryBandProps = Pick<ProductStory["think"], "label" | "rows"> & { className?: string };

/**
 * Two rows of cards drifting past the mark in opposite directions: the
 * facts a product reads and keeps. Each row is drawn twice for a seamless
 * loop; the second copy is hidden from screen readers.
 */
export function MemoryBand({ label, rows, className }: MemoryBandProps) {
  return (
    <PlayGate as="figure" className={cx(styles.stage, className)}>
      <figcaption className="absolute inset-x-0 top-4 text-center font-mono text-[10.5px] tracking-[0.14em] text-muted uppercase">
        {label}
      </figcaption>
      {rows.map((row, rowIndex) => (
        <div key={row[0]?.label} className={cx(styles.row, rowIndex === 0 ? styles.top : styles.bottom)}>
          <ul className={styles.track}>
            {[...row, ...row].map((card, index) => (
              <li
                key={`${card.label}-${index}`}
                aria-hidden={index >= row.length ? true : undefined}
                className={cx(styles.card, card.lit && styles.lit)}
              >
                <span className={styles.icon}>
                  <Icon name={card.icon} className="size-4" />
                </span>
                <span>
                  <span className="block font-mono text-[10px] tracking-[0.1em] text-muted uppercase">
                    {card.label}
                  </span>
                  <span className="mt-0.5 block text-[13.5px] leading-snug font-medium">{card.value}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <span aria-hidden="true" className={styles.hub}>
        <LogoMark surface="dark" className="size-7 md:size-8" />
      </span>
    </PlayGate>
  );
}
