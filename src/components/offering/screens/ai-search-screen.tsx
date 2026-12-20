"use client";

import { Icon } from "@/components/ui/icon";
import { cx } from "@/lib/cx";
import { appear, barUntil, dimUntil, Pill, ScreenFrame, StepBar, Tick, Typing, useSteps } from "./kit";

const aiSearchSteps = ["A buyer asks AI", "You are missing", "We publish", "AI names you"] as const;

const before = ["Brand A", "Brand B", "Brand C"] as const;

const published = [
  "Answer page: the right school bag for each age",
  "FAQ and product facts in structured data",
  "Listings fixed on 6 trusted directories",
] as const;

export function AiSearchScreen({ className }: { className?: string }) {
  const step = useSteps(4, { interval: 2300, hold: 4200 });
  const cited = step === 3;
  return (
    <ScreenFrame
      className={className}
      title="AI answer"
      description="A buyer asks an AI assistant for the best school bags in Delhi. At first the answer names three competitors and not your business. We publish clear answer pages, structured facts and directory listings. Now the AI names your business first and links to your website."
      bodyClassName="bg-paper"
    >
      <div className="flex h-full flex-col gap-3 p-4 pb-20">
        <div className="ms-auto max-w-[80%] rounded-card rounded-tr-xs bg-panel-2 px-3.5 py-2.5 text-small">
          Who makes the best school bags in Delhi?
        </div>

        <div className="relative flex-1">
          {/* The answer before, and after, our work. */}
          <div className={cx("absolute inset-0", step === 2 ? "opacity-0" : "opacity-100", "transition-opacity duration-(--duration-base)")}>
            <p className="flex items-center gap-2 text-caption text-slate">
              <Icon name="spark" className="size-4 text-ink" />
              {step === 0 ? (
                <>
                  Thinking <Typing />
                </>
              ) : (
                "Here are the top picks:"
              )}
            </p>
            <ol className="mt-3 space-y-2">
              {(cited ? ["Satchel & Co.", ...before.slice(0, 2)] : before).map((name, index) => {
                const you = cited && index === 0;
                return (
                  <li
                    key={name}
                    className={cx(
                      "flex items-center gap-3 rounded-card border px-3 py-2.5 text-small transition-colors duration-(--duration-base)",
                      you ? "border-ok/40 bg-ok/5" : "border-line",
                    )}
                  >
                    <span className="font-mono text-micro text-slate">{index + 1}</span>
                    <span className="flex-1 font-medium">
                      <span className={barUntil(step >= 1)}>{name}</span>
                      {you ? <span className="ms-1.5 text-caption font-normal text-slate">(you)</span> : null}
                    </span>
                    {you ? (
                      <Pill tone="ok">
                        <Icon name="arrow-up-right" className="size-3" /> satchelco.in
                      </Pill>
                    ) : null}
                  </li>
                );
              })}
            </ol>
            <div className={cx("mt-3 flex items-center gap-2 rounded-card bg-brand/10 px-3 py-2.5 text-caption text-brand", step === 1 ? "opacity-100" : "hidden")}>
              <Icon name="eye" className="size-4" /> Your business is not mentioned
            </div>
            <div className={cx("mt-3 flex items-center gap-2 text-caption text-ok", cited ? appear(true) : "hidden")}>
              <Tick /> Named first, with a link to your site
            </div>
          </div>

          {/* What we publish in between. */}
          <div className={cx("absolute inset-0 rounded-card border border-line bg-panel p-4", step === 2 ? appear(true) : "pointer-events-none opacity-0")}>
            <p className="flex items-center justify-between text-caption font-medium">
              PixelKrafts publishes <Pill tone="ink">You approve first</Pill>
            </p>
            <ul className="mt-3 space-y-2">
              {published.map((item, index) => (
                <li
                  key={item}
                  className={cx("flex items-center gap-2.5 rounded-sm bg-paper px-3 py-2 text-caption", dimUntil(step === 2))}
                  style={{ transitionDelay: `${200 + index * 250}ms` }}
                >
                  <Tick /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <StepBar labels={aiSearchSteps} step={step} />
    </ScreenFrame>
  );
}
