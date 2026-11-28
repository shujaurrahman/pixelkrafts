import type { ReactNode } from "react";
import { PlayGate } from "@/components/motion/play-gate";
import { cx } from "@/lib/cx";
import styles from "./ai-search.module.css";

type Service = { title: string; body: string };

/**
 * What the AI search service does, as six cards on the ink band, each with
 * a small picture of the work that loops while the grid is on screen. The
 * pictures use sample names and carry no numbers, so they claim nothing.
 */
export function AiSearchServices({ items }: { items: readonly Service[] }) {
  return (
    <PlayGate threshold={0.15}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <li key={item.title} className="ink-raised group flex flex-col overflow-hidden transition-colors duration-300 hover:border-[rgb(250_250_249/0.28)]">
            <div aria-hidden="true" className="relative h-44 overflow-hidden border-b border-divider bg-[rgb(255_255_255/0.025)] p-5">
              {visuals[index] ?? null}
            </div>
            <div className="flex flex-col gap-2 p-6">
              <span className="font-mono text-micro text-accent">{String(index + 1).padStart(2, "0")}</span>
              <h4 className="font-display text-title leading-[1.25]">{item.title}</h4>
              <p className="text-small text-copy">{item.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </PlayGate>
  );
}

// Delays for a loop, in seconds, as an inline style.
function delay(seconds: number) {
  return { animationDelay: `${seconds}s` };
}

const engines = ["GPT", "GEM", "PPLX", "CLDE", "AIO"] as const;
const questions = [
  { text: "School bags in Delhi?", named: [false, false, true, false, false] },
  { text: "Bag for a 6-year-old?", named: [true, false, false, false, true] },
  { text: "Waterproof bags?", named: [false, false, false, false, false] },
] as const;

/** 01: questions down the side, AI tools across the top, a dot where you are named. */
function CheckGrid() {
  return (
    <div className="grid h-full grid-cols-[minmax(0,1fr)_repeat(5,1.5rem)] content-center items-center gap-x-1 gap-y-2.5 text-micro sm:grid-cols-[minmax(0,1fr)_repeat(5,1.75rem)] sm:gap-x-1.5">
      <span className="font-mono text-muted uppercase">Question</span>
      {engines.map((engine) => (
        <span key={engine} className="text-center font-mono text-[0.5625rem] tracking-normal text-muted">
          {engine}
        </span>
      ))}
      {questions.map((question, row) => (
        <Row key={question.text} text={question.text}>
          {question.named.map((named, column) => (
            <span key={engines[column]} className="grid h-6 place-items-center rounded-xs bg-[rgb(255_255_255/0.05)]">
              <span
                className={cx(
                  "size-2.5 rounded-full",
                  named ? "bg-brand-bright shadow-[0_0_10px_rgb(167_139_250/0.8)]" : "border border-[rgb(250_250_249/0.25)]",
                  styles.pop,
                )}
                style={delay(0.15 + (row * engines.length + column) * 0.09)}
              />
            </span>
          ))}
        </Row>
      ))}
    </div>
  );
}

function Row({ text, children }: { text: string; children: ReactNode }) {
  return (
    <>
      <span className="truncate text-caption text-copy sm:text-small">{text}</span>
      {children}
    </>
  );
}

const names = [
  { name: "Bagwise", width: 88 },
  { name: "Trailpack", width: 64 },
  { name: "Kidcarry", width: 46 },
  { name: "You", width: 12, you: true },
] as const;

/** 02: who AI names today, as bars, with you at the bottom. */
function GapBars() {
  return (
    <div className="flex h-full flex-col justify-center gap-2.5">
      <span className="font-mono text-micro text-muted uppercase">Who AI names today</span>
      {names.map((item, index) => (
        <div key={item.name} className="grid grid-cols-[4.5rem_1fr] items-center gap-3">
          <span className={cx("text-small", "you" in item ? "font-medium text-paper" : "text-copy")}>{item.name}</span>
          <span className="h-2.5 rounded-pill bg-[rgb(255_255_255/0.05)]">
            <span
              className={cx(
                "block h-full rounded-pill",
                "you" in item ? "bg-brand-bright" : "bg-[rgb(250_250_249/0.32)]",
                styles.grow,
              )}
              style={{ width: `${item.width}%`, ...delay(0.2 + index * 0.18) }}
            />
          </span>
        </div>
      ))}
    </div>
  );
}

/** 03: an answer page, its questions and answers writing themselves in. */
function AnswerPage() {
  return (
    <div className="mx-auto flex h-[calc(100%+1.25rem)] max-w-[19rem] flex-col gap-2.5 rounded-t-card bg-paper p-4 text-ink shadow-[0_20px_40px_-20px_rgb(0_0_0/0.6)]">
      <span className="font-display text-small leading-tight font-medium">Which school bag suits which age?</span>
      {[
        [90, 70],
        [84, 58],
      ].map((lines, block) => (
        <div key={block} className="flex flex-col gap-1.5">
          <span className="flex items-center gap-1.5">
            <span className="rounded-xs bg-brand-soft px-1.5 font-mono text-[0.5625rem] font-medium text-brand">Q</span>
            <span className={cx("h-2 rounded-pill bg-line-strong", styles.grow)} style={{ width: "62%", ...delay(0.2 + block * 0.9) }} />
          </span>
          {lines.map((width, line) => (
            <span
              key={width}
              className={cx("ms-6 h-1.5 rounded-pill bg-line", styles.grow)}
              style={{ width: `${width}%`, ...delay(0.45 + block * 0.9 + line * 0.2) }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

const code = [
  { text: '{ "@type": "FAQPage",', tone: "text-paper" },
  { text: '  "name": "School bags by age",', tone: "text-copy" },
  { text: '  "mainEntity": [ … ] }', tone: "text-copy" },
  { text: "# /llms.txt", tone: "text-accent" },
  { text: "> Satchel & Co. makes school bags", tone: "text-copy" },
] as const;

/** 04: structured data and llms.txt, line by line. */
function Structured() {
  return (
    <div className="flex h-full flex-col justify-center gap-1 font-mono text-micro leading-relaxed">
      {code.map((line, index) => (
        <span key={line.text} className={cx("truncate", line.tone, styles.rise)} style={delay(0.15 + index * 0.35)}>
          {line.text}
          {index === code.length - 1 ? (
            <span className={cx("ms-0.5 inline-block h-3 w-1.5 translate-y-0.5 bg-brand-bright", styles.caret)} />
          ) : null}
        </span>
      ))}
    </div>
  );
}

const listings = ["Maps listing", "Business directory", "Review site"] as const;

/** 05: listings elsewhere, each turning from out of date to fixed. */
function Listings() {
  return (
    <div className="flex h-full flex-col justify-center gap-2">
      {listings.map((listing, index) => (
        <div key={listing} className="flex items-center gap-3 rounded-sm bg-[rgb(255_255_255/0.05)] px-3 py-2">
          <span className="size-6 flex-none rounded-xs bg-[rgb(255_255_255/0.08)]" />
          <span className="flex-1 text-small text-copy">{listing}</span>
          <span className="relative grid">
            <span
              className={cx("col-start-1 row-start-1 rounded-pill border border-[rgb(250_250_249/0.25)] px-2 py-0.5 text-micro text-muted opacity-0", styles.before)}
              style={delay(index * 0.35)}
            >
              Out of date
            </span>
            <span
              className={cx("col-start-1 row-start-1 justify-self-end rounded-pill bg-brand-bright/20 px-2 py-0.5 text-micro font-medium text-brand-bright", styles.after)}
              style={delay(index * 0.35)}
            >
              Fixed
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}

/** 06: a line of named questions that climbs month by month. */
function Tracking() {
  return (
    <div className="flex h-full flex-col gap-2">
      <span className="font-mono text-micro text-muted uppercase">Questions that name you</span>
      <svg viewBox="0 0 400 100" className="w-full flex-1 overflow-visible" preserveAspectRatio="none">
        {[25, 50, 75].map((y) => (
          <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="rgb(250 250 249 / 0.08)" strokeDasharray="3 5" vectorEffect="non-scaling-stroke" />
        ))}
        <path
          d="M0 92 C 55 90, 80 84, 135 78 S 215 70, 270 52 S 350 26, 400 12"
          fill="none"
          stroke="var(--color-brand-bright)"
          strokeWidth="2.5"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1 1"
          className={styles.draw}
        />
      </svg>
      <div className="flex justify-between font-mono text-[0.5625rem] text-muted uppercase">
        {["M1", "M2", "M3", "M4", "M5", "M6"].map((month) => (
          <span key={month}>{month}</span>
        ))}
      </div>
    </div>
  );
}

const visuals = [
  <CheckGrid key="check" />,
  <GapBars key="gaps" />,
  <AnswerPage key="page" />,
  <Structured key="code" />,
  <Listings key="listings" />,
  <Tracking key="tracking" />,
];
