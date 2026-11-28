"use client";

import { useState, type CSSProperties } from "react";
import { PlayGate } from "@/components/motion/play-gate";
import type { ProductStory } from "@/content/types";
import { cx } from "@/lib/cx";
import styles from "./parts.module.css";
import { PlateArt } from "./plate-art";

type PartsStackProps = { items: ProductStory["parts"]["items"] };

const number = (index: number) => String(index + 1).padStart(2, "0");

/**
 * The parts of a product as plates stacked one on another, beside the list
 * of them. While it plays, each part takes its turn: its plate lifts and
 * draws, and a bar under its name fills, then the next one comes up.
 * Choosing a part stops the turns and shows that one.
 */
export function PartsStack({ items }: PartsStackProps) {
  const [active, setActive] = useState(0);

  return (
    <PlayGate className={styles.card} threshold={0.3}>
      <div aria-hidden="true" className={styles.iso}>
        <div className={styles.stack}>
          {items.map((item, index) => (
            <div
              key={item.title}
              className={cx(
                styles.plate,
                index === active ? styles.on : index > active ? styles.above : styles.below,
              )}
              style={{ "--i": index } as CSSProperties}
            >
              <PlateArt art={item.art} />
              <span className={cx(styles.tag, "font-mono uppercase")}>
                {number(index)} · {item.title}
              </span>
            </div>
          ))}
        </div>
      </div>

      <ol className={styles.parts}>
        {items.map((item, index) => (
          <li key={item.title}>
            <button
              type="button"
              aria-pressed={index === active}
              onClick={() => setActive(index)}
              className={styles.part}
            >
              <span className={cx(styles.num, "pt-1 font-mono text-[13px] tabular-nums")}>{number(index)}</span>
              <span>
                <span className="block font-display text-[19px] leading-tight lg:text-[22px]">{item.title}</span>
                <span className="mt-1.5 block text-[15px] leading-normal text-pretty">{item.body}</span>
              </span>
              {index === active ? (
                <span
                  aria-hidden="true"
                  className={styles.bar}
                  onAnimationEnd={() => setActive((index + 1) % items.length)}
                />
              ) : null}
            </button>
          </li>
        ))}
      </ol>
    </PlayGate>
  );
}
