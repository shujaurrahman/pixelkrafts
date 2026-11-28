"use client";

import { useEffect, useState, type ReactNode } from "react";
import { PlayGate, usePlayState } from "@/components/motion/play-gate";
import { AppWindow } from "@/components/ui/app-window";
import { Icon } from "@/components/ui/icon";
import { cx } from "@/lib/cx";

/**
 * The current step of a scripted screen. Before it plays, and for readers who
 * prefer less motion, it is the last step, so the finished screen is what
 * reads without JavaScript. While its PlayGate runs it walks the steps,
 * holds the last one, then starts again.
 */
export function useSteps(count: number, { interval = 1500, hold = 3800 } = {}) {
  const play = usePlayState();
  const [step, setStep] = useState<number | null>(null);
  const last = count - 1;

  useEffect(() => {
    if (play !== "running") return;
    const delay = step === null ? 0 : step === last ? hold : interval;
    const timer = window.setTimeout(() => setStep((s) => (s === null || s === last ? 0 : s + 1)), delay);
    return () => window.clearTimeout(timer);
  }, [play, step, last, interval, hold]);

  return play === "done" || step === null ? last : step;
}

/** Classes that fade an element in from below once it is on. */
export function appear(on: boolean, from = "translate-y-2") {
  return cx(
    "transition-[opacity,translate,scale] duration-(--duration-slow) ease-out motion-reduce:transition-none",
    on ? "translate-x-0 translate-y-0 scale-100 opacity-100" : cx("opacity-0", from),
  );
}

type ScreenFrameProps = {
  title: string;
  /** What the screen shows, read out in place of the animation. */
  description: string;
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
};

/** A screen in an app window that plays while it is on screen. */
export function ScreenFrame({ title, description, className, bodyClassName, children }: ScreenFrameProps) {
  return (
    <PlayGate className={className}>
      <AppWindow title={title}>
        <p className="sr-only">{description}</p>
        <div aria-hidden="true" className={cx("relative h-[25rem] overflow-hidden text-left sm:h-[27rem]", bodyClassName)}>
          {children}
        </div>
      </AppWindow>
    </PlayGate>
  );
}

/** Three dots that blink while someone types. */
export function Typing({ className }: { className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-1", className)}>
      {[0, 1, 2].map((dot) => (
        <span
          key={dot}
          className="size-1.5 rounded-full bg-current opacity-60 play-running:animate-blink"
          style={{ animationDelay: `${dot * 180}ms` }}
        />
      ))}
    </span>
  );
}

/** A round green tick for a finished step. */
export function Tick({ className }: { className?: string }) {
  return (
    <span className={cx("grid size-5 flex-none place-items-center rounded-full bg-ok text-paper", className)}>
      <Icon name="check" stroke={2.5} className="size-3" />
    </span>
  );
}

/** A small label in a screen, such as a status. */
export function Pill({ children, tone = "line", className }: { children: ReactNode; tone?: "line" | "brand" | "ok" | "ink"; className?: string }) {
  const tones = {
    line: "border border-line bg-paper text-slate",
    brand: "bg-brand/10 text-brand",
    ok: "bg-ok/10 text-ok",
    ink: "bg-ink text-paper",
  };
  return (
    <span className={cx("inline-flex h-6 items-center gap-1 rounded-pill px-2.5 text-micro font-medium whitespace-nowrap", tones[tone], className)}>
      {children}
    </span>
  );
}

/** A row of step labels under a screen, the current one in ink. */
export function StepBar({ labels, step }: { labels: readonly string[]; step: number }) {
  return (
    <ol className="absolute inset-x-0 bottom-0 grid border-t border-line bg-paper" style={{ gridTemplateColumns: `repeat(${labels.length}, minmax(0, 1fr))` }}>
      {labels.map((label, index) => (
        <li
          key={label}
          className={cx(
            "relative px-3 py-3 text-micro uppercase transition-colors duration-(--duration-base)",
            index === step ? "text-ink" : "text-faint",
          )}
        >
          <span
            className={cx(
              "absolute inset-x-0 top-0 h-0.5 origin-left bg-brand transition-transform duration-(--duration-slow) ease-out",
              index <= step ? "scale-x-100" : "scale-x-0",
            )}
          />
          <span className="font-mono">{String(index + 1).padStart(2, "0")}</span>
          <span className="mt-1 block truncate font-sans text-caption normal-case">{label}</span>
        </li>
      ))}
    </ol>
  );
}
