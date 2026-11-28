"use client";

import { AiEngineMark, type AiEngineId } from "@/components/brand/ai-engines";
import { appear, Pill, Tick, Typing, useSteps } from "@/components/offering/screens/kit";
import { AppWindow } from "@/components/ui/app-window";
import { cx } from "@/lib/cx";

/*
 * The five screens beside the "How it works" cards, one per step, all for the
 * made-up shop in the AI answer demo above. Each walks its steps while its
 * card is on screen and rests on its finished state otherwise.
 */

const shop = { name: "Satchel & Co.", site: "satchelco.in" };

const body = "relative h-[19rem] overflow-hidden p-5 text-left text-small sm:h-[22rem] sm:p-6";

function Header({ title, detail }: { title: string; detail: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
      <p className="font-medium">{title}</p>
      <p className="text-caption text-slate">{detail}</p>
    </div>
  );
}

/* 1. Learn: sources read one by one, the fact count climbing. */

const sources = [
  { name: "Website pages", count: 24 },
  { name: "Product catalogue", count: 36 },
  { name: "Customer reviews", count: 112 },
  { name: "Google Business listing", count: 9 },
  { name: "Past questions on WhatsApp", count: 41 },
] as const;

function LearnScreen() {
  const step = useSteps(sources.length + 1, { interval: 1000, hold: 3400 });
  const learned = sources.slice(0, step).reduce((sum, source) => sum + source.count, 0);
  return (
    <div className={body}>
      <Header title="Business facts" detail={shop.site} />
      <p className="mt-4 flex items-baseline gap-2">
        <span className="font-display text-[2.5rem] leading-none tabular-nums">{learned}</span>
        <span className="text-caption text-slate">facts learned from {Math.min(step, sources.length)} of {sources.length} sources</span>
      </p>
      <ul className="mt-5 grid gap-1.5">
        {sources.map((source, index) => {
          const done = index < step;
          const reading = index === step;
          return (
            <li
              key={source.name}
              className={cx(
                "flex h-10 items-center justify-between gap-3 rounded-sm border px-3 transition-colors duration-(--duration-base)",
                reading ? "border-brand/30 bg-brand/5" : "border-line",
              )}
            >
              <span className={cx("truncate", done || reading ? "text-ink" : "text-faint")}>{source.name}</span>
              {done ? (
                <span className="flex items-center gap-2 text-caption text-slate tabular-nums">
                  {source.count}
                  <Tick className="size-4" />
                </span>
              ) : reading ? (
                <span className="flex items-center gap-2 text-caption text-brand">
                  Reading <Typing />
                </span>
              ) : (
                <span className="text-caption text-faint">Queued</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* 2. Ask: each AI tool asked in turn; none names the shop yet. */

const engines = ["ChatGPT", "Gemini", "Perplexity", "Claude", "AI Overviews"] as const;
// Column heads short enough for a phone.
const short = ["GPT", "Gemini", "Perpl.", "Claude", "Google"] as const;
const marks = ["chatgpt", "gemini", "perplexity", "claude", "google-ai"] as const satisfies readonly AiEngineId[];
const questions = [
  "Best school bags in Delhi?",
  "Light school bag for a 6-year-old?",
  "Waterproof bag for school?",
  "Where to buy school bags online?",
] as const;

function AskScreen() {
  const step = useSteps(engines.length + 1, { interval: 900, hold: 3400 });
  const asked = Math.min(step, engines.length);
  return (
    <div className={body}>
      <Header title="Questions buyers ask" detail={`${questions.length} questions · ${engines.length} AI tools`} />
      <div className="mt-4 grid grid-cols-5 items-center sm:grid-cols-[minmax(0,1fr)_repeat(5,3.25rem)] sm:gap-y-1">
        <span className="max-sm:hidden" />
        {engines.map((engine, index) => (
          <span
            key={engine}
            className={cx(
              "flex min-w-0 flex-col items-center gap-1 text-center text-[0.625rem] leading-tight transition-colors sm:text-micro",
              index < asked ? "text-ink" : "text-faint",
            )}
          >
            <AiEngineMark id={marks[index]} className="size-4" />
            <span className="max-w-full truncate sm:hidden">{short[index]}</span>
            <span className="hidden max-w-full truncate sm:inline">{engine}</span>
          </span>
        ))}
        {questions.map((question, index) => (
          <Row key={question} question={question} asked={asked} phone={index < 2} />
        ))}
      </div>
      <div className="absolute inset-x-5 bottom-5 flex items-center justify-between rounded-sm bg-panel px-4 py-3 sm:inset-x-6">
        <span className="truncate text-caption text-slate">
          <span className="sm:hidden">Answers naming you</span>
          <span className="max-sm:hidden">Answers that name {shop.name}</span>
        </span>
        <span className="shrink-0 font-display text-[1.25rem] whitespace-nowrap tabular-nums">
          0{" "}
          <span className="text-caption text-slate">
            of <span className="sm:hidden">{asked * 2}</span>
            <span className="max-sm:hidden">{asked * questions.length}</span>
          </span>
        </span>
      </div>
    </div>
  );
}

// Phones show the first two questions, each on its own line above its dots,
// so the total underneath stays clear of them.
function Row({ question, asked, phone }: { question: string; asked: number; phone: boolean }) {
  const hide = phone ? undefined : "max-sm:hidden";
  return (
    <>
      <span className={cx("col-span-5 truncate border-t border-line pt-2.5 pb-1.5 sm:col-span-1 sm:py-2.5 sm:pr-3", hide)}>{question}</span>
      {engines.map((engine, index) => (
        <span key={engine} className={cx("grid h-6 place-items-center sm:h-full sm:border-t sm:border-line", hide)}>
          <span
            className={cx(
              "size-3 rounded-full transition-all duration-(--duration-base)",
              index < asked ? "bg-line-strong" : "border border-dashed border-line-strong",
            )}
            title={index < asked ? "Not named" : "Not asked yet"}
          />
        </span>
      ))}
    </>
  );
}

/* 3. Gaps: who gets named instead, then the reasons. */

const named = [
  { name: "Bagwise", share: 70 },
  { name: "Trailpack", share: 55 },
  { name: "Kidcarry", share: 35 },
  { name: shop.name, share: 0, you: true },
] as const;
const reasons = ["No page answers these questions", "Product facts are missing", "Listings are out of date"] as const;

function GapsScreen() {
  const step = useSteps(reasons.length + 2, { interval: 1100, hold: 3600 });
  const grown = step >= 1;
  return (
    <div className={body}>
      <Header title="Who AI names instead of you" detail="Share of 20 answers" />
      <ul className="mt-4 grid gap-2.5">
        {named.map((row) => (
          <li key={row.name} className="grid grid-cols-[6.5rem_minmax(0,1fr)_2.5rem] items-center gap-3">
            <span className={cx("truncate", "you" in row ? "font-medium text-brand" : "text-copy")}>{row.name}</span>
            <span className="h-2.5 overflow-hidden rounded-pill bg-panel">
              <span
                className={cx(
                  "block h-full origin-left rounded-pill transition-transform duration-[900ms] ease-out motion-reduce:transition-none",
                  "you" in row ? "bg-brand" : "bg-ink/70",
                )}
                // Zero still shows as a sliver, so "you" reads as a row.
                style={{ width: `${Math.max(row.share, 2)}%`, transform: `scaleX(${grown ? 1 : 0})` }}
              />
            </span>
            <span className="text-right text-caption text-slate tabular-nums">{grown ? row.share : 0}%</span>
          </li>
        ))}
      </ul>
      <p className="mt-5 font-mono text-micro text-slate uppercase">Why you are missing</p>
      <ul className="mt-2 flex flex-wrap gap-1.5">
        {reasons.map((reason, index) => (
          <li key={reason} className={appear(step >= index + 2)}>
            <Pill tone="brand">{reason}</Pill>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* 4. Publish: each piece goes from draft, to your approval, to live. */

const pieces = [
  { kind: "Answer page", title: "Which school bag suits which age" },
  { kind: "Product facts", title: "Sizes, weights and prices for 36 bags" },
  { kind: "FAQ", title: "School bags for a 6-year-old" },
  { kind: "Listings", title: "Six trusted directories updated" },
] as const;
const states = [
  { label: "Draft", tone: "line" },
  { label: "Waiting for you", tone: "brand" },
  { label: "Live", tone: "ok" },
] as const;

function PublishScreen() {
  const step = useSteps(pieces.length + 2, { interval: 1000, hold: 3600 });
  return (
    <div className={body}>
      <Header title="Publishing queue" detail="You approve every item" />
      <ul className="mt-4 grid gap-2">
        {pieces.map((piece, index) => {
          const state = states[Math.max(0, Math.min(step - index, 2))];
          return (
            <li key={piece.title} className="flex min-w-0 items-center justify-between gap-3 rounded-sm border border-line px-3 py-2.5">
              <span className="min-w-0">
                <span className="block font-mono text-[0.625rem] text-slate uppercase">{piece.kind}</span>
                <span className="block truncate">{piece.title}</span>
              </span>
              <Pill tone={state.tone} className="shrink-0">
                {state.tone === "ok" ? <span aria-hidden="true" className="size-1.5 rounded-full bg-current" /> : null}
                {state.label}
              </Pill>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* 5. Track: answers that name the shop, month by month. */

const months = [0, 1, 3, 5, 7, 9] as const;

function TrackScreen() {
  const step = useSteps(months.length, { interval: 800, hold: 3800 });
  const shown = months.slice(0, step + 1);
  const x = (index: number) => 8 + (index / (months.length - 1)) * 284;
  const y = (value: number) => 112 - (value / 10) * 100;
  const line = shown.map((value, index) => `${index ? "L" : "M"}${x(index)} ${y(value)}`).join("");
  const area = `${line}L${x(shown.length - 1)} 116L${x(0)} 116Z`;
  return (
    <div className={body}>
      <Header title="Monthly report" detail={`Month ${step + 1} of 6`} />
      <div className="mt-4 flex items-end justify-between gap-4">
        <p>
          <span className="block text-caption text-slate">Answers that name {shop.name}</span>
          <span className="font-display text-[2.5rem] leading-none tabular-nums">
            {shown.at(-1)} <span className="text-small text-slate">of 20</span>
          </span>
        </p>
        <Pill tone="ok">+{shown.at(-1)} since month 1</Pill>
      </div>
      <svg viewBox="0 0 300 120" className="mt-4 h-auto w-full" aria-hidden="true">
        {[0, 1, 2].map((row) => (
          <line key={row} x1="0" x2="300" y1={12 + row * 50} y2={12 + row * 50} className="stroke-line" strokeDasharray="2 4" />
        ))}
        <path d={area} className="fill-brand/10" />
        <path d={line} fill="none" className="stroke-brand" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
        {shown.map((value, index) => (
          <circle key={index} cx={x(index)} cy={y(value)} r={index === shown.length - 1 ? 4.5 : 2.5} className="fill-brand stroke-paper" strokeWidth="2" />
        ))}
      </svg>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {engines.map((engine, index) => (
          <li key={engine} className={appear(step >= index + 1)}>
            <Pill>{engine}</Pill>
          </li>
        ))}
      </ul>
    </div>
  );
}

const screens = [LearnScreen, AskScreen, GapsScreen, PublishScreen, TrackScreen] as const;
const titles = ["Business facts", "AI answer check", "Gap map", "Publishing queue", "Monthly report"] as const;

/** The screen for one step, in an app window. */
export function PlaybookScreen({ index }: { index: number }) {
  const Screen = screens[index] ?? LearnScreen;
  return (
    <AppWindow title={`${shop.site} · ${titles[index] ?? ""}`} caption={false}>
      <div aria-hidden="true">
        <Screen />
      </div>
    </AppWindow>
  );
}
