"use client";

import { aiEngines, AiEngineMark, type AiEngineId } from "@/components/brand/ai-engines";
import { Icon } from "@/components/ui/icon";
import type { IconName } from "@/content/types";
import { cx } from "@/lib/cx";
import { appear, Pill, ScreenFrame, StepBar, Tick, useSteps } from "./kit";

export const visibilitySteps = ["Ask every engine", "Share of answers", "Sources AI trusts", "Fixes to make"] as const;

// One made-up question for a made-up kitchen maker, and how each engine answered it.
const answers: readonly { id: AiEngineId; place?: number }[] = [
  { id: "chatgpt" },
  { id: "claude", place: 3 },
  { id: "gemini" },
  { id: "perplexity", place: 2 },
  { id: "google-ai" },
  { id: "meta-ai" },
  { id: "deepseek", place: 4 },
];

const share = [
  { label: "Brand A", value: 46 },
  { label: "Brand B", value: 31 },
  { label: "You", value: 22, you: true },
  { label: "Brand C", value: 12 },
] as const;

const sources: readonly { icon: IconName; label: string; cited: number; you: boolean }[] = [
  { icon: "globe", label: "City business directory", cited: 14, you: true },
  { icon: "star", label: "Home interiors review site", cited: 11, you: false },
  { icon: "chat", label: "Forum thread on kitchen costs", cited: 9, you: false },
  { icon: "document", label: "Brand A's buying guide", cited: 7, you: false },
];

const fixes = [
  { title: "Answer page: what a modular kitchen costs in Pune", status: "Published" },
  { title: "Your listing added to the city directory", status: "Published" },
  { title: "Opening hours fixed on your maps profile", status: "In review" },
  { title: "Comparison page: modular or carpenter-made", status: "Planned" },
] as const;

const fixTone = { Published: "ink", "In review": "brand", Planned: "line" } as const;

function engineName(id: AiEngineId) {
  return aiEngines.find((engine) => engine.id === id)?.name ?? id;
}

/** One of the four views; only the current one shows. */
function View({ on, children }: { on: boolean; children: React.ReactNode }) {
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

export function VisibilityScreen({ className }: { className?: string }) {
  const step = useSteps(4, { interval: 2600, hold: 4200 });
  return (
    <ScreenFrame
      className={className}
      title="AI visibility · sample business"
      description="A made-up kitchen maker in Pune tracks one buyer question across seven AI assistants. Three of the seven name the business. Brand A appears in 46 percent of answers and the business in 22 percent. The sources the answers cite most are a city directory, which lists the business, and a review site, a forum thread and a rival's buying guide, which do not. The fixes for the month are two published pages, one in review and one planned, each approved by the business first."
      bodyClassName="bg-paper"
    >
      <div className="flex h-full flex-col gap-3 p-4 pb-20">
        <div className="flex items-center gap-2 rounded-card border border-line bg-panel px-3 py-2 text-caption">
          <Icon name="search" className="size-4 flex-none text-slate" />
          <span className="min-w-0 flex-1 truncate">Who makes the best modular kitchens in Pune?</span>
          <Pill tone="ink">7 engines</Pill>
        </div>

        <div className="relative flex-1">
          <View on={step === 0}>
            <ul className="grid gap-1">
              {answers.map((answer, index) => (
                <li
                  key={answer.id}
                  className={cx(
                    "flex h-8 items-center gap-2.5 rounded-sm border border-line-soft px-2.5 text-caption",
                    appear(step === 0, "translate-x-2"),
                  )}
                  style={{ transitionDelay: `${index * 140}ms` }}
                >
                  <AiEngineMark id={answer.id} className="size-4 text-ink" />
                  <span className="min-w-0 flex-1 truncate">{engineName(answer.id)}</span>
                  {answer.place ? <Pill tone="ok">Names you #{answer.place}</Pill> : <Pill>Not named</Pill>}
                </li>
              ))}
            </ul>
          </View>

          <View on={step === 1}>
            <p className="flex items-center justify-between text-caption text-slate">
              Answers that name each brand
              <span className="font-mono text-micro uppercase">40 questions</span>
            </p>
            <ul className="mt-3 space-y-2.5">
              {share.map((item, index) => {
                const you = "you" in item;
                return (
                  <li key={item.label} className="grid grid-cols-[4.5rem_1fr_2.5rem] items-center gap-3 text-caption">
                    <span className={you ? "font-medium text-ink" : "text-slate"}>{item.label}</span>
                    <span className="h-2.5 overflow-hidden rounded-pill bg-panel-2">
                      <span
                        className={cx(
                          "block h-full origin-left rounded-pill transition-transform duration-700 ease-out motion-reduce:transition-none",
                          you ? "bg-brand" : "bg-line-strong",
                          step === 1 ? "scale-x-100" : "scale-x-0",
                        )}
                        style={{ width: `${item.value}%`, transitionDelay: `${index * 120}ms` }}
                      />
                    </span>
                    <span className="text-right font-mono text-micro">{item.value}%</span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-5 text-micro text-faint uppercase">By engine</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {answers.map((answer) => (
                <li
                  key={answer.id}
                  className={cx(
                    "relative grid size-8 place-items-center rounded-sm border",
                    answer.place ? "border-brand/40 bg-brand/5 text-ink" : "border-line text-faint",
                  )}
                >
                  <AiEngineMark id={answer.id} className="size-4" />
                  {answer.place ? <span className="absolute -top-1 -right-1 size-2 rounded-full bg-brand" /> : null}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center gap-2 rounded-card bg-brand/10 px-3 py-2.5 text-caption text-brand">
              <Icon name="eye" className="size-4 flex-none" /> Named by 3 of 7 engines
            </div>
          </View>

          <View on={step === 2}>
            <p className="text-caption text-slate">Sources the answers cite most</p>
            <ul className="mt-3 space-y-2">
              {sources.map((source, index) => (
                <li
                  key={source.label}
                  className={cx("flex items-center gap-2.5 rounded-sm border border-line px-3 py-2 text-caption", appear(step === 2))}
                  style={{ transitionDelay: `${index * 160}ms` }}
                >
                  <Icon name={source.icon} className="size-4 flex-none text-slate" />
                  <span className="min-w-0 flex-1 truncate">{source.label}</span>
                  <span className="hidden font-mono text-micro text-faint sm:inline">{source.cited} cites</span>
                  {source.you ? <Pill tone="ok">Lists you</Pill> : <Pill>Missing you</Pill>}
                </li>
              ))}
            </ul>
          </View>

          <View on={step === 3}>
            <p className="flex items-center justify-between gap-2 text-caption font-medium">
              Fixes this month <Pill tone="ink">You approve first</Pill>
            </p>
            <ul className="mt-3 space-y-2">
              {fixes.map((fix, index) => (
                <li
                  key={fix.title}
                  className={cx("flex items-center gap-2.5 rounded-sm bg-panel px-3 py-2 text-caption", appear(step === 3))}
                  style={{ transitionDelay: `${index * 160}ms` }}
                >
                  {fix.status === "Published" ? <Tick /> : <span className="size-5 flex-none rounded-full border border-line-strong" />}
                  <span className="min-w-0 flex-1 truncate">{fix.title}</span>
                  <Pill tone={fixTone[fix.status]}>{fix.status}</Pill>
                </li>
              ))}
            </ul>
          </View>
        </div>
      </div>
      <StepBar labels={visibilitySteps} step={step} />
    </ScreenFrame>
  );
}
