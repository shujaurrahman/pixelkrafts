"use client";

import { useId, useState } from "react";
import { PlayGate, usePlayState } from "@/components/motion/play-gate";
import { cx } from "@/lib/cx";
import styles from "./stack-layers.module.css";

type Layer = { title: string; tags: readonly string[] };

// One isometric plane, drawn at the top; the others sit 104 units lower each.
const plane = "372,0 940,187 592,402 0,187";
const step = 104;

/**
 * The stack as stacked planes, after Antino's: the open layer's plane fills
 * with the violet gradient and every plane bobs a little out of step. A line
 * under the open layer fills over six seconds, then the next layer opens.
 * The line pauses on hover or focus, runs only while on screen, and stops
 * for good once someone picks a layer or prefers reduced motion.
 */
export function StackLayers({ layers }: { layers: readonly Layer[] }) {
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false);
  const id = useId();
  const gradient = `${id}-on`;

  function pick(index: number) {
    setActive(index);
    setPicked(true);
  }

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-[clamp(2.5rem,7vw,7rem)]">
      <svg
        viewBox={`-4 -4 948 ${402 + step * (layers.length - 1) + 8}`}
        aria-hidden="true"
        className="mx-auto h-auto w-full max-w-[26rem] overflow-visible lg:max-w-[35rem]"
      >
        <defs>
          <linearGradient id={gradient} gradientUnits="userSpaceOnUse" x1="0" y1="187" x2="940" y2="187">
            <stop offset="0" stopColor="#c4a5ff" />
            <stop offset="0.25" stopColor="#7b2ff7" />
            <stop offset="0.62" stopColor="#6a2ff0" />
            <stop offset="1" stopColor="#2a0f6b" />
          </linearGradient>
        </defs>
        {/* Drawn from the bottom up, so each plane covers the one beneath. */}
        {layers
          .map((layer, index) => ({ layer, index }))
          .toReversed()
          .map(({ layer, index }) => (
            <g
              key={layer.title}
              transform={`translate(0 ${index * step})`}
              className={cx(styles.plane, index === active && styles.on)}
              onClick={() => pick(index)}
            >
              <g className={styles.bob} style={{ animationDelay: `${index * 0.22}s` }}>
                <polygon points={plane} style={index === active ? { fill: `url(#${gradient})` } : undefined} />
                <text x="140" y="224" transform="rotate(20 140 224)">
                  {layer.title}
                </text>
              </g>
            </g>
          ))}
      </svg>

      <PlayGate threshold={0.4}>
        <Accordion
          id={id}
          layers={layers}
          active={active}
          auto={!picked}
          onPick={pick}
          onNext={() => setActive((active + 1) % layers.length)}
        />
      </PlayGate>
    </div>
  );
}

type AccordionProps = {
  id: string;
  layers: readonly Layer[];
  active: number;
  /** False once someone has picked a layer themselves. */
  auto: boolean;
  onPick: (index: number) => void;
  onNext: () => void;
};

function Accordion({ id, layers, active, auto, onPick, onNext }: AccordionProps) {
  // The gate turns "done" on any click, key or focus inside, and under reduced motion.
  const play = usePlayState();
  const advancing = auto && play !== "done";

  return (
    <div className={cx(styles.accordion, "border-t border-line")}>
      {layers.map((layer, index) => {
        const open = index === active;
        const panel = `${id}-panel-${index}`;
        return (
          <div key={layer.title} className="relative border-b border-line">
            <h3>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={panel}
                onClick={() => onPick(index)}
                className={cx(
                  "flex w-full cursor-pointer items-center gap-4 py-6 text-start transition-colors duration-200",
                  open ? "text-ink" : "text-slate hover:text-ink",
                )}
              >
                <span className="flex-auto font-display text-[clamp(1.375rem,1.8vw,1.625rem)] leading-[1.2] tracking-[-0.015em]">
                  {layer.title}
                </span>
                <span aria-hidden="true" className={cx("relative size-[18px] flex-none", open && "invisible")}>
                  <span className="absolute top-1/2 left-0 h-[1.5px] w-full -translate-y-1/2 bg-current" />
                  <span className="absolute top-1/2 left-0 h-[1.5px] w-full -translate-y-1/2 rotate-90 bg-current" />
                </span>
              </button>
            </h3>
            <div id={panel} role="region" aria-label={layer.title} hidden={!open} className="pb-7">
              <ul aria-label={`${layer.title}: what we use`} className="flex flex-wrap gap-2.5">
                {layer.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-pill border border-line-strong px-4 py-1 text-body leading-[1.6] text-copy"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
            {open && advancing ? (
              <span key={active} aria-hidden="true" className={styles.progress} onAnimationEnd={onNext} />
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
