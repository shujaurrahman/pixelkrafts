"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { usePlayState } from "@/components/motion/play-gate";
import { Tick, Typing } from "@/components/offering/screens/kit";
import { Icon } from "@/components/ui/icon";
import { Illustrative } from "@/components/ui/illustrative";
import type { IconName } from "@/content/types";
import { cx } from "@/lib/cx";

type Moment = { time: string; title: string; sample: string };

export type Business = {
  id: string;
  name: string;
  chat: Moment & { icon: IconName; reply?: string };
  day: { heading: string; done: readonly Moment[] };
  /** Rendered on the server: its photo, the products its day runs on, and its line with a link. */
  photo: ReactNode;
  products: ReactNode;
  about: ReactNode;
};

// A day plays in beats: the question, the reply, then one tick for each of three jobs.
const LAST = 4;
const BEAT = 1300;
const HOLD = 3200;

type Stage = {
  open: number;
  /** The business shown before, whose photo stays beneath while the new one fades in. */
  from: number;
  /** null until the day first plays: everything is done, so the stage reads whole without JavaScript. */
  beat: number | null;
};

/**
 * The names, the chosen business in a photo, and its day beside it: a question answered
 * and three more jobs ticked off. It moves on to the next business by itself until
 * someone picks one.
 */
export function AutomationStage({ label, businesses }: { label: string; businesses: readonly Business[] }) {
  const play = usePlayState();
  const id = useId();
  const tabs = useRef<HTMLDivElement>(null);
  const [{ open, from, beat }, setStage] = useState<Stage>({ open: 0, from: 0, beat: null });
  const step = play === "done" || beat === null ? LAST : beat;
  const next = (open + 1) % businesses.length;

  useEffect(() => {
    if (play !== "running") return;
    const timer = window.setTimeout(
      () => setStage(beat === LAST ? { open: next, from: open, beat: 0 } : { open, from, beat: beat === null ? 0 : beat + 1 }),
      beat === LAST ? HOLD : BEAT,
    );
    return () => window.clearTimeout(timer);
  }, [play, open, from, next, beat]);

  // On a phone the names are one row that scrolls sideways; keep the chosen one in the middle of it.
  useEffect(() => {
    const row = tabs.current;
    const tab = row?.children[open];
    if (!row || !(tab instanceof HTMLElement)) return;
    row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2 });
  }, [open]);

  function choose(index: number) {
    setStage({ open: index, from: open, beat: null });
  }

  function onKeyDown(event: KeyboardEvent) {
    const target = {
      ArrowDown: next,
      ArrowRight: next,
      ArrowUp: (open - 1 + businesses.length) % businesses.length,
      ArrowLeft: (open - 1 + businesses.length) % businesses.length,
      Home: 0,
      End: businesses.length - 1,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    choose(target);
    (tabs.current?.children[target] as HTMLElement | undefined)?.focus({ preventScroll: true });
  }

  return (
    <div className="relative">
      {/* A row of pills that scrolls sideways, then on wide screens a list inside the card. */}
      <div
        ref={tabs}
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className={cx(
          "relative scroll-smooth max-xl:-mx-gutter max-xl:mb-4 max-xl:flex max-xl:gap-2 max-xl:overflow-x-auto max-xl:px-gutter max-xl:py-1 max-xl:[scrollbar-width:none] max-xl:[&::-webkit-scrollbar]:hidden",
          "xl:absolute xl:top-8 xl:left-10 xl:z-10 xl:w-[25%]",
        )}
      >
        {businesses.map((business, index) => (
          <button
            key={business.id}
            type="button"
            role="tab"
            id={`${id}-tab-${business.id}`}
            aria-controls={`${id}-panel-${business.id}`}
            aria-selected={index === open}
            tabIndex={index === open ? 0 : -1}
            onClick={() => choose(index)}
            className={cx(
              "relative cursor-pointer transition-colors duration-(--duration-base)",
              "max-xl:inline-flex max-xl:min-h-hit max-xl:flex-none max-xl:items-center max-xl:rounded-pill max-xl:bg-wash max-xl:px-5 max-xl:text-small max-xl:font-medium max-xl:aria-selected:bg-ink max-xl:aria-selected:text-paper",
              "xl:block xl:min-h-13 xl:w-full xl:text-left xl:font-display xl:text-title xl:text-paper/65 xl:outline-paper xl:hover:text-paper xl:aria-selected:text-paper",
            )}
          >
            {business.name}
            {/* A hairline under each name; the chosen one's fills as its day plays. */}
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-paper/15 max-xl:hidden">
              <span
                className="absolute inset-x-0 -top-px h-0.5 origin-left bg-brand-bright transition-[scale] ease-linear"
                style={{
                  scale: index === open ? `${(step + 1) / (LAST + 1)} 1` : "0 1",
                  transitionDuration: index !== open ? "0ms" : `${step === LAST ? HOLD : BEAT}ms`,
                }}
              />
            </span>
          </button>
        ))}
      </div>

      <div className="tone-ink relative isolate grid overflow-hidden rounded-[1rem] md:rounded-[1.25rem] xl:min-h-[41rem]">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -z-10 h-64 overflow-hidden md:inset-y-0 md:right-auto md:h-auto md:w-[42%] xl:left-[30%] xl:w-[36%]"
        >
          {businesses.map((business, index) =>
            // The next photo is already here, unseen, so it is ready when its turn comes.
            index === open || index === from || index === next ? (
              <div
                key={business.id}
                className={cx(
                  "absolute inset-0",
                  index === open
                    ? "z-1 duration-1000 ease-out motion-safe:transition-[opacity,scale] motion-safe:starting:scale-106 motion-safe:starting:opacity-0"
                    : index !== from && "scale-106 opacity-0",
                )}
              >
                {business.photo}
              </div>
            ) : null,
          )}
        </div>

        {/* Every day is laid out in the same place, so the stage never changes height. */}
        {businesses.map((business, index) => (
          <div
            key={business.id}
            role="tabpanel"
            id={`${id}-panel-${business.id}`}
            aria-labelledby={`${id}-tab-${business.id}`}
            className={cx(
              "flex flex-col gap-6 p-4 pt-46 [grid-area:1/1] md:ml-[42%] md:justify-center md:p-8 xl:ml-[66%] xl:p-10",
              index === open ? "duration-(--duration-slow) ease-out motion-safe:transition-[opacity,translate]" : "invisible translate-y-4 opacity-0",
            )}
          >
            <Day business={business} step={index === open ? step : LAST} />
            <div className="xl:absolute xl:bottom-8 xl:left-10 xl:w-[25%]">{business.about}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** A question and its reply, then the rest of the day on a white card. All three overlap the photo's edge. */
function Day({ business: { chat, day, products }, step }: { business: Business; step: number }) {
  return (
    <div className="grid gap-3 md:-ml-20 xl:-ml-28">
      <div className="tone-paper flex items-center gap-3.5 justify-self-start rounded-2xl rounded-bl-sm py-3 pr-5 pl-3 shadow-float">
        <span className="grid size-10 flex-none place-items-center rounded-full bg-brand/10 text-brand">
          <Icon name={chat.icon} className="size-5" />
        </span>
        <p>
          <span className="block text-caption text-muted">
            <span className="font-mono">{chat.time}</span> · {chat.title}
          </span>
          <span className="block font-medium">{chat.sample}</span>
        </p>
      </div>
      <p className="relative justify-self-end rounded-2xl rounded-br-sm bg-brand px-5 py-3.5 font-medium text-paper shadow-float">
        <span className={step < 1 ? "invisible" : undefined}>{chat.reply}</span>
        {step < 1 ? <Typing className="absolute inset-0 justify-center" /> : null}
      </p>

      <div className="tone-paper mt-2 rounded-2xl p-5 shadow-float sm:p-6">
        <p className="font-display text-title text-balance">{day.heading}</p>
        <Illustrative />
        <ul className="mt-3 divide-y divide-divider">
          {day.done.map((job, index) => {
            const done = step >= index + 2;
            return (
              <li key={job.time} className="flex items-center gap-3.5 py-3 last:pb-0">
                <Tick done={done} className="duration-(--duration-slow) ease-out motion-safe:transition-[scale] motion-safe:starting:scale-0" />
                <span className="min-w-0 flex-1">
                  <span className={cx("block text-small font-medium transition-colors duration-(--duration-slow)", !done && "text-muted")}>
                    {job.title}
                  </span>
                  <span className="block text-caption text-muted">{job.sample}</span>
                </span>
                <span className="font-mono text-caption text-muted">{job.time}</span>
              </li>
            );
          })}
        </ul>
        <div className="mt-5 border-t border-divider pt-4 max-md:hidden">{products}</div>
      </div>
    </div>
  );
}
