"use client";

import { useEffect, useRef } from "react";
import { REDUCED_MOTION } from "./use-media-query";

type CountUpProps = {
  /** The figure as it reads, such as "100+", "1,043" or "4.8"; anything around the number stays put. */
  value: string;
  className?: string;
};

const NUMBER = /\d[\d,]*(?:\.\d+)?/;
const DURATION = 1800;

/**
 * A figure that counts up from 1 once most of it is in view, easing out over
 * 1.8 seconds, as Antino's numbers do. The server prints the final figure, so
 * it reads right before scripts load, and screen readers always hear the
 * final figure. Figures of 1 or less, and readers who prefer reduced motion,
 * see it still.
 */
export function CountUp({ value, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    const text = node?.firstChild;
    const match = NUMBER.exec(value);
    if (!node || !text || !match || window.matchMedia(REDUCED_MOTION).matches) return;
    const digits = match[0];
    const target = Number(digits.replaceAll(",", ""));
    if (!(target > 1)) return;

    const decimals = digits.split(".")[1]?.length ?? 0;
    const grouped = digits.includes(",");
    const before = value.slice(0, match.index);
    const after = value.slice(match.index + digits.length);
    const show = (figure: number) => {
      const rounded = decimals ? figure.toFixed(decimals) : String(Math.round(figure));
      text.nodeValue = before + (grouped ? Number(rounded).toLocaleString("en-US", { minimumFractionDigits: decimals }) : rounded) + after;
    };

    // Start from 1 out of sight, so the figure never jumps back as it scrolls in.
    show(1);
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / DURATION);
          show(1 + (target - 1) * (1 - (1 - t) ** 3));
          if (t < 1) frame = requestAnimationFrame(tick);
          else text.nodeValue = value;
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      text.nodeValue = value;
    };
  }, [value]);

  return (
    <span className={className}>
      <span ref={ref} aria-hidden="true">
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
