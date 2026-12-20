"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { REDUCED_MOTION } from "@/components/motion/use-media-query";
import { cx } from "@/lib/cx";

type LoopVideoProps = {
  src: string;
  /** A cut for phones, loaded in place of src on narrow screens. */
  phoneSrc?: string;
  /** Names the film for screen readers. Leave it out when the picture under it already does. */
  label?: string;
  playLabel: string;
  pauseLabel: string;
  /** Round shows the icon alone, for a film on a card. */
  button?: "pill" | "round";
  className?: string;
};

/** The round-cornered button over a film, shared with the film's click-to-play state. */
export const filmButton =
  "absolute start-3.5 bottom-3.5 z-[2] inline-flex min-h-12 items-center gap-2.5 rounded-pill ps-4 pe-5 text-[15px] font-medium shadow-float transition-colors duration-180 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper motion-reduce:transition-none";

/** Play is a white pill that reads over any frame; Pause steps back into a dark glass one. */
export const filmButtonStates = {
  play: "bg-paper text-ink hover:bg-paper/85",
  pause: "bg-ink/70 text-paper ring-1 ring-on-ink-line ring-inset backdrop-blur-md hover:bg-ink",
} as const;

// The card it sits on decides its corner.
const roundButton =
  "absolute z-[2] grid size-11 cursor-pointer place-items-center rounded-full bg-ink/55 text-paper ring-1 ring-on-ink-line ring-inset backdrop-blur-md transition-colors duration-180 ease-out hover:bg-ink focus-visible:outline-paper";

// The share of the film that must be on screen, so it opens on its first scene.
const VISIBLE = 0.3;

/** Visitors who asked to save data keep the still picture, and can still press Play. */
function savesData() {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  return connection?.saveData === true;
}

/** A silent film that loops while it is on screen, over the picture beneath it, with a button to stop it. */
export function LoopVideo({ src, phoneSrc, label, playLabel, pauseLabel, button = "pill", className }: LoopVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  // The viewer's last press of the toggle; until then, motion preference decides.
  const choice = useRef<"play" | "pause" | null>(null);
  const [playing, setPlaying] = useState(false);
  // The video stays transparent, over the poster image beneath it, until its first frame plays.
  const [painted, setPainted] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reducedMotion = window.matchMedia(REDUCED_MOTION);
    let inView = false;

    const sync = () => {
      const wanted = choice.current ? choice.current === "play" : !reducedMotion.matches && !savesData();
      if (wanted && inView && !document.hidden) {
        // play() rejects when autoplay is blocked (Low Power Mode, for one) or a
        // pause interrupts it; the video stays paused and the toggle offers Play.
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[entries.length - 1].intersectionRatio >= VISIBLE;
        sync();
      },
      { threshold: VISIBLE },
    );
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    reducedMotion.addEventListener("change", sync);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reducedMotion.removeEventListener("change", sync);
    };
  }, []);

  // Next keeps hidden routes mounted inside <Activity>, which runs layout effect
  // cleanups as a route hides, so the film stops with it.
  useLayoutEffect(() => {
    const video = videoRef.current;
    return () => video?.pause();
  }, []);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (playing) {
      choice.current = "pause";
      video.pause();
    } else {
      choice.current = "play";
      video.play().catch(() => {});
    }
  }

  const round = button === "round";
  const action = playing ? pauseLabel : playLabel;

  return (
    <div data-state={playing ? "playing" : "paused"} className={cx("relative", className)}>
      {/* Nothing loads until the film is on screen and wanted. */}
      <video
        ref={videoRef}
        aria-label={label}
        aria-hidden={label ? undefined : true}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onPlaying={() => setPainted(true)}
        className={cx(
          "size-full object-cover transition-opacity duration-320 ease-out motion-reduce:transition-none",
          painted ? "opacity-100" : "opacity-0",
        )}
      >
        {phoneSrc ? <source src={phoneSrc} type="video/mp4" media="(width < 47.5rem)" /> : null}
        <source src={src} type="video/mp4" />
      </video>
      <button
        type="button"
        data-slot="toggle"
        aria-label={round ? action : undefined}
        onClick={toggle}
        className={round ? roundButton : cx(filmButton, filmButtonStates[playing ? "pause" : "play"])}
      >
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="size-3.5">
          <path d={playing ? "M4 3h3v10H4zm5 0h3v10H9z" : "M5 2.5v11l9-5.5z"} />
        </svg>
        {round ? null : action}
      </button>
    </div>
  );
}
