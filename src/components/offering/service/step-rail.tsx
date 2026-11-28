"use client";

import type { CSSProperties } from "react";
import { PlayGate } from "@/components/motion/play-gate";
import { useSteps } from "@/components/offering/screens/kit";
import type { Service } from "@/content/services";
import { cx } from "@/lib/cx";
import styles from "./service.module.css";

type Steps = Service["steps"]["items"];

/**
 * How we work as a rail of numbered steps that light in turn while on screen:
 * across from 1024px, down below. Before it plays, without script and with
 * reduced motion, every step is lit.
 */
export function StepRail({ items }: { items: Steps }) {
  return (
    <PlayGate>
      <Rail items={items} />
    </PlayGate>
  );
}

function Rail({ items }: { items: Steps }) {
  const step = useSteps(items.length, { interval: 1700, hold: 4200 });
  return (
    <ol className="grid gap-8 lg:grid-cols-4 lg:gap-6">
      {items.map((item, index) => {
        const lit = index <= step;
        return (
          <li key={item.title} className="relative flex gap-5 lg:block">
            {index < items.length - 1 ? (
              <span aria-hidden="true" className={styles.segment}>
                <span className={styles.fill} style={{ "--on": index < step ? 1 : 0 } as CSSProperties} />
              </span>
            ) : null}
            <span
              aria-hidden="true"
              className={cx(
                styles.node,
                "relative grid size-11 flex-none place-items-center rounded-full border font-mono text-small tabular-nums",
                lit ? "border-brand bg-brand text-paper" : "border-line bg-paper text-faint",
                index === step && styles.current,
              )}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="lg:mt-6 lg:pr-4">
              <p className={cx("font-mono text-micro uppercase transition-colors duration-(--duration-base)", lit ? "text-brand" : "text-faint")}>
                {item.when ?? `Step ${index + 1}`}
              </p>
              <h3 className="mt-2 font-display text-title text-balance">{item.title}</h3>
              <p className="mt-1.5 text-small text-pretty text-copy">{item.body}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
