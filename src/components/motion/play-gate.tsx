"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { REDUCED_MOTION } from "./use-media-query";

/**
 * idle: has not played yet. running: on screen in a visible tab. paused: has
 * played, now off screen or in a background tab. done: stopped for good,
 * because someone interacted with it or prefers reduced motion.
 */
type PlayState = "idle" | "running" | "paused" | "done";

const PlayStateContext = createContext<PlayState>("idle");

/** The state of the nearest PlayGate, for demos stepped from script rather than CSS. */
export function usePlayState(): PlayState {
  return useContext(PlayStateContext);
}

// A callback at every tenth, so elements taller than the screen are re-checked as they scroll.
const steps = Array.from({ length: 11 }, (_, index) => index / 10);
const interactions = ["pointerdown", "keydown", "focusin"] as const;

type PlayGateProps = {
  as?: "div" | "section" | "figure";
  className?: string;
  /** Share of the element, or of the screen for tall elements, that must be visible to play. */
  threshold?: number;
  children: ReactNode;
};

/**
 * Lets a demo animate only while it can be seen. It sets data-play on its
 * element, which the global styles and the demo's own CSS read.
 */
export function PlayGate({ as: Tag = "div", className, threshold = 0.35, children }: PlayGateProps) {
  const [state, setState] = useState<PlayState>("idle");

  const gate = useCallback(
    (node: HTMLElement | null) => {
      if (!node) return;

      const reducedMotion = window.matchMedia(REDUCED_MOTION);
      let onScreen = false;
      let started = false;

      function update() {
        if (reducedMotion.matches) {
          finish();
          return;
        }
        const playing = onScreen && document.visibilityState === "visible";
        started ||= playing;
        setState(playing ? "running" : started ? "paused" : "idle");
      }

      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries.at(-1);
          if (!entry) return;
          const screen = entry.rootBounds?.height ?? window.innerHeight;
          onScreen =
            entry.isIntersecting &&
            (entry.intersectionRatio >= threshold ||
              entry.intersectionRect.height >= screen * threshold);
          update();
        },
        { threshold: [...steps, threshold] },
      );

      function stop() {
        observer.disconnect();
        document.removeEventListener("visibilitychange", update);
        reducedMotion.removeEventListener("change", update);
        for (const type of interactions) node?.removeEventListener(type, finish);
      }

      function finish() {
        stop();
        setState("done");
      }

      observer.observe(node);
      document.addEventListener("visibilitychange", update);
      reducedMotion.addEventListener("change", update);
      for (const type of interactions) node.addEventListener(type, finish);

      return stop;
    },
    [threshold],
  );

  return (
    <PlayStateContext value={state}>
      <Tag ref={gate} data-play={state} className={className}>
        {children}
      </Tag>
    </PlayStateContext>
  );
}
