"use client";

import { useState, type CSSProperties } from "react";
import { AiEngineMark, type AiEngineId } from "@/components/brand/ai-engines";
import { PlayGate, usePlayState } from "@/components/motion/play-gate";
import { Pill, Tick } from "@/components/offering/screens/kit";
import { AppWindow } from "@/components/ui/app-window";
import { Icon } from "@/components/ui/icon";
import type { aiSearchStory } from "@/content/services";
import { cx } from "@/lib/cx";
import styles from "./ai-search.module.css";

type Story = typeof aiSearchStory;

type AnswerBoardProps = {
  demo: Story["demo"];
  engines: Story["hero"]["engines"];
};

// How long each step holds before the next one, in seconds.
const holds = [3.2, 4.4, 4.8, 6.4] as const;
const last = holds.length - 1;

// Whether a list of names includes the business; the lists are typed as their literal names.
const isIn = (list: readonly string[], name: string) => list.includes(name);

const order = (index: number) => ({ "--i": index }) as CSSProperties;

/**
 * One buyer's question asked in five AI tools, for a made-up business: the
 * tools answer, none names it, we publish the fixes it approved, and three of
 * five name it when asked again. The open step's line fills, then the next
 * plays; picking a step holds it. Before it plays, without script and with
 * reduced motion, it shows the last step.
 */
export function AnswerBoard(props: AnswerBoardProps) {
  return (
    <PlayGate as="figure" threshold={0.3}>
      <Board {...props} />
    </PlayGate>
  );
}

function Board({ demo, engines }: AnswerBoardProps) {
  const play = usePlayState();
  const [auto, setAuto] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const started = play === "running" || play === "paused";
  const step = picked ?? (started ? auto : last);
  const advancing = picked === null && started;

  const label = (id: AiEngineId) => engines.find((engine) => engine.id === id)?.label ?? id;
  const namedAfter = demo.answers.filter((answer) => isIn(answer.after, demo.business));
  const named = step === last ? namedAfter.length : 0;
  const tally = demo.tally.replace("{count}", String(named)).replace("{total}", String(demo.answers.length));

  return (
    <>
      <ol className="mb-5 grid grid-cols-4 gap-x-3 sm:gap-x-5">
        {demo.steps.map((title, index) => {
          const on = index === step;
          return (
            <li key={title}>
              <button
                type="button"
                aria-current={on ? "step" : undefined}
                onClick={() => setPicked(index)}
                className={cx(
                  "group block w-full min-h-hit pb-2 text-left transition-colors duration-(--duration-fast)",
                  on ? "text-ink" : "text-faint hover:text-ink",
                )}
              >
                <span className={styles.track}>
                  {index < step || (index === step && !advancing) ? (
                    <span className="absolute inset-0 bg-brand" />
                  ) : null}
                  {index === step && advancing ? (
                    <span
                      key={`${step}-${auto}`}
                      className={styles.progress}
                      style={{ "--hold": `${holds[index]}s` } as CSSProperties}
                      onAnimationEnd={() => setAuto((value) => (value + 1) % holds.length)}
                    />
                  ) : null}
                </span>
                <span className="mt-3 block font-mono text-micro tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                <span className="mt-0.5 block text-caption font-medium sm:text-small">{title}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <AppWindow title={demo.title} caption={demo.caption}>
        <p className="sr-only">{demo.description}</p>
        <div aria-hidden="true" className="p-4 sm:p-6">
          <div className="flex items-center gap-3 rounded-card border border-line bg-panel px-4 py-3">
            <Icon name="search" className="size-4 flex-none text-slate" />
            <p className="min-w-0 flex-1 truncate text-small text-ink">
              {demo.question}
              <span className={styles.caret} />
            </p>
            <span className="hidden font-mono text-micro text-faint uppercase sm:inline">
              {engines.length} AI tools
            </span>
          </div>

          <div className="relative mt-4">
            <ul className={cx("grid gap-2.5 lg:grid-cols-5", styles.dim)} data-dim={step === 2}>
              {demo.answers.map((answer) => {
                const isNamed = step === last && isIn(answer.after, demo.business);
                const list = step === last ? answer.after : answer.before;
                return (
                  <li
                    key={answer.id}
                    className={cx(
                      "rounded-card border bg-paper p-3 transition-[border-color,box-shadow] duration-(--duration-slow) sm:p-4",
                      isNamed ? "border-brand/40 shadow-[0_16px_36px_-26px_rgb(106_47_240/0.7)]" : "border-line",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="flex min-w-0 items-center gap-2 text-small font-medium">
                        <AiEngineMark id={answer.id} className="text-base text-ink" />
                        <span className="truncate">{label(answer.id)}</span>
                      </p>
                      {step === 0 ? (
                        <Pill>{demo.status.asking}</Pill>
                      ) : isNamed ? (
                        <Pill tone="brand">
                          <Icon name="check" stroke={2.5} className="size-3" />
                          {demo.status.named}
                        </Pill>
                      ) : (
                        <Pill>{demo.status.missing}</Pill>
                      )}
                    </div>
                    <ol className="mt-3 flex flex-wrap gap-1.5 lg:grid lg:gap-1.5">
                      {list.map((name, index) => {
                        const you = name === demo.business;
                        return (
                          <li
                            key={`${step === last}-${name}`}
                            className={cx(
                              "flex h-7 items-center gap-1.5 rounded-sm px-2 text-caption whitespace-nowrap",
                              step === 0
                                ? cx(styles.shimmer, "w-24 text-transparent lg:w-auto")
                                : you
                                  ? cx("bg-brand-soft font-medium text-brand", styles.named)
                                  : "bg-panel text-graphite",
                            )}
                          >
                            <span className="font-mono text-micro opacity-60">{index + 1}</span>
                            <span className="truncate">{name}</span>
                          </li>
                        );
                      })}
                    </ol>
                  </li>
                );
              })}
            </ul>

            <div
              className={cx(styles.layer, "absolute inset-0 grid place-items-center p-2")}
              data-on={step === 2}
            >
              <div className="w-full max-w-md rounded-panel border border-line bg-paper p-4 shadow-float sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-micro text-slate uppercase">{demo.fixesLabel}</p>
                  <Pill tone="ink">
                    <Icon name="check" stroke={2.5} className="size-3" />
                    {demo.approve}
                  </Pill>
                </div>
                <ul className="mt-4 grid gap-2">
                  {demo.fixes.map((fix, index) => (
                    <li
                      key={fix.label}
                      style={order(index)}
                      className={cx(styles.fix, "flex items-center gap-3 rounded-card border border-line-soft bg-panel px-3 py-2.5")}
                    >
                      <span className="grid size-7 flex-none place-items-center rounded-sm bg-brand-soft text-brand">
                        <Icon name={fix.icon} className="size-4" />
                      </span>
                      <span className="min-w-0 flex-1 text-small">{fix.label}</span>
                      <Tick className="size-4" />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <p className="flex items-center gap-3 text-small">
              <span className="flex gap-1">
                {demo.answers.map((answer) => (
                  <span
                    key={answer.id}
                    className={cx(
                      "size-2.5 rounded-full transition-colors duration-(--duration-slow)",
                      step === last && isIn(answer.after, demo.business) ? "bg-brand" : "bg-line-strong",
                    )}
                  />
                ))}
              </span>
              <span className="font-medium tabular-nums">{tally}</span>
            </p>
            <p className="font-mono text-micro text-faint uppercase">{demo.business}</p>
          </div>
        </div>
      </AppWindow>
    </>
  );
}
