"use client";

import { useEffect, useRef } from "react";
import { cx } from "@/lib/cx";
import { REDUCED_MOTION } from "./use-media-query";

type DotFieldProps = {
  /** Size and place the field; it fills its positioned parent when left out. */
  className?: string;
  /**
   * A fade to soften the field's edges: "hero" for a home hero, "page" for a
   * page hero. Leave it out to fade with mask utilities in `className`.
   */
  mask?: "hero" | "page";
};

// The grid: one dot every 20px, with a column on the centre line.
const GAP = 20;
// How far the pointer reaches, in px, and how hard it pushes.
const REACH = 140;
const INK = [31, 32, 34] as const;
const ACCENT = [123, 47, 247] as const;

// Eight tones from still ink to moving violet, each with its own dot size.
const tones = Array.from({ length: 8 }, (_, index) => {
  const t = index / 7;
  const channel = (i: 0 | 1 | 2) => Math.round(INK[i] + (ACCENT[i] - INK[i]) * t * t * 0.85);
  return {
    style: `rgba(${channel(0)},${channel(1)},${channel(2)},${(0.16 + 0.4 * t).toFixed(3)})`,
    radius: 1.1 - 0.5 * t,
  };
});

const masks = {
  hero: "linear-gradient(180deg, transparent, #000 10%, #000 55%, transparent 80%)",
  page: "linear-gradient(180deg, transparent, #000 12%, #000 70%, transparent)",
} as const;

/**
 * A field of faint dots that ripple away from the pointer and settle back,
 * the dots that move turning violet and stretching into short strokes. It
 * listens on its parent, so content above it still stirs it. Before it
 * starts, and for readers who prefer reduced motion, the same grid is drawn
 * in CSS and stays still. The loop runs only while dots are moving.
 */
