import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { Film } from "@/components/media/film";
import { Illustrative } from "@/components/ui/illustrative";
import { labels } from "@/content/global";
import type { Figure } from "@/content/types";
import { casePage, type WorkCase } from "@/content/work/case-page";
import { caseThumbs } from "@/content/work/thumbs";
import { cx } from "@/lib/cx";
import { BrowserFrame, PhoneFrame } from "./case-frames";
import { stageFigures } from "./case-stage";
import { ExternalArrow } from "./case-status";

const isPortrait = (figure: Figure) => figure.image.height > figure.image.width;
// A real screen in the 16:10 window; anything else (a diagram, a mock-up) shows whole.
const isScreen = (figure: Figure) => !figure.illustrative && Math.abs(figure.image.width / figure.image.height - 1.6) < 0.08;

function Caption({ children }: { children: string }) {
  return <figcaption className="mt-3 text-caption text-pretty text-muted">{children}</figcaption>;
}

/** A diagram's labels run small at column width, so it also opens on its own, at full size. */
function OpenFullSize({ figure }: { figure: Figure }) {
  return (
    <a
      href={figure.image.src}
      target="_blank"
      rel="noopener"
      className="mt-2 inline-flex min-h-hit items-center gap-1 text-caption text-muted underline decoration-line-strong underline-offset-[3px] hover:text-accent"
    >
      {casePage.labels.openImage}
      <span className="sr-only">
        : {figure.alt} {labels.opensInNewTab}
      </span>
      <ExternalArrow className="size-3" />
    </a>
  );
}

/** The pictures the gallery has to show: the cover and the gallery, less what the hero shows. */
export function galleryFigures(study: WorkCase) {
  const shown = new Set(stageFigures(study).map((figure) => figure.image.src));
  const all = [study.media.cover, ...study.media.gallery].filter((figure) => figure != null);
  const seen = new Set<string>();
  return all.filter((figure) => {
    const src = figure.image.src;
    if (shown.has(src) || seen.has(src)) return false;
    seen.add(src);
    return true;
  });
}

/**
 * Screens from the project: the film first where there is one, then site screens in a
 * browser window, diagrams whole with their Illustrative tag, and phone screens in a row.
 */
export function CaseGallery({ study }: { study: WorkCase }) {
  const figures = galleryFigures(study);
  const phones = figures.filter(isPortrait);
  const wide = figures.filter((figure) => !isPortrait(figure));
  const thumb = caseThumbs[study.slug];
  // An app's thumbnail is a pair of phones with no address bar; its site screens still get one.
  const bar = "bar" in thumb ? thumb.bar : ({ text: study.client, icon: "lock" } as const);
  const leadSpans = wide.length % 2 === 1;

  return (
    <div className="grid gap-10">
      {study.media.video ? (
        <Film
          film={study.media.video}
          playLabel={casePage.labels.playFilm}
          pauseLabel={casePage.labels.pauseFilm}
          sizes="(min-width: 1280px) 1280px, 100vw"
        />
      ) : null}
      {wide.length ? (
        <ul className="grid gap-x-6 gap-y-10 md:grid-cols-2">
          {wide.map((figure, index) => {
            const span = leadSpans && index === 0;
            const sizes = span
              ? "(min-width: 1280px) 1232px, 100vw"
              : "(min-width: 1280px) 604px, (min-width: 760px) 50vw, 100vw";
            return (
              <Reveal
                as="li"
                key={figure.image.src}
                delay={span ? 0 : ((leadSpans ? index + 1 : index) % 2) * 90}
                className={cx(span && "md:col-span-2")}
              >
                <figure>
                  {isScreen(figure) ? (
                    <BrowserFrame bar={bar}>
                      <Image src={figure.image} alt={figure.alt} fill sizes={sizes} className="object-cover object-top" />
                    </BrowserFrame>
                  ) : (
                    <div className="tone-tint relative overflow-hidden rounded-panel ring-1 ring-line">
                      <Image src={figure.image} alt={figure.alt} sizes={sizes} className="h-auto w-full" />
                      {figure.illustrative ? <Illustrative className="tone-paper absolute top-3 right-3" /> : null}
                    </div>
                  )}
                  {figure.illustrative ? <OpenFullSize figure={figure} /> : null}
                  {figure.caption ? <Caption>{figure.caption}</Caption> : null}
                </figure>
              </Reveal>
            );
          })}
        </ul>
      ) : null}
      {phones.length ? (
        <Reveal as="ul" stagger={90} className="wash-panel flex flex-wrap justify-center gap-6 rounded-panel px-6 py-10 sm:gap-10 sm:py-14">
          {phones.map((figure) => (
            <li key={figure.image.src} className="w-[min(42%,15rem)]">
              <figure>
                <PhoneFrame>
                  <Image src={figure.image} alt={figure.alt} fill sizes="(min-width: 600px) 240px, 42vw" className="object-cover object-top" />
                </PhoneFrame>
                {figure.illustrative ? <Illustrative className="mt-3" /> : null}
                {figure.caption ? <Caption>{figure.caption}</Caption> : null}
              </figure>
            </li>
          ))}
        </Reveal>
      ) : null}
    </div>
  );
}
