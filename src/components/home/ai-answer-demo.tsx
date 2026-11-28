"use client";

import { useState, type ReactNode } from "react";
import { PlayGate, usePlayState } from "@/components/motion/play-gate";
import { appear, Pill, Tick, Typing } from "@/components/offering/screens/kit";
import { AppWindow } from "@/components/ui/app-window";
import { Icon } from "@/components/ui/icon";
import { cx } from "@/lib/cx";
import styles from "./ai-search.module.css";

type Step = { title: string; body: string };

// A made-up shop and made-up rivals; the window is captioned as illustrative.
const question = "Who makes the best school bags in Delhi?";
const shop = { name: "Satchel & Co.", site: "satchelco.in" };
const rivals = [
  { name: "Bagwise", note: "Light bags with padded straps" },
  { name: "Trailpack", note: "Waterproof, many sizes" },
  { name: "Kidcarry", note: "Bright colours, low prices" },
] as const;
const reasons = ["No page answers this question", "Product facts are missing", "Listings are out of date"] as const;
const published = [
  { title: "Answer page", detail: "Which school bag suits which age" },
  { title: "Product facts", detail: "Sizes, weights and prices in structured data" },
  { title: "Listings fixed", detail: "Six trusted directories, now accurate" },
] as const;
// How long each step holds before the next, in seconds.
const holds = [3.2, 4.4, 4.6, 6.5] as const;

/**
 * The four steps beside one AI chat that acts them out, after Cintra's demo.
 * The open step's line fills, then the next step plays; picking a step holds
 * it. It plays only while on screen, and shows the last step to readers who
 * prefer reduced motion and before it starts.
 */
export function AiAnswerDemo({ steps }: { steps: readonly Step[] }) {
  return (
    <PlayGate
      threshold={0.3}
      className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:items-center lg:gap-[clamp(2.5rem,5vw,5rem)]"
    >
      <Demo steps={steps} />
    </PlayGate>
  );
}

function Demo({ steps }: { steps: readonly Step[] }) {
  const play = usePlayState();
  const last = steps.length - 1;
  const [auto, setAuto] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const started = play === "running" || play === "paused";
  const step = picked ?? (started ? auto : last);
  const advancing = picked === null && started;

  return (
    <>
      <ol className="flex flex-col border-t border-divider">
        {steps.map((item, index) => {
          const on = index === step;
          return (
            <li key={item.title} className="relative border-b border-divider">
              <button
                type="button"
                aria-current={on ? "step" : undefined}
                onClick={() => setPicked(index)}
                className={cx(
                  "grid w-full cursor-pointer grid-cols-[2.5rem_1fr] gap-x-2 py-4 text-start lg:py-5 transition-opacity duration-300",
                  on ? "opacity-100" : "opacity-45 hover:opacity-80",
                )}
              >
                <span className={cx("pt-1 font-mono text-small", on ? "text-accent" : "text-muted")}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-title leading-[1.25]">{item.title}</span>
                <span className={cx("col-start-2 mt-1.5 text-small text-copy", !on && "max-lg:hidden")}>{item.body}</span>
              </button>
              {on && advancing ? (
                <span
                  key={auto}
                  aria-hidden="true"
                  className={styles.progress}
                  style={{ animationDuration: `${holds[index] ?? 4}s` }}
                  onAnimationEnd={() => setAuto((auto + 1) % steps.length)}
                />
              ) : null}
            </li>
          );
        })}
      </ol>

      <div className="relative">
        <div aria-hidden="true" className="brand-glow absolute inset-[-12%] -z-10" />
        <AppWindow title="AI answer" className="text-ink">
          <p className="sr-only">
            A buyer asks an AI assistant who makes the best school bags in Delhi. At first the answer names three
            competitors and not the shop. We publish an answer page, product facts and fixed listings, with the
            shop&apos;s approval. Now the AI names the shop first and links to its website.
          </p>
          <Screen step={step} />
        </AppWindow>
      </div>
    </>
  );
}

