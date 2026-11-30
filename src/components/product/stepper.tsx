"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { LogoMark } from "@/components/brand/logo";
import { PlayGate, usePlayState } from "@/components/motion/play-gate";
import { Icon } from "@/components/ui/icon";
import { productStory } from "@/content/products/story-shared";
import type { ProductStory } from "@/content/types";
import { cx } from "@/lib/cx";
import { Rail } from "./rail";
import styles from "./stepper.module.css";

type Start = ProductStory["start"];

const labels = productStory.start;
const order = (index: number) => ({ "--d": index }) as CSSProperties;
const stepTime = 2000;

/** The five steps of how we start, lit one by one while they can be seen. */
export function Stepper({ start }: { start: Start }) {
  return (
    <PlayGate threshold={0.3}>
      <Steps start={start} />
    </PlayGate>
  );
}

function Steps({ start }: { start: Start }) {
  const play = usePlayState();
  const [tick, setTick] = useState(0);
  const panels = [
    { sub: start.discover.sub, body: <Discover items={start.discover.items} /> },
    { sub: start.connect.sub, body: <Connect connect={start.connect} /> },
    { sub: start.readout.sub, body: <Readout rows={start.readout.rows} /> },
    { sub: start.trial.sub, body: <Trial checks={start.trial.checks} /> },
    { sub: start.live.sub, body: <Live switches={start.live.switches} /> },
  ];

  // Two beats with every step done before the next round.
  useEffect(() => {
    if (play !== "running") return;
    const timer = setInterval(() => setTick((value) => (value + 1) % (panels.length + 2)), stepTime);
    return () => clearInterval(timer);
  }, [play, panels.length]);

  // Steps before this one are done. At rest, all of them are.
  const reached = play === "running" ? tick : panels.length;

  return (
    // On a phone the five steps run across in a row that scrolls, as they do
    // on a wide screen, instead of five panels down the page.
    <Rail label={labels.eyebrow}>
      <ol className={styles.steps}>
        {panels.map((panel, index) => {
          const state = index < reached ? styles.done : index === reached ? styles.now : styles.next;
          return (
            <li key={labels.steps[index]} className={cx(styles.step, state)}>
              <span aria-hidden="true" className={styles.dot}>
                {String(index + 1).padStart(2, "0")}
              </span>
              {index < panels.length - 1 ? <span aria-hidden="true" className={styles.link} /> : null}
              <div className="max-sm:mt-4 lg:mt-6">
                <h3 className="font-display text-title">{labels.steps[index]}</h3>
                <p className="mt-1 text-small text-pretty text-accent">{panel.sub}</p>
                <div className={styles.panel}>
                  <p className="mb-3 font-mono text-micro text-muted uppercase">{labels.panels[index]}</p>
                  {panel.body}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </Rail>
  );
}

function Discover({ items }: { items: Start["discover"]["items"] }) {
  return (
    <ul className="grid gap-1.5">
      {items.map((item, index) => (
        <li
          key={item}
          className={cx(
            styles.in,
            "flex items-center gap-2.5 rounded-card border px-2.5 py-1.5 text-caption",
            index === 0 ? "border-brand/40 bg-brand-soft font-medium text-ink" : "border-line text-copy",
          )}
          style={order(index)}
        >
          <span
            aria-hidden="true"
            className={cx("size-1.5 flex-none rounded-full", index === 0 ? "bg-brand" : "bg-line-strong")}
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Connect({ connect }: { connect: Start["connect"] }) {
  const count = connect.icons.length;
  return (
    <>
      <div className="relative h-28">
        <ul
          className="absolute inset-y-0 left-0 grid"
          style={{ gridTemplateRows: `repeat(${count}, minmax(0, 1fr))` }}
        >
          {connect.icons.map((icon) => (
            <li key={icon} className="grid items-center">
              <span className="grid size-8 place-items-center rounded-full border border-line bg-panel text-slate">
                <Icon name={icon} className="size-4" />
              </span>
            </li>
          ))}
        </ul>
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-y-0 left-10 h-full w-[calc(100%-5.5rem)]"
        >
          {connect.icons.map((icon, index) => (
            <path
              key={icon}
              d={`M0 ${((index + 0.5) / count) * 100} C 50 ${((index + 0.5) / count) * 100}, 50 50, 100 50`}
              vectorEffect="non-scaling-stroke"
              className={styles.wire}
            />
          ))}
        </svg>
        <span className="absolute top-1/2 right-0 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black">
          <LogoMark surface="dark" className="size-5" />
        </span>
      </div>
      <p className="mt-3 text-micro text-muted">{connect.caption}</p>
    </>
  );
}

function Readout({ rows }: { rows: Start["readout"]["rows"] }) {
  return (
    <dl className="grid gap-2">
      {rows.map((row, index) => (
        <div
          key={row.label}
          className={cx(styles.in, "rounded-card px-3 py-2.5", index === 1 ? "bg-brand-soft" : "bg-panel")}
          style={order(index * 2)}
        >
          <dt className="text-caption text-copy">{row.label}</dt>
          <dd className={cx("font-display text-heading tabular-nums", index === 1 && "text-brand")}>{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Trial({ checks }: { checks: Start["trial"]["checks"] }) {
  return (
    <ul className="grid gap-2">
      {checks.map((check, index) => (
        <li key={check} className="flex items-start gap-2.5 text-caption leading-snug text-copy">
          <span aria-hidden="true" className={styles.tickMark} style={order(index)}>
            <Icon name="check" className="size-3" stroke={2.5} />
          </span>
          {check}
        </li>
      ))}
    </ul>
  );
}

function Live({ switches }: { switches: Start["live"]["switches"] }) {
  return (
    <ul className="grid gap-2.5">
      {switches.map((item, index) => (
        <li key={item.title} className="flex items-start gap-2.5">
          <span aria-hidden="true" className={cx(styles.switch, index === 0 && styles.on, "mt-0.5")} style={order(index)} />
          <span className="min-w-0">
            <span className="block text-caption leading-snug font-medium">{item.title}</span>
            <span className="block text-micro leading-snug text-muted">{item.note}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
