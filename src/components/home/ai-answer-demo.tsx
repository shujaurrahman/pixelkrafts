"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { AiEngineMark, aiEngines, type AiEngineId } from "@/components/brand/ai-engines";
import { PlayGate, usePlayState } from "@/components/motion/play-gate";
import { Tick } from "@/components/offering/screens/kit";
import { Icon } from "@/components/ui/icon";
import { cx } from "@/lib/cx";
import styles from "./ai-search.module.css";

type AiAnswerDemoProps = {
  steps: readonly string[];
  meter: string;
  caption: string;
  /** Beside the caption, on to the service itself. */
  link: ReactNode;
};

// A made-up shop and made-up rivals; the stage is captioned as illustrative.
const question = "Who makes the best school bags in Delhi?";
const shop = { name: "Satchel & Co.", site: "satchelco.in", page: "satchelco.in/school-bags-by-age" } as const;

// What each assistant answers before the work and after it. Perplexity does not name
// the shop yet, so the meter ends at three of four rather than a perfect score.
const answers = [
  { id: "chatgpt", before: ["Bagwise", "Trailpack", "Kidcarry"], after: [shop.name, "Bagwise", "Trailpack"] },
  { id: "gemini", before: ["Trailpack", "Bagwise", "Kidcarry"], after: ["Trailpack", shop.name, "Bagwise"] },
  { id: "claude", before: ["Kidcarry", "Bagwise", "Trailpack"], after: [shop.name, "Kidcarry", "Bagwise"] },
  { id: "perplexity", before: ["Bagwise", "Kidcarry", "Trailpack"], after: null },
] as const satisfies readonly { id: AiEngineId; before: readonly string[]; after: readonly string[] | null }[];

const reasons = ["No page answers the question", "Sizes and prices are missing", "Listings are out of date"] as const;
const published = ["Answer page: which bag for which age", "Product facts in structured data", "Six directory listings fixed"] as const;

const namedCount = answers.filter((answer) => answer.after !== null).length;
const share = Math.round((namedCount / answers.length) * 100);

// How long each step holds before the next, in seconds.
const holds = [3.4, 4.6, 4.6, 7] as const;

// Where each wire meets its answer card, in the wires' 112 × 336 drawing: four cards
// of 76.5 units with gaps of 10 between them.
const wireEnds = [38.25, 124.75, 211.25, 297.75] as const;

const engineName = (id: AiEngineId) => aiEngines.find((engine) => engine.id === id)?.name ?? id;
const order = (index: number) => ({ "--i": index }) as CSSProperties;

/**
 * One buyer's question sent to four AI assistants, after Cintra's product demo.
 * The open step's line fills, then the next step plays; picking a step holds it.
 * It plays only while on screen, and shows the last step before it starts,
 * without JavaScript and to readers who prefer reduced motion.
 */
export function AiAnswerDemo(props: AiAnswerDemoProps) {
  return (
    <PlayGate threshold={0.3}>
      <Demo {...props} />
    </PlayGate>
  );
}

function Demo({ steps, meter, caption, link }: AiAnswerDemoProps) {
  const play = usePlayState();
  const last = steps.length - 1;
  const [auto, setAuto] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const started = play === "running" || play === "paused";
  const step = picked ?? (started ? auto : last);
  const advancing = picked === null && started;

  return (
    <>
      <ol className="grid grid-cols-4 gap-x-3 sm:gap-x-5 lg:gap-x-8">
        {steps.map((title, index) => {
          const on = index === step;
          return (
            <li key={title} className="relative border-t border-divider">
              <button
                type="button"
                aria-current={on ? "step" : undefined}
                onClick={() => setPicked(index)}
                className={cx(
                  "flex w-full cursor-pointer flex-col gap-1.5 pt-4 text-start transition-opacity duration-300",
                  on ? "opacity-100" : "opacity-50 hover:opacity-85",
                )}
              >
                <span className={cx("font-mono text-micro", on ? "text-accent" : "text-muted")}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-small leading-[1.25] font-medium sm:text-body lg:text-title">
                  {title}
                </span>
              </button>
              {on && advancing ? (
                <span
                  key={auto}
                  aria-hidden="true"
                  className={styles.progress}
                  style={{ animationDuration: `${holds[index] ?? 4}s` }}
                  onAnimationEnd={() => setAuto((auto + 1) % steps.length)}
                />
              ) : on ? (
                <span aria-hidden="true" className={styles.rule} />
              ) : null}
            </li>
          );
        })}
      </ol>

      <figure className="relative mt-6 lg:mt-10">
        <div aria-hidden="true" className="brand-glow absolute inset-x-[12%] top-[18%] -bottom-[12%] -z-10" />
        <div
          data-step={step}
          className={cx(
            styles.stage,
            "overflow-hidden rounded-panel border border-divider bg-[#25262a]/90 shadow-[0_48px_120px_-48px_rgb(123_47_247/0.55)]",
          )}
        >
          <div className="flex items-center justify-between gap-4 border-b border-divider px-4 py-3 sm:px-6">
            <p className="flex items-center gap-2.5 font-mono text-micro text-muted">
              <span className="signal-dot" />
              AI answer check
              <span className="text-paper/25">/</span>
              {shop.site}
            </p>
            <p className="font-mono text-micro text-muted max-sm:hidden">1 question · 4 assistants</p>
          </div>

          <p className="sr-only">
            A buyer asks four AI assistants who makes the best school bags in Delhi. At first all four answers name
            competitors, and none names the shop, {shop.name}. We publish an answer page, product facts and corrected
            listings, after the shop approves them. Asked again, three of the four assistants name the shop and cite
            its page: a {share}% share of answers.
          </p>

          {/* One column that never grows past the stage, so a long source address truncates instead of pushing the panels off a phone's edge. */}
          <div
            aria-hidden="true"
            className="grid grid-cols-[minmax(0,1fr)] gap-4 p-4 sm:p-6 lg:grid-cols-[minmax(0,5fr)_7rem_minmax(0,7fr)] lg:gap-0 lg:px-8 lg:py-7"
          >
            <Ask step={step} />
            <Wires step={step} />
            <Answers step={step} />
          </div>

          <Meter step={step} label={meter} />
        </div>
        <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-8">
          <span className="font-mono text-micro text-muted">{caption}</span>
          {link}
        </figcaption>
      </figure>
    </>
  );
}

