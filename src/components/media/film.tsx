import Image from "next/image";
import type { Film as FilmData } from "@/content/types";
import { FilmPlayer } from "./film-player";

type FilmProps = {
  film: FilmData;
  playLabel: string;
  pauseLabel: string;
  /** Pass when the frame is narrower than the page, so the poster loads at the right size. */
  sizes?: string;
  /** The film is above the fold: its poster is preloaded rather than lazy-loaded. */
  preload?: boolean;
  className?: string;
};

/** A short film in an ink frame: a title bar, the player over its poster, and a caption. */
export function Film({
  film,
  playLabel,
  pauseLabel,
  sizes = "(min-width: 1080px) 58vw, 100vw",
  preload = false,
  className = "",
}: FilmProps) {
  return (
    <figure className={`overflow-hidden rounded-panel bg-ink text-paper shadow-panel ${className}`}>
      <p className="flex h-10 items-center gap-2 border-b border-on-ink-line-soft px-4 font-mono text-[0.6875rem] font-medium tracking-[0.12em] text-on-ink-muted uppercase">
        <span aria-hidden="true" className="size-1.5 rounded-[1px] bg-brand-bright" />
        {film.label}
      </p>
      <FilmPlayer src={film.loopSrc} label={film.label} playLabel={playLabel} pauseLabel={pauseLabel}>
        <Image src={film.poster.image} alt={film.poster.alt} fill sizes={sizes} preload={preload} className="object-cover" />
      </FilmPlayer>
      <figcaption className="border-t border-on-ink-line px-4 py-3 text-[13.5px] leading-[1.45] text-on-ink-muted">
        {film.caption}
      </figcaption>
    </figure>
  );
}
