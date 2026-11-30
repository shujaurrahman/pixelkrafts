import type { CSSProperties } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";
import type { Step } from "@/content/types";
import { casePage } from "@/content/work/case-page";
import styles from "./case-approach.module.css";

/**
 * How the work ran, as a rail of numbered steps. Each card names the step, says what
 * happened and closes on what was signed off before the next began.
 */
export function CaseApproach({ steps }: { steps: readonly Step[] }) {
  return (
    // The step count sets the columns; the rail's stagger numbers each step for its connector's delay.
    <div style={{ "--n": steps.length } as CSSProperties}>
      <Reveal as="ol" stagger={140} className={styles.rail}>
        {steps.map((step, index) => (
          <li key={step.title} className={styles.step}>
            <span aria-hidden="true" className={styles.marker}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="flex h-full flex-col rounded-card bg-paper p-5 ring-1 ring-line sm:p-6">
              <p className="font-mono text-micro text-accent uppercase">{step.label}</p>
              <h3 className="mt-3 text-title text-balance">{step.title}</h3>
              <p className="mt-2 mb-4 text-small text-pretty text-copy sm:mt-3 sm:mb-6">{step.body}</p>
              <p className="mt-auto flex gap-2.5 border-t border-divider pt-4 text-caption text-pretty text-muted">
                <Icon name="check" className="mt-px size-4 text-accent" stroke={2} />
                <span>
                  <span className="font-medium text-ink">{casePage.labels.signOff}:</span> {step.signOff}
                </span>
              </p>
            </div>
          </li>
        ))}
      </Reveal>
    </div>
  );
}
