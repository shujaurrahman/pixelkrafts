"use client";

import type { CSSProperties } from "react";
import { useSteps } from "@/components/offering/screens/kit";
import { Icon } from "@/components/ui/icon";
import type { ProductDetail } from "@/content/products/detail-types";
import { cx } from "@/lib/cx";

type HowStepsProps = { steps: ProductDetail["how"] };

/**
 * How the product works, as a line of steps that light up in turn, after the
 * step strip under Cintra's hero. A violet line fills from one step to the
 * next. Before it plays, and for readers who prefer less motion, every step
 * is lit. Across on wide screens, down the page on a phone.
 */
export function HowSteps({ steps }: HowStepsProps) {
  const step = useSteps(steps.length, { interval: 1700, hold: 3600 });
  const share = steps.length > 1 ? step / (steps.length - 1) : 1;

  return (
    <ol
      className="relative grid gap-0 lg:grid-flow-col lg:auto-cols-fr lg:gap-4"
      style={{ "--share": share } as CSSProperties}
    >
      {/* The rail and its violet fill: across from lg, down below it. */}
      <span aria-hidden="true" className="absolute top-6 bottom-6 left-6 w-px bg-line lg:top-6 lg:right-[calc(100%/var(--n)/2)] lg:bottom-auto lg:left-[calc(100%/var(--n)/2)] lg:h-px lg:w-auto" style={{ "--n": steps.length } as CSSProperties} />
      <span
        aria-hidden="true"
        className={cx(
          "absolute top-6 left-6 w-px origin-top bg-brand transition-transform duration-[1200ms] ease-out motion-reduce:transition-none",
          "bottom-6 scale-y-(--share) lg:right-[calc(100%/var(--n)/2)] lg:bottom-auto lg:left-[calc(100%/var(--n)/2)] lg:h-px lg:w-auto lg:origin-left lg:scale-x-(--share) lg:scale-y-100",
        )}
        style={{ "--n": steps.length } as CSSProperties}
      />
      {steps.map((item, index) => {
        const on = index <= step;
        const now = index === step;
        return (
          <li key={item.title} className="relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-5 pb-6 last:pb-0 sm:pb-8 lg:flex lg:flex-col lg:items-center lg:pb-0 lg:text-center">
            <span
              className={cx(
                "relative z-1 grid size-12 place-items-center rounded-full ring-8 ring-paper transition-colors duration-500 motion-reduce:transition-none",
                on ? "bg-brand text-paper" : "border border-line bg-paper text-faint",
              )}
            >
              {now ? <span aria-hidden="true" className="absolute inset-0 rounded-full border border-brand-vivid opacity-0 animate-ring" /> : null}
              <Icon name={item.icon} className="size-5" />
            </span>
            <div className="pt-1 lg:mt-5 lg:pt-0">
              <p className={cx("font-mono text-micro uppercase transition-colors duration-500", on ? "text-brand" : "text-faint")}>
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-1.5 font-display text-title text-balance">{item.title}</h3>
              <p className="mt-1.5 text-small text-pretty text-copy lg:mx-auto lg:max-w-[16rem]">{item.body}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
