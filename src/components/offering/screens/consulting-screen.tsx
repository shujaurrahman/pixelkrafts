"use client";

import { Icon } from "@/components/ui/icon";
import type { IconName } from "@/content/types";
import { cx } from "@/lib/cx";
import { appear, Pill, ScreenFrame, StepBar, Tick, useSteps } from "./kit";

export const consultingSteps = ["Your questions", "We review", "Options", "Your plan"] as const;

const questions: readonly { icon: IconName; text: string }[] = [
  { icon: "users", text: "Should we build our own CRM or buy one?" },
  { icon: "bolt", text: "Will our app hold up in the festive rush?" },
  { icon: "spark", text: "Where would AI really save us time?" },
];

// The system as we found it: each part, and whether it needs work.
const parts: readonly { name: string; icon: IconName; flag?: string }[] = [
  { name: "Website", icon: "browser" },
  { name: "Mobile app", icon: "phone" },
  { name: "Server", icon: "cloud", flag: "One server, no backup" },
  { name: "Database", icon: "database", flag: "Slow order search" },
];

// Build or buy, scored out of three on each point.
const options = [
  { name: "Buy a ready-made CRM", scores: [3, 1, 2] },
  { name: "Connect what you have", scores: [3, 2, 3], pick: true },
  { name: "Build a custom CRM", scores: [1, 3, 2] },
] as const;
const criteria = ["Quick to start", "Fits how you sell", "Low running cost"] as const;

const plan = [
  { when: "Now", items: ["Add daily backups", "Move keys out of the code"] },
  { when: "Next", items: ["Connect the CRM to WhatsApp"] },
  { when: "Later", items: ["AI replies for order status"] },
] as const;

const layer = "absolute inset-0 flex flex-col gap-2.5 transition-opacity duration-(--duration-base)";

export function ConsultingScreen() {
  const step = useSteps(4, { interval: 2400, hold: 4400 });
  const shown = (index: number) => (step === index ? "opacity-100" : "pointer-events-none opacity-0");

  return (
    <ScreenFrame
      title="Kestrel Freight · tech review"
      description="A made-up freight company brings three questions: build or buy a CRM, whether its app will hold up in a rush, and where AI would save time. We review its website, app, server and database and flag two problems. We compare three options and recommend connecting the tools it already has. The review ends in a written plan of what to do now, next and later."
      bodyClassName="bg-panel"
    >
      <div className="flex h-full flex-col gap-3 p-4 pb-20">
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-small font-medium">
            <Icon name="compass" className="size-4 text-brand" /> Advisory notes
          </p>
          <Pill tone={step === 3 ? "ok" : "line"}>
            {step === 3 ? <Tick className="size-3.5" /> : null}
            {["3 questions", "Reviewing", "3 options", "Plan ready"][step]}
          </Pill>
        </div>

        <div className="relative flex-1">
          {/* 1. The questions the owner brings. */}
          <ul className={cx(layer, shown(0))}>
            {questions.map((question, index) => (
              <li
                key={question.text}
                className={cx("flex items-center gap-3 rounded-card border border-line bg-paper px-3.5 py-3 text-small", appear(step === 0))}
                style={{ transitionDelay: `${index * 350}ms` }}
              >
                <span className="grid size-8 flex-none place-items-center rounded-sm bg-panel-2 text-brand">
                  <Icon name={question.icon} className="size-4" />
                </span>
                {question.text}
              </li>
            ))}
          </ul>

          {/* 2. The system as it stands, with what needs work. */}
          <div className={cx(layer, shown(1))}>
            <ul className="grid grid-cols-2 gap-2">
              {parts.map((part, index) => (
                <li
                  key={part.name}
                  className={cx(
                    "rounded-card border bg-paper p-3 transition-colors duration-(--duration-base)",
                    part.flag && step === 1 ? "border-brand/40" : "border-line",
                    appear(step === 1),
                  )}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <p className="flex items-center justify-between text-caption font-medium">
                    <span className="flex items-center gap-2">
                      <Icon name={part.icon} className="size-4 text-slate" /> {part.name}
                    </span>
                    {part.flag ? (
                      <span className="grid size-5 place-items-center rounded-full bg-brand/10 font-mono text-micro text-brand">!</span>
                    ) : (
                      <Tick className="size-4" />
                    )}
                  </p>
                  <p className={cx("mt-1.5 text-micro", part.flag ? "text-brand" : "text-slate")}>{part.flag ?? "In good shape"}</p>
                </li>
              ))}
            </ul>
            <div className={cx("rounded-card border border-line bg-paper p-3", appear(step === 1))} style={{ transitionDelay: "900ms" }}>
              <p className="text-micro text-slate uppercase">What we checked</p>
              <p className="mt-1.5 text-caption">Code, hosting, security basics, costs and how the team works today.</p>
            </div>
          </div>

          {/* 3. Three ways to answer one question, side by side. */}
          <div className={cx(layer, shown(2))}>
            <p className="text-caption text-slate">CRM: build or buy?</p>
            <ul className="grid gap-2">
              {options.map((option, index) => {
                const pick = "pick" in option;
                return (
                  <li
                    key={option.name}
                    className={cx(
                      "rounded-card border bg-paper px-3 py-2.5",
                      pick ? "border-brand/50 ring-1 ring-brand/20" : "border-line",
                      appear(step === 2),
                    )}
                    style={{ transitionDelay: `${index * 250}ms` }}
                  >
                    <p className="flex items-center justify-between gap-2 text-caption font-medium">
                      {option.name}
                      {pick ? <Pill tone="brand">Our advice</Pill> : null}
                    </p>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {option.scores.map((score, at) => (
                        <span key={criteria[at]} className="text-micro text-slate">
                          <span className="block truncate">{criteria[at]}</span>
                          <span className="mt-1 flex gap-0.5">
                            {[0, 1, 2].map((dot) => (
                              <span
                                key={dot}
                                className={cx("h-1.5 flex-1 rounded-pill", dot < score ? (pick ? "bg-brand" : "bg-ink/70") : "bg-line")}
                              />
                            ))}
                          </span>
                        </span>
                      ))}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* 4. The written plan. */}
          <div className={cx(layer, shown(3))}>
            <ol className="grid flex-1 grid-cols-3 gap-2">
              {plan.map((column, index) => (
                <li
                  key={column.when}
                  className={cx("flex flex-col gap-2 rounded-card border border-line bg-paper p-2.5", appear(step === 3))}
                  style={{ transitionDelay: `${index * 250}ms` }}
                >
                  <p className={cx("font-mono text-micro uppercase", index === 0 ? "text-brand" : "text-slate")}>{column.when}</p>
                  {column.items.map((item) => (
                    <p key={item} className="rounded-sm bg-panel px-2 py-2 text-micro leading-4 text-ink">
                      {item}
                    </p>
                  ))}
                </li>
              ))}
            </ol>
            <p
              className={cx("flex items-center gap-2 rounded-card bg-ink px-3 py-2.5 text-caption text-paper", appear(step === 3))}
              style={{ transitionDelay: "800ms" }}
            >
              <Icon name="document" className="size-4" /> Written plan, ready to share with your team
            </p>
          </div>
        </div>
      </div>
      <StepBar labels={consultingSteps} step={step} />
    </ScreenFrame>
  );
}