function Screen({ step }: { step: number }) {
  const named = step === 3;
  return (
    <div aria-hidden="true" className="relative flex h-[26rem] flex-col gap-4 overflow-hidden p-4 text-left sm:h-[25rem] sm:p-6">
      {/* The question, as a buyer would type it. */}
      <div className="flex items-start justify-end gap-2.5">
        <div className="max-w-[85%] rounded-card rounded-tr-xs bg-panel-2 px-4 py-2.5 text-small">{question}</div>
        <span className="grid size-7 flex-none place-items-center rounded-full bg-ink text-micro font-medium text-paper">
          RS
        </span>
      </div>

      <div className="relative flex-1">
        {/* 1. Thinking. */}
        <Layer on={step === 0}>
          <AnswerHead>
            Thinking <Typing className="ms-1" />
          </AnswerHead>
          <div className="mt-4 flex flex-col gap-2.5">
            {[92, 78, 85, 60].map((width, index) => (
              <span
                key={width}
                className={cx("h-3 rounded-pill bg-panel-2", styles.shimmer)}
                style={{ width: `${width}%`, animationDelay: `${index * 120}ms` }}
              />
            ))}
          </div>
        </Layer>

        {/* 2. The answer names everyone but the shop. */}
        <Layer on={step === 1}>
          <AnswerHead>Here are three good options:</AnswerHead>
          <ol className="mt-3 flex flex-col gap-2">
            {rivals.map((rival, index) => (
              <li
                key={rival.name}
                className={cx("flex items-center gap-3 rounded-card border border-line px-3.5 py-2.5", appear(step === 1))}
                style={{ transitionDelay: `${150 + index * 160}ms` }}
              >
                <span className="font-mono text-micro text-slate">{index + 1}</span>
                <span className="flex-1 text-small">
                  <span className="font-medium">{rival.name}</span>
                  <span className="text-slate"> · {rival.note}</span>
                </span>
              </li>
            ))}
          </ol>
          <div
            className={cx("mt-3 rounded-card border border-brand/25 bg-brand-soft px-3.5 py-3", appear(step === 1))}
            style={{ transitionDelay: "720ms" }}
          >
            <p className="flex items-center gap-2 text-small font-medium text-brand">
              <Icon name="eye" className="size-4" /> {shop.name} is not mentioned
            </p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {reasons.map((reason) => (
                <li key={reason} className="rounded-pill bg-paper px-2.5 py-0.5 text-micro text-slate">
                  {reason}
                </li>
              ))}
            </ul>
          </div>
        </Layer>

        {/* 3. We publish what the AI needed. */}
        <Layer on={step === 2}>
          <div className="rounded-card border border-line bg-panel p-4">
            <p className="flex items-center justify-between gap-3 text-small font-medium">
              <span className="flex items-center gap-2">
                <span className="grid size-6 place-items-center rounded-xs bg-ink text-paper">
                  <Icon name="pen" className="size-3.5" />
                </span>
                PixelKrafts publishes
              </span>
              <Pill tone="brand">You approve first</Pill>
            </p>
            <ul className="mt-3.5 flex flex-col gap-2">
              {published.map((item, index) => (
                <li
                  key={item.title}
                  className={cx("flex items-center gap-3 rounded-sm bg-paper px-3 py-2.5 shadow-[0_1px_2px_rgb(31_32_34/0.06)]", appear(step === 2, "translate-x-3"))}
                  style={{ transitionDelay: `${200 + index * 420}ms` }}
                >
                  <Tick />
                  <span className="flex-1 text-small">
                    <span className="font-medium">{item.title}</span>
                    <span className="block text-caption text-slate">{item.detail}</span>
                  </span>
                  <span className="font-mono text-micro text-slate">Live</span>
                </li>
              ))}
            </ul>
            <p className={cx("mt-3 font-mono text-micro text-slate", appear(step === 2))} style={{ transitionDelay: "1500ms" }}>
              {shop.site}/llms.txt updated
            </p>
          </div>
        </Layer>

        {/* 4. The answer now names the shop first, with a link. */}
        <Layer on={named}>
          <AnswerHead>Here are three good options:</AnswerHead>
          <ol className="mt-3 flex flex-col gap-2">
            {[{ name: shop.name, note: "Sizes by age, light and padded" }, ...rivals.slice(0, 2)].map((item, index) => {
              const first = index === 0;
              return (
                <li
                  key={item.name}
                  className={cx(
                    "flex items-center gap-3 rounded-card border px-3.5 py-2.5",
                    first ? "border-brand-vivid/40 bg-brand-soft" : "border-line",
                    appear(named),
                  )}
                  style={{ transitionDelay: `${150 + index * 160}ms` }}
                >
                  <span className={cx("font-mono text-micro", first ? "text-brand" : "text-slate")}>{index + 1}</span>
                  <span className="min-w-0 flex-1 truncate text-small">
                    <span className="font-medium">{item.name}</span>
                    <span className="text-slate"> · {item.note}</span>
                  </span>
                  {first ? (
                    <Pill tone="brand" className="max-sm:hidden">
                      {shop.site} <Icon name="arrow-up-right" className="size-3" />
                    </Pill>
                  ) : null}
                </li>
              );
            })}
          </ol>
          <p className={cx("mt-3 flex items-center gap-2 text-caption text-slate", appear(named))} style={{ transitionDelay: "650ms" }}>
            <span className="font-medium text-ink">Sources</span>
            <span className="rounded-pill border border-line px-2 py-0.5 font-mono text-micro">1 {shop.site}/school-bags</span>
          </p>
          <p
            className={cx("mt-4 flex items-center gap-2 text-small font-medium text-ok", appear(named))}
            style={{ transitionDelay: "900ms" }}
          >
            <Tick /> Named first, with a link to the shop
          </p>
        </Layer>
      </div>
    </div>
  );
}

function Layer({ on, children }: { on: boolean; children: ReactNode }) {
  return (
    <div
      className={cx(
        "absolute inset-0 transition-opacity duration-(--duration-base) motion-reduce:transition-none",
        on ? "opacity-100" : "pointer-events-none opacity-0",
      )}
    >
      {children}
    </div>
  );
}

function AnswerHead({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-small text-slate">
      <span className="grid size-7 flex-none place-items-center rounded-full bg-brand-soft text-brand">
        <Icon name="spark" className="size-4" />
      </span>
      {children}
    </p>
  );
}