/** The buyer's question, and what we found and did about it. */
function Ask({ step }: { step: number }) {
  return (
    <div className="flex lg:h-[23rem] lg:items-center">
      <div className="w-full rounded-card border border-divider bg-white/[0.04]">
        <div className="flex flex-col gap-3 p-4 sm:p-5">
          <p className="font-mono text-micro tracking-[0.08em] text-muted uppercase">A buyer asks</p>
          <p className="text-body leading-[1.45] text-paper">
            {question}
            <span className={styles.caret} />
          </p>
          <div className="flex items-center justify-between gap-3">
            <span className="flex -space-x-1.5">
              {answers.map((answer) => (
                <span
                  key={answer.id}
                  className="grid size-6 place-items-center rounded-full border border-[#25262a] bg-[#34353a] text-paper"
                >
                  <AiEngineMark id={answer.id} className="size-3" />
                </span>
              ))}
            </span>
            <span className="grid size-8 place-items-center rounded-full bg-brand text-paper">
              <Icon name="arrow" stroke={2} className="size-4 -rotate-90" />
            </span>
          </div>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] border-t border-divider p-4 sm:p-5">
          <Layer on={step === 0} label="Sending to 4 assistants">
            <ul className="grid grid-cols-2 gap-2">
              {answers.map((answer, index) => (
                <li
                  key={answer.id}
                  style={order(index)}
                  className={cx(styles.ping, "flex h-10 items-center gap-2.5 rounded-card border border-divider px-3 text-small text-muted")}
                >
                  <AiEngineMark id={answer.id} className="size-4" />
                  {engineName(answer.id)}
                </li>
              ))}
            </ul>
          </Layer>

          <Layer on={step === 1} label="Why you are missing">
            <ul className="flex flex-col gap-2">
              {reasons.map((reason, index) => (
                <li key={reason} style={order(index)} className={cx(styles.rise, "flex items-center gap-2.5 text-small text-copy")}>
                  <span className="grid size-5 flex-none place-items-center rounded-full border border-divider text-muted">
                    <Icon name="close" stroke={2} className="size-2.5" />
                  </span>
                  {reason}
                </li>
              ))}
            </ul>
          </Layer>

          <Layer on={step === 2} label="Published after your OK">
            <ul className="flex flex-col gap-2">
              {published.map((item, index) => (
                <li key={item} style={order(index)} className={cx(styles.rise, "flex items-center gap-2.5 text-small text-copy")}>
                  <Tick className="bg-brand" />
                  {item}
                </li>
              ))}
            </ul>
          </Layer>

          <Layer on={step === 3} label="Cited as a source">
            <div className={cx(styles.rise, "flex items-center gap-3 rounded-sm border border-brand-bright/30 bg-brand/15 p-3")}>
              <span className="grid size-9 flex-none place-items-center rounded-xs bg-brand text-paper">
                <Icon name="globe" className="size-4.5" />
              </span>
              <span className="min-w-0">
                <span className="block truncate font-mono text-caption text-paper">{shop.page}</span>
                <span className="block text-caption text-muted">Answer page · live</span>
              </span>
            </div>
          </Layer>
        </div>
      </div>
    </div>
  );
}

/** One state of the status panel; the states share one grid cell. */
function Layer({ on, label, children }: { on: boolean; label: string; children: ReactNode }) {
  return (
    <div data-on={on} className={cx(styles.layer, "flex flex-col gap-3")}>
      <p className="font-mono text-micro tracking-[0.08em] text-muted uppercase">{label}</p>
      {children}
    </div>
  );
}

