"use client";

import type { CSSProperties } from "react";
import { PlayGate } from "@/components/motion/play-gate";
import { useSteps } from "@/components/offering/screens/kit";
import { Icon } from "@/components/ui/icon";
import { SmartLink } from "@/components/ui/smart-link";
import type { Href, IconName } from "@/content/types";
import { cx } from "@/lib/cx";
import styles from "./day-flow.module.css";

export type FlowStep = {
  time: string;
  icon: IconName;
  title: string;
  sample: string;
  reply?: string;
  // A question someone asks reads as a chat bubble; a record reads as a slip.
  chat: boolean;
  runsOn: { name: string; href: Href };
};

/** The steps of a normal day, lit one by one while they can be seen; at rest all of them are. */
export function FlowTrack({ steps, runsOnLabel }: { steps: readonly FlowStep[]; runsOnLabel: string }) {
  return (
    <PlayGate threshold={0.3}>
      <Track steps={steps} runsOnLabel={runsOnLabel} />
    </PlayGate>
  );
}

function Track({ steps, runsOnLabel }: { steps: readonly FlowStep[]; runsOnLabel: string }) {
  const current = useSteps(steps.length, { interval: 1900, hold: 4500 });

  return (
    <ol className={styles.steps} style={{ "--n": steps.length } as CSSProperties}>
      {steps.map((step, index) => {
        const state = index < current ? styles.done : index === current ? styles.now : styles.next;
        return (
          <li key={`${step.time}-${step.title}`} className={cx(styles.step, state)}>
            <span aria-hidden="true" className={styles.dot}>
              <Icon name={step.icon} className="size-5" />
            </span>
            {index < steps.length - 1 ? (
              <span aria-hidden="true" className={styles.link}>
                <span className={styles.packet} />
              </span>
            ) : null}
            <div className={styles.body}>
              <p className={styles.time}>
                <time>{step.time}</time>
              </p>
              <h3 className="mt-1.5 font-display text-title text-balance">{step.title}</h3>
              {step.chat ? (
                <p className={styles.bubble}>{step.sample}</p>
              ) : (
                <p className={styles.slip}>
                  <Icon name="check" className={cx(styles.slipMark, "size-3.5")} stroke={2} />
                  <span>{step.sample}</span>
                </p>
              )}
              {step.reply ? <p className={styles.reply}>{step.reply}</p> : null}
              <p className={cx(styles.runsOn, "flex flex-wrap items-baseline gap-x-2 gap-y-1")}>
                <span className="font-mono text-micro text-muted uppercase">{runsOnLabel}</span>
                <SmartLink
                  href={step.runsOn.href}
                  className="text-small font-medium text-brand-bright underline-offset-4 hover:underline focus-visible:underline"
                >
                  {step.runsOn.name}
                </SmartLink>
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