export function DotField({ className, mask }: DotFieldProps) {
  const fieldRef = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const field = fieldRef.current;
    const canvas = ref.current;
    const host = field?.parentElement;
    const context = canvas?.getContext("2d");
    if (!field || !canvas || !host || !context || window.matchMedia(REDUCED_MOTION).matches) return;

    let width = 0;
    let height = 0;
    let columns = 0;
    let rows = 0;
    let left = 0;
    let dx = new Float32Array(0);
    let dy = new Float32Array(0);
    let vx = new Float32Array(0);
    let vy = new Float32Array(0);
    let frame = 0;
    let lastX = 0;
    let lastY = 0;
    let inside = false;

    function size() {
      if (!canvas || !context) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      left = width / 2 - (Math.floor(width / 2 / GAP) + 1) * GAP;
      columns = Math.floor((width - left) / GAP) + 2;
      rows = Math.ceil((height - GAP / 2) / GAP) + 1;
      const count = columns * rows;
      dx = new Float32Array(count);
      dy = new Float32Array(count);
      vx = new Float32Array(count);
      vy = new Float32Array(count);
      draw();
    }

    function draw() {
      if (!context) return;
      context.clearRect(0, 0, width, height);
      const dots = tones.map(() => new Path2D());
      const strokes = tones.map(() => new Path2D());
      for (let row = 0; row < rows; row++) {
        const y0 = GAP / 2 + GAP * row;
        for (let column = 0; column < columns; column++) {
          const i = row * columns + column;
          const speed = Math.abs(vx[i]) + Math.abs(vy[i]);
          const tone = Math.round(7 * Math.min(1, 0.2 * speed + 0.03 * (Math.abs(dx[i]) + Math.abs(dy[i]))));
          const x = left + GAP * column + dx[i];
          const y = y0 + dy[i];
          if (speed > 0.8) {
            strokes[tone].moveTo(x - 2.2 * vx[i], y - 2.2 * vy[i]);
            strokes[tone].lineTo(x, y);
          } else {
            const radius = tones[tone].radius;
            dots[tone].moveTo(x + radius, y);
            dots[tone].arc(x, y, radius, 0, Math.PI * 2);
          }
        }
      }
      context.lineCap = "round";
      tones.forEach((tone, index) => {
        context.fillStyle = tone.style;
        context.fill(dots[index]);
        context.strokeStyle = tone.style;
        context.lineWidth = 2 * tone.radius;
        context.stroke(strokes[index]);
      });
    }

    // One step of a damped spring between each dot and its four neighbours.
    function step() {
      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
          const i = row * columns + column;
          const w = column > 0 ? i - 1 : i;
          const e = column < columns - 1 ? i + 1 : i;
          const n = row > 0 ? i - columns : i;
          const s = row < rows - 1 ? i + columns : i;
          vx[i] = (vx[i] + 0.13 * (dx[w] + dx[e] + dx[n] + dx[s] - 4 * dx[i]) - 0.016 * dx[i]) * 0.9;
          vy[i] = (vy[i] + 0.13 * (dy[w] + dy[e] + dy[n] + dy[s] - 4 * dy[i]) - 0.016 * dy[i]) * 0.9;
        }
      }
      let energy = 0;
      for (let i = 0; i < dx.length; i++) {
        dx[i] = Math.max(-30, Math.min(30, dx[i] + vx[i]));
        dy[i] = Math.max(-30, Math.min(30, dy[i] + vy[i]));
        energy = Math.max(energy, Math.abs(vx[i]) + Math.abs(vy[i]) + Math.abs(dx[i]) + Math.abs(dy[i]));
      }
      return energy;
    }

    function tick() {
      if (step() < 0.03) {
        dx.fill(0);
        dy.fill(0);
        vx.fill(0);
        vy.fill(0);
        draw();
        frame = 0;
        return;
      }
      draw();
      frame = requestAnimationFrame(tick);
    }

    // Push the dots near the pointer along its path and out from it.
    function push(x: number, y: number, moveX: number, moveY: number) {
      const ax = Math.max(-40, Math.min(40, moveX));
      const ay = Math.max(-40, Math.min(40, moveY));
      const strength = Math.hypot(ax, ay);
      const fromColumn = Math.max(0, Math.floor((x - REACH - left) / GAP));
      const toColumn = Math.min(columns - 1, Math.ceil((x + REACH - left) / GAP));
      const fromRow = Math.max(0, Math.floor((y - REACH - GAP / 2) / GAP));
      const toRow = Math.min(rows - 1, Math.ceil((y + REACH - GAP / 2) / GAP));
      for (let row = fromRow; row <= toRow; row++) {
        for (let column = fromColumn; column <= toColumn; column++) {
          const rx = left + GAP * column - x;
          const ry = GAP / 2 + GAP * row - y;
          const distance = Math.hypot(rx, ry);
          if (distance >= REACH) continue;
          const falloff = (1 - distance / REACH) ** 2;
          const out = distance > 0 ? (0.04 * strength * falloff) / distance : 0;
          const i = row * columns + column;
          vx[i] += 0.2 * ax * falloff + rx * out;
          vy[i] += 0.2 * ay * falloff + ry * out;
        }
      }
      if (!frame) frame = requestAnimationFrame(tick);
    }

    function onMove(event: PointerEvent) {
      if (!canvas) return;
      const box = canvas.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      if (inside) push(x, y, x - lastX, y - lastY);
      lastX = x;
      lastY = y;
      inside = true;
    }

    function onLeave() {
      inside = false;
    }

    size();
    field.dataset.live = "";
    const observer = new ResizeObserver(() => {
      if (canvas.clientWidth !== width || canvas.clientHeight !== height) size();
    });
    observer.observe(field);
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      delete field.dataset.live;
    };
  }, []);

  // The canvas fills a plain box, so the box can be placed with insets alone.
  return (
    <div
      ref={fieldRef}
      aria-hidden="true"
      className={cx(
        "pointer-events-none bg-[radial-gradient(circle,rgb(31_32_34/0.16)_1px,transparent_1.3px)] bg-size-[20px_20px] bg-top data-live:bg-none",
        className ?? "absolute inset-0 -z-10",
      )}
      style={mask ? { maskImage: masks[mask] } : undefined}
    >
      <canvas ref={ref} className="block size-full" />
    </div>
  );
}
