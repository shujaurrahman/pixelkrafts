"use client";

import { useEffect, useRef } from "react";
import { REDUCED_MOTION } from "@/components/motion/use-media-query";
import { cx } from "@/lib/cx";
import styles from "./hero.module.css";

type HeroGlobeProps = {
  /** Up to six short names, pinned round the globe; one shows at a time. */
  tags: readonly string[];
  /** Spin speed: 1 for a standalone globe, 0.5 for the calmer home hero. */
  speed?: number;
  className?: string;
};

const ACCENT = "123,47,247";
const INK = "18,17,16";
const COUNT = 900;
// Where each tag sits on the globe, in degrees, spread so one is always near the front.
const pins = [
  { lat: 16, lon: 0 },
  { lat: -14, lon: 62 },
  { lat: 38, lon: 124 },
  { lat: -32, lon: 186 },
  { lat: 6, lon: 248 },
  { lat: -44, lon: 310 },
] as const;

/**
 * A dotted globe that turns, with a few dots in violet. The pointer tilts it
 * and speeds or slows the spin. Pinned points take turns to light up with a
 * pulsing ring and a label; hovering near one picks it. It draws only while
 * on screen in a visible tab, and readers who prefer reduced motion see one
 * still frame with one label showing.
 */
export function HeroGlobe({ tags, speed = 1, className }: HeroGlobeProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tagRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const shown = tags.slice(0, pins.length);

  useEffect(() => {
    const panel = panelRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!panel || !canvas || !context) return;

    const ratio = Math.min(2, window.devicePixelRatio || 1);
    const cruise = 0.0045 * speed;
    let width = 0;
    let height = 0;
    let cx = 0;
    let cy = 0;
    let radius = 0;

    function size() {
      if (!panel || !canvas || !context) return;
      width = panel.clientWidth;
      height = panel.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      cx = width / 2;
      cy = height / 2 + 8;
      radius = 0.36 * Math.min(width, height);
    }
    size();

    // Points spread evenly over the sphere, each with its own twinkle; about one in thirty is violet.
    const golden = Math.PI * (3 - Math.sqrt(5));
    const points = Array.from({ length: COUNT }, (_, index) => {
      const y = 1 - (index / (COUNT - 1)) * 2;
      const ring = Math.sqrt(1 - y * y);
      const angle = golden * index;
      return {
        x: Math.cos(angle) * ring,
        y,
        z: Math.sin(angle) * ring,
        twinkle: Math.random() * Math.PI * 2,
        accent: Math.random() < 0.03,
      };
    });
    const tagged = pins.slice(0, tagRefs.current.length).map((pin) => {
      const phi = (pin.lat * Math.PI) / 180;
      const theta = (pin.lon * Math.PI) / 180;
      return { x: Math.cos(phi) * Math.cos(theta), y: -Math.sin(phi), z: Math.cos(phi) * Math.sin(theta) };
    });

    let spin = 0;
    let tilt = -0.32;
    let tiltTarget = -0.32;
    let rate = cruise;
    let rateTarget = cruise;
    let mouseX = -1e4;
    let mouseY = -1e4;
    let hovering = false;
    let active = -1;
    let turn = 0;
    let wait = 0;
    let frame = 0;

    function project(x: number, y: number, z: number) {
      const cosP = Math.cos(spin);
      const sinP = Math.sin(spin);
      const depth = -x * sinP + z * cosP;
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);
      return {
        sx: cx + (x * cosP + z * sinP) * radius,
        sy: cy + (y * cosT - depth * sinT) * radius,
        z: y * sinT + depth * cosT,
      };
    }

    function draw() {
      if (!context) return;
      frame += 1;
      spin += rate;
      tilt += (tiltTarget - tilt) * 0.05;
      rate += (rateTarget - rate) * 0.05;
      context.clearRect(0, 0, width, height);

      const glow = context.createRadialGradient(cx, cy, 0.1 * radius, cx, cy, 1.15 * radius);
      glow.addColorStop(0, `rgba(${ACCENT},.10)`);
      glow.addColorStop(0.55, `rgba(${ACCENT},.03)`);
      glow.addColorStop(1, `rgba(${ACCENT},0)`);
      context.fillStyle = glow;
      context.beginPath();
      context.arc(cx, cy, 1.15 * radius, 0, Math.PI * 2);
      context.fill();

      for (const point of points) {
        const p = project(point.x, point.y, point.z);
        const t = (p.z + 1) / 2;
        const alpha = (0.05 + t * t * 0.72) * (0.75 + 0.25 * Math.sin(point.twinkle + 0.02 * frame));
        context.fillStyle = point.accent ? `rgba(${ACCENT},${Math.min(1, 1.25 * alpha)})` : `rgba(${INK},${alpha})`;
        context.beginPath();
        context.arc(p.sx, p.sy, 0.6 + 1.5 * t, 0, Math.PI * 2);
        context.fill();
      }

      context.strokeStyle = `rgba(${INK},.08)`;
      context.lineWidth = 1;
      context.beginPath();
      context.ellipse(cx, cy, radius, radius * Math.abs(Math.sin(tilt)), 0, 0, Math.PI * 2);
      context.stroke();

      // Pick the tag nearest the pointer; otherwise move on to the next front tag every 150 frames.
      const spots = tagged.map((pin) => project(pin.x, pin.y, pin.z));
      let picked = -1;
      let nearest = 70;
      if (hovering) {
        spots.forEach((spot, index) => {
          if (spot.z <= 0.12) return;
          const distance = Math.hypot(spot.sx - mouseX, spot.sy - mouseY);
          if (distance < nearest) {
            nearest = distance;
            picked = index;
          }
        });
      }
      if (picked < 0) {
        wait += 1;
        if (wait > 150) {
          wait = 0;
          for (let step = 1; step <= spots.length; step++) {
            const next = (turn + step) % spots.length;
            if (spots[next].z > 0.25) {
              turn = next;
              break;
            }
          }
        }
        active = spots[turn] && spots[turn].z > 0.12 ? turn : -1;
      } else {
        active = picked;
        wait = 0;
      }

      spots.forEach((spot, index) => {
        const on = index === active;
        const front = spot.z > 0.12;
        if (front) {
          context.fillStyle = on ? `rgb(${ACCENT})` : `rgba(${ACCENT},${0.4 + 0.5 * ((spot.z + 1) / 2)})`;
          context.beginPath();
          context.arc(spot.sx, spot.sy, on ? 5 : 3, 0, Math.PI * 2);
          context.fill();
          if (on) {
            context.strokeStyle = `rgba(${ACCENT},.85)`;
            context.lineWidth = 1.2;
            context.beginPath();
            context.arc(spot.sx, spot.sy, 9 + 1.6 * Math.sin(0.1 * frame), 0, Math.PI * 2);
            context.stroke();
            context.beginPath();
            context.moveTo(spot.sx, spot.sy - 9);
            context.lineTo(spot.sx, spot.sy - 16);
            context.stroke();
          }
        }
        const tag = tagRefs.current[index];
        if (!tag) return;
        if (on && front) {
          tag.style.left = `${spot.sx}px`;
          tag.style.top = `${spot.sy}px`;
          tag.dataset.on = "";
        } else {
          delete tag.dataset.on;
        }
      });
    }

    function onMove(event: MouseEvent) {
      if (!panel) return;
      const box = panel.getBoundingClientRect();
      mouseX = event.clientX - box.left;
      mouseY = event.clientY - box.top;
      hovering = true;
      tiltTarget = -0.32 + (mouseY / height - 0.5) * 0.3;
      rateTarget = cruise + (mouseX / width - 0.5) * 0.004 * speed;
    }

    function onLeave() {
      hovering = false;
      mouseX = -1e4;
      mouseY = -1e4;
      tiltTarget = -0.32;
      rateTarget = cruise;
    }

    // Readers who prefer reduced motion get one frame, with the front tag showing.
    const still = window.matchMedia(REDUCED_MOTION).matches;
    const resize = new ResizeObserver(() => {
      size();
      if (still) draw();
    });
    resize.observe(panel);

    if (still) {
      wait = 151;
      draw();
      return () => resize.disconnect();
    }

    let request = 0;
    let timer = 0;
    let onScreen = false;
    const loop = () => {
      request = 0;
      timer = 0;
      if (!onScreen) return;
      if (document.hidden) {
        timer = window.setTimeout(loop, 50);
        return;
      }
      draw();
      request = requestAnimationFrame(loop);
    };
    const visible = new IntersectionObserver(([entry]) => {
      onScreen = entry?.isIntersecting ?? false;
      if (onScreen && !request && !timer) loop();
    });
    visible.observe(panel);
    panel.addEventListener("mousemove", onMove);
    panel.addEventListener("mouseleave", onLeave);

    return () => {
      onScreen = false;
      cancelAnimationFrame(request);
      window.clearTimeout(timer);
      visible.disconnect();
      resize.disconnect();
      panel.removeEventListener("mousemove", onMove);
      panel.removeEventListener("mouseleave", onLeave);
    };
  }, [speed]);

  return (
    <div ref={panelRef} aria-hidden="true" className={cx("relative cursor-crosshair", className)}>
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
      <div className="pointer-events-none absolute inset-0 z-4">
        {shown.map((tag, index) => (
          <span
            key={tag}
            ref={(node) => {
              tagRefs.current[index] = node;
            }}
            className={styles.tag}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
