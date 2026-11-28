"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { REDUCED_MOTION } from "@/components/motion/use-media-query";

type LoopVideoProps = {
  src: string;
  label: string;
  playLabel: string;
  pauseLabel: string;
  className?: string;
};

/** The round-cornered button over a film, shared with the film's click-to-play state. */
export const filmButton =
  "absolute start-3.5 bottom-3.5 z-[1] inline-flex min-h-12 items-center gap-2.5 rounded-pill ps-4 pe-5 text-[15px] font-medium shadow-float transition-colors duration-180 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper motion-reduce:transition-none";

/** Play is a white pill that reads over any frame; Pause steps back into a dark glass one. */
export const filmButtonStates = {
  play: "bg-paper text-ink hover:bg-paper/85",
  pause: "bg-ink/70 text-paper ring-1 ring-on-ink-line ring-inset backdrop-blur-md hover:bg-ink",
} as const;

export function LoopVideo({ src, label, playLabel, pauseLabel, className = "" }: LoopVideoProps) {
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
      const wanted = choice.current ? choice.current === "play" : !reducedMotion.matches;
      if (wanted && inView && !document.hidden) {
        // play() rejects when autoplay is blocked (Low Power Mode, for one) or a
        // pause interrupts it; the video stays paused and the toggle offers Play.
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver((entries) => {
      inView = entries[entries.length - 1].isIntersecting;
      sync();
    });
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

  return (
    <div data-state={playing ? "playing" : "paused"} className={`relative ${className}`}>
      <video
        ref={videoRef}
        src={src}
        aria-label={label}
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onPlaying={() => setPainted(true)}
        className={`size-full object-cover transition-opacity duration-320 ease-out motion-reduce:transition-none ${
          painted ? "opacity-100" : "opacity-0"
        }`}
      />
      <button
        type="button"
        data-slot="toggle"
        onClick={toggle}
        className={`${filmButton} ${filmButtonStates[playing ? "pause" : "play"]}`}
      >
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="size-3.5">
          <path d={playing ? "M4 3h3v10H4zm5 0h3v10H9z" : "M5 2.5v11l9-5.5z"} />
        </svg>
        {playing ? pauseLabel : playLabel}
      </button>
    </div>
  );
}
