"use client";

import { useEffect, useRef } from "react";
import { cx } from "@/lib/cx";

type HeroPlusProps = {
  /** Words the plus marks reveal, one per mark, in reading order and repeating. */
  words: readonly string[];
  className?: string;
};

// One plus every 112px, centred in the panel.
const GAP = 112;
// How far the pointer lights marks, and how close it must be to show a word.
const REACH = 170;
const LABEL = GAP * 0.72;
const ACCENT = "123,47,247";

type Mark = { x: number; y: number; level: number; target: number; word: string };

/**
 * A grid of faint plus marks behind the hero globe. Marks near the pointer
 * turn violet and grow, and the nearest one names a thing we build, in a small
 * mono label. It listens on its parent and draws only while something eases.
 */
export function HeroPlus({ words, className }: HeroPlusProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !host || !context) return;

    const font = `500 11px ${getComputedStyle(canvas).fontFamily}`;
    let width = 0;
    let height = 0;
    let marks: Mark[] = [];
    let mouseX = -1e4;
    let mouseY = -1e4;
    let hovering = false;
    const label: { mark: Mark | null; level: number } = { mark: null, level: 0 };
    let request = 0;

    function size() {
      if (!canvas || !context) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const columns = Math.ceil(width / GAP) + 1;
      const rows = Math.ceil(height / GAP) + 1;
      const left = (width - (columns - 1) * GAP) / 2;
      const top = (height - (rows - 1) * GAP) / 2;
      marks = [];
      let next = 0;
      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
          marks.push({ x: left + GAP * column, y: top + GAP * row, level: 0, target: 0, word: words[next++ % words.length] ?? "" });
        }
      }
    }

    function plus(x: number, y: number, arm: number) {
      if (!context) return;
      context.beginPath();
      context.moveTo(x - arm, y);
      context.lineTo(x + arm, y);
      context.moveTo(x, y - arm);
      context.lineTo(x, y + arm);
      context.stroke();
    }

    // Draws one frame and says whether anything is still easing.
    function draw() {
      if (!context) return false;
      context.clearRect(0, 0, width, height);
      let nearest: Mark | null = null;
      let best = Infinity;
      for (const mark of marks) {
        const distance = Math.hypot(mark.x - mouseX, mark.y - mouseY);
        mark.target = hovering && distance < REACH ? (1 - distance / REACH) ** 1.6 : 0;
        if (hovering && distance < best) {
          best = distance;
          nearest = mark;
        }
      }

      let easing = false;
      for (const mark of marks) {
        mark.level += (mark.target - mark.level) * 0.14;
        if (Math.abs(mark.target - mark.level) > 0.004) easing = true;
        else mark.level = mark.target;
        context.strokeStyle = "rgba(31,32,34,0.14)";
        context.lineWidth = 1.2;
        plus(mark.x, mark.y, 5.5);
        if (mark.level > 0.01) {
          context.strokeStyle = `rgba(${ACCENT},${(0.9 * mark.level).toFixed(3)})`;
          context.lineWidth = 1.6;
          plus(mark.x, mark.y, 5.5 + 2.5 * mark.level);
        }
      }

      // One label at a time: a showing label fades out before the next fades in.
      const focus = nearest && best < LABEL ? nearest : null;
      if (!(label.mark && label.mark !== focus && label.level > 0.02)) label.mark = focus ?? label.mark;
      const goal = label.mark && label.mark === focus ? 1 : 0;
      label.level += (goal - label.level) * 0.085;
      if (Math.abs(goal - label.level) > 0.004) easing = true;
      else label.level = goal;

      if (label.mark && label.level > 0.015) {
        const shown = 1 - (1 - label.level) ** 3;
        const text = label.mark.word.toUpperCase();
        context.font = font;
        context.textBaseline = "middle";
        const textWidth = context.measureText(text).width;
        let x = label.mark.x + 14;
        let y = label.mark.y - 14 + (1 - shown) * 10;
        if (x + textWidth > width - 16) x = label.mark.x - 14 - textWidth;
        if (y < 16) y = label.mark.y + 18;
        context.fillStyle = `rgba(255,255,255,${(0.9 * shown).toFixed(3)})`;
        context.fillRect(x - 5, y - 9, textWidth + 10, 18);
        context.fillStyle = `rgba(31,32,34,${shown.toFixed(3)})`;
        context.fillText(text, x, y);
      }
      if (label.level <= 0.015 && label.mark && label.mark !== focus) label.mark = null;
      return easing;
    }

    function loop() {
      request = draw() || hovering ? requestAnimationFrame(loop) : 0;
    }

    function wake() {
      if (!request) request = requestAnimationFrame(loop);
    }

    function onMove(event: MouseEvent) {
      if (!canvas) return;
      const box = canvas.getBoundingClientRect();
      mouseX = event.clientX - box.left;
      mouseY = event.clientY - box.top;
      hovering = true;
      wake();
    }

    function onLeave() {
      hovering = false;
      wake();
    }

    const resize = new ResizeObserver(() => {
      size();
      wake();
    });
    resize.observe(canvas);
    host.addEventListener("mousemove", onMove, { passive: true });
    host.addEventListener("mouseleave", onLeave, { passive: true });
    size();
    wake();

    return () => {
      cancelAnimationFrame(request);
      resize.disconnect();
      host.removeEventListener("mousemove", onMove);
      host.removeEventListener("mouseleave", onLeave);
    };
  }, [words]);

  return <canvas ref={ref} aria-hidden="true" className={cx("pointer-events-none absolute inset-0 z-1 size-full font-mono", className)} />;
}
