"use client";

import { useEffect, useState } from "react";
import { AiEngineMark, type AiEngineId } from "@/components/brand/ai-engines";
import { usePlayState } from "@/components/motion/play-gate";
import styles from "./ai-search.module.css";

type EngineRotatorProps = {
  engines: readonly { id: AiEngineId; label: string }[];
  /** Milliseconds each name stays up. */
  interval?: number;
  /** Full turns before it rests on the first name. */
  loops?: number;
};

/**
 * The AI tool named in the hero headline, turning over one name at a time
 * while its PlayGate runs. It rests on the first name, which is also what
 * reads before it plays, without script and with reduced motion. The h1
 * carries the full sentence for screen readers, so this stays hidden.
 */
export function EngineRotator({ engines, interval = 2400, loops = 3 }: EngineRotatorProps) {
  const play = usePlayState();
  const [tick, setTick] = useState(0);
  const end = engines.length * loops;

  useEffect(() => {
    if (play !== "running" || tick >= end) return;
    const timer = window.setTimeout(() => setTick((value) => value + 1), interval);
    return () => window.clearTimeout(timer);
  }, [play, tick, end, interval]);

  const current = play === "done" ? 0 : tick % engines.length;
  const previous = (current - 1 + engines.length) % engines.length;

  return (
    <span aria-hidden="true" className={styles.rotator}>
      {engines.map((engine, index) => (
        <span
          key={engine.id}
          className={styles.engine}
          data-state={index === current ? "on" : index === previous && tick > 0 ? "out" : "off"}
        >
          <AiEngineMark id={engine.id} />
          {engine.label}
        </span>
      ))}
    </span>
  );
}
