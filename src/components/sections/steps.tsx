import type { CSSProperties } from "react";
import { Reveal } from "@/components/motion/reveal";
import type { Step } from "@/content/types";
import styles from "./steps.module.css";

// A step needs a title and body; the label (such as "Day 1") and the sign-off are optional.
type StepItem = Pick<Step, "title" | "body"> & Partial<Pick<Step, "label" | "signOff">>;

type StepsProps = { items: readonly StepItem[]; className?: string };

/** An ordered build: numbered steps joined by a line, each ending with who signs it off. */
export function Steps({ items, className = "" }: StepsProps) {
  return (
    <Reveal className={className}>
      <ol
        className={`${styles.steps} ${items.length <= 6 ? styles.across : ""}`}
        style={{ "--n": items.length } as CSSProperties}
      >
        {items.map((step, index) => (
          <li key={step.title} className={styles.step} style={{ "--i": index } as CSSProperties}>
            <span aria-hidden="true" className={styles.marker}>
              {index + 1}
            </span>
            <div className={styles.head}>
              {step.label ? <p className={styles.label}>{step.label}</p> : null}
              <h3 className={styles.title}>{step.title}</h3>
            </div>
            <div>
              <p className={styles.body}>{step.body}</p>
              {step.signOff ? (
                <p className={styles.signOff}>
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <circle cx="8" cy="8" r="6.5" />
                    <path d="M5.2 8.2 7.1 10l3.7-3.9" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {step.signOff}
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}
