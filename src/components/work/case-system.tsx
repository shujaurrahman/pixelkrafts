import type { CSSProperties } from "react";
import { PlayGate } from "@/components/motion/play-gate";
import { Icon } from "@/components/ui/icon";
import { casePage, type CaseSystem, type SystemNode } from "@/content/work/case-page";
import { cx } from "@/lib/cx";
import styles from "./case-system.module.css";

function Node({ node }: { node: SystemNode }) {
  return (
    <li className={styles.node}>
      <div className="flex items-center gap-3 rounded-card bg-paper px-3.5 py-3 shadow-[0_6px_16px_-12px_rgb(59_20_145/0.5)] ring-1 ring-line">
        <span aria-hidden="true" className="grid size-9 flex-none place-items-center rounded-card bg-brand-soft text-brand">
          <Icon name={node.icon} className="size-4.5" />
        </span>
        <span className="min-w-0">
          <span className="block text-small leading-snug font-medium text-pretty">{node.label}</span>
          {node.note ? <span className="mt-0.5 block text-caption text-pretty text-muted">{node.note}</span> : null}
        </span>
      </div>
    </li>
  );
}

/**
 * How the build fits together: what comes in on the left, the system in the middle with its
 * main parts, and what it sends out on the right, joined by dashed wires.
 */
export function CaseSystemMap({ system }: { system: CaseSystem }) {
  const { inputs, core, outputs } = system;
  return (
    <PlayGate
      className="dot-grid relative overflow-hidden rounded-panel bg-paper p-5 ring-1 ring-line sm:p-8 lg:p-10"
      threshold={0.25}
    >
      <div
        className={styles.map}
        style={{ "--n": inputs.nodes.length, "--m": outputs.nodes.length } as CSSProperties}
      >
        <p className={cx(styles.head, styles.headIn)}>{inputs.heading}</p>
        <ul className={cx(styles.nodes, styles.in)}>
          {inputs.nodes.map((node) => (
            <Node key={node.label} node={node} />
          ))}
        </ul>
        <div aria-hidden="true" className={cx(styles.wire, styles.wireIn)} />
        <p className={cx(styles.head, styles.headCore, "max-lg:mt-1")}>{casePage.labels.systemCore}</p>
        <div className={cx(styles.core, "self-center")}>
          <div className="tone-ink relative overflow-hidden rounded-panel p-6 lg:p-7">
            <span aria-hidden="true" className="brand-glow absolute -top-16 -right-10 size-56" />
            <div className="relative">
              <span aria-hidden="true" className="grid size-10 place-items-center rounded-card bg-brand text-paper">
                <Icon name="spark" className="size-5" />
              </span>
              <p className="mt-5 text-title text-balance text-paper">{core.name}</p>
              <ul className="mt-5 grid gap-2.5 border-t border-divider pt-5">
                {core.parts.map((part) => (
                  <li key={part} className="flex gap-2.5 text-small text-pretty text-copy">
                    <span aria-hidden="true" className="mt-[0.55em] size-1.5 flex-none rounded-[1.5px] bg-brand-bright" />
                    {part}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div aria-hidden="true" className={cx(styles.wire, styles.wireOut)} />
        <p className={cx(styles.head, styles.headOut, "max-lg:mt-1")}>{outputs.heading}</p>
        <ul className={cx(styles.nodes, styles.out)}>
          {outputs.nodes.map((node) => (
            <Node key={node.label} node={node} />
          ))}
        </ul>
      </div>
    </PlayGate>
  );
}
