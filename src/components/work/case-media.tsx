import { Reveal } from "@/components/motion/reveal";
import Image from "next/image";
import { Film } from "@/components/media/film";
import { Container } from "@/components/ui/container";
import { Illustrative } from "@/components/ui/illustrative";
import { labels } from "@/content/global";
import type { CaseStudy, Figure } from "@/content/types";
import { casePage } from "@/content/work/case-page";
import { cx } from "@/lib/cx";
import { ExternalArrow } from "./case-status";

const isPortrait = (figure: Figure) => figure.image.height > figure.image.width;

const frame = "relative overflow-hidden rounded-panel border border-divider";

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

/**
 * The case's lead media under the hero: the film where there is one, otherwise the cover.
 * A case with neither shows nothing rather than a stock picture.
 */
export function CaseMedia({ media }: { media: CaseStudy["media"] }) {
  const { cover, video } = media;
  if (!video && !cover) return null;

  return (
    <div id="case-media">
      <Container>
        {video ? (
          <Film
            film={video}
            playLabel={casePage.labels.playFilm}
            pauseLabel={casePage.labels.pauseFilm}
            sizes="(min-width: 1280px) 1280px, 100vw"
            preload
          />
        ) : cover ? (
          <figure>
            {/* A portrait mock-up stands whole on a tinted stage, as a print would, rather than filling the width. */}
            <div className={cx(frame, isPortrait(cover) && "tone-tint flex justify-center p-6 sm:p-12")}>
              <Image
                src={cover.image}
                alt={cover.alt}
                sizes={isPortrait(cover) ? "(min-width: 600px) 32rem, 100vw" : "(min-width: 1280px) 1280px, 100vw"}
                preload
                className={
                  isPortrait(cover)
                    ? "h-auto max-h-[40rem] w-auto max-w-full rounded-card shadow-[0_18px_40px_-20px_rgb(11_11_15/0.4)] ring-1 ring-line"
                    : "h-auto w-full"
                }
              />
              {cover.illustrative ? <Illustrative className="tone-paper absolute top-3 right-3" /> : null}
            </div>
            {cover.illustrative ? <OpenFullSize figure={cover} /> : null}
            {cover.caption ? <Caption>{cover.caption}</Caption> : null}
          </figure>
        ) : null}
      </Container>
    </div>
  );
}

/** Screens and frames from the project, two to a row; with an odd count the first runs full width. */
export function CaseGallery({ gallery }: { gallery: CaseStudy["media"]["gallery"] }) {
  if (!gallery.length) return null;
  // Phone screenshots sit side by side at a readable size rather than filling the width.
  const phones = gallery.every(isPortrait);
  const leadSpans = !phones && gallery.length % 2 === 1;

  return (
    <section id="case-gallery" aria-labelledby="case-gallery-heading" className="pb-section">
      <Container>
        <h2 id="case-gallery-heading" className="mb-8 text-display text-balance">
          {casePage.labels.gallery}
        </h2>
        <ul className={cx("grid gap-6", phones ? "max-w-[40rem] grid-cols-2" : "md:grid-cols-2")}>
          {gallery.map((figure, index) => {
            const wide = leadSpans && index === 0;
            return (
              <Reveal as="li" key={figure.alt} delay={wide ? 0 : ((leadSpans ? index + 1 : index) % 2) * 90} className={cx(wide && "md:col-span-2")}>
                <figure>
                  <div className={cx(frame, "tone-tint")}>
                    <Image
                      src={figure.image}
                      alt={figure.alt}
                      sizes={
                        phones
                          ? "(min-width: 680px) 20rem, 50vw"
                          : wide
                            ? "(min-width: 1280px) 1280px, 100vw"
                            : "(min-width: 1280px) 628px, (min-width: 760px) 50vw, 100vw"
                      }
                      className="h-auto w-full"
                    />
                    {figure.illustrative ? <Illustrative className="tone-paper absolute top-3 right-3" /> : null}
                  </div>
                  {figure.illustrative ? <OpenFullSize figure={figure} /> : null}
                  {figure.caption ? <Caption>{figure.caption}</Caption> : null}
                </figure>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
