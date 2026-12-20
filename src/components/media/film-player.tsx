"use client";

import { useCallback, useState, type ReactNode } from "react";
import { useMediaQuery } from "@/components/motion/use-media-query";
import { filmButton, filmButtonStates, LoopVideo } from "./loop-video";

// The muted loop plays by itself only on wide screens that allow motion.
const LOOP_QUERY = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";

type FilmPlayerProps = {
  src: string;
  label: string;
  playLabel: string;
  pauseLabel: string;
  /** The poster, shown until the film has a frame to show. It sets the size of the frame. */
  children: ReactNode;
};

/**
 * Wide screens with motion: LoopVideo, a muted loop that plays while in view, with a pause button.
 * Narrow screens or reduced motion: the poster, and a play button that opens the film with controls.
 */
export function FilmPlayer({ src, label, playLabel, pauseLabel, children }: FilmPlayerProps) {
  const loop = useMediaQuery(LOOP_QUERY);
  const [opened, setOpened] = useState(false);

  // The viewer asked for the film, so it starts at once (muted) and its controls take focus.
  // play() is called here rather than relying on autoplay, which a pause() would cancel.
  const attachPlayer = useCallback((element: HTMLVideoElement | null) => {
    if (!element) return;
    element.focus();
    element.play().catch(() => {
      // Refused or interrupted: the controls still let the viewer start it.
    });
    return () => element.pause();
  }, []);

  return (
    <div className="relative overflow-hidden bg-ink">
      {children}
      {loop ? (
        <div className="absolute inset-0">
          <LoopVideo src={src} label={label} playLabel={playLabel} pauseLabel={pauseLabel} className="size-full" />
        </div>
      ) : opened ? (
        <video
          ref={attachPlayer}
          src={src}
          aria-label={label}
          controls
          muted
          playsInline
          className="absolute inset-0 size-full bg-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-paper"
        />
      ) : (
        <button type="button" onClick={() => setOpened(true)} className={`${filmButton} ${filmButtonStates.play}`}>
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="size-3.5">
            <path d="M5 2.5v11l9-5.5z" />
          </svg>
          {playLabel}
        </button>
      )}
    </div>
  );
}