/** The lines from the question to the four assistants, with sparks while it travels. */
function Wires({ step }: { step: number }) {
  const travelling = step === 0 || step === 2;
  return (
    <svg viewBox="0 0 112 336" preserveAspectRatio="none" className="hidden h-[23rem] w-full overflow-visible lg:block">
      {answers.map((answer, index) => {
        const y = wireEnds[index];
        const d = `M4 168 C 64 168, 48 ${y}, 112 ${y}`;
        return (
          <g key={answer.id}>
            <path d={d} className={styles.wire} data-lit={step === 3 && answer.after !== null} />
            <path d={d} pathLength={100} className={styles.comet} data-on={travelling} style={order(index)} />
          </g>
        );
      })}
      <circle cx="4" cy="168" r="6" className={styles.hubRing} />
      <circle cx="4" cy="168" r="3.5" className={styles.hub} />
    </svg>
  );
}

/** Each assistant's answer: thinking, then the names it gives. A phone shows only whether it names you. */
function Answers({ step }: { step: number }) {
  return (
    <ul className="grid gap-2.5 sm:grid-cols-2 lg:flex lg:h-[23rem] lg:flex-col">
      {answers.map((answer) => {
        const named = step === 3 && answer.after !== null;
        const state = step === 0 || step === 2 ? "thinking" : named ? "named" : "missing";
        const verdict =
          step === 0 ? "Thinking" : step === 2 ? "Asking again" : named ? "Names you" : step === 3 ? "Not yet" : "Not named";
        return (
          <li
            key={answer.id}
            data-state={state}
            className={cx(
              styles.answer,
              "flex min-w-0 flex-col justify-center gap-2.5 rounded-card border border-divider bg-white/[0.03] px-4 py-3 lg:flex-1",
            )}
          >
            <div className="flex items-center gap-2.5">
              <AiEngineMark id={answer.id} className="size-4 text-paper" />
              <span className="min-w-0 flex-1 truncate text-small font-medium text-paper">{engineName(answer.id)}</span>
              <span
                key={verdict}
                className={cx(
                  styles.verdict,
                  "inline-flex h-6 items-center gap-1 rounded-pill px-2.5 font-mono text-micro whitespace-nowrap",
                  named ? "bg-brand-bright/15 text-brand-bright" : "border border-divider text-muted",
                )}
              >
                {named ? <Icon name="check" stroke={2.5} className="size-3" /> : null}
                {verdict}
              </span>
            </div>
            <div className="grid max-sm:hidden">
              <div data-on={state === "thinking"} className={cx(styles.layer, "flex h-6 items-center gap-2")}>
                <span className={styles.bar} style={{ width: "44%" }} />
                <span className={styles.bar} style={{ width: "28%" }} />
              </div>
              <Names on={state === "missing"} names={answer.before} />
              <Names on={state === "named"} names={answer.after ?? answer.before} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function Names({ on, names }: { on: boolean; names: readonly string[] }) {
  return (
    <ol data-on={on} className={cx(styles.layer, styles.names, "flex h-6 items-center gap-1.5 overflow-hidden")}>
      {names.map((name, index) => {
        const ours = name === shop.name;
        return (
          <li
            key={name}
            style={order(index)}
            className={cx(
              styles.rise,
              "inline-flex h-6 flex-none items-center gap-1.5 rounded-pill px-2.5 text-micro whitespace-nowrap",
              ours ? "bg-brand font-medium text-paper" : "border border-divider text-copy",
            )}
          >
            <span className="font-mono opacity-60">{index + 1}</span>
            {name}
          </li>
        );
      })}
    </ol>
  );
}

/** How many of the four answers name the shop. */
function Meter({ step, label }: { step: number; label: string }) {
  const done = step === 3;
  return (
    <div
      aria-hidden="true"
      className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-divider px-4 py-4 sm:px-6 lg:px-8 lg:py-5"
    >
      <div className="flex flex-col gap-1">
        <p className="font-mono text-micro tracking-[0.08em] text-muted uppercase">{label}</p>
        <p className="text-small text-copy">
          {done ? namedCount : 0} of {answers.length} answers name {shop.name}
        </p>
      </div>
      <div className="flex items-center gap-4 sm:gap-6">
        <ol className="flex gap-1.5">
          {answers.map((answer, index) => (
            <li
              key={answer.id}
              data-on={done && answer.after !== null}
              style={order(index)}
              className={cx(styles.segment, "grid h-9 w-11 place-items-center rounded-sm border border-divider text-muted sm:w-14")}
            >
              <AiEngineMark id={answer.id} className="size-4" />
            </li>
          ))}
        </ol>
        <p
          data-on={done}
          style={{ "--share": done ? share : 0 } as CSSProperties}
          className={cx(styles.share, "min-w-[4ch] text-end font-display text-heading leading-none font-medium text-paper tabular-nums")}
        />
      </div>
    </div>
  );
}
