import { Icon } from "@/components/ui/icon";
import { Illustrative } from "@/components/ui/illustrative";
import type { Figure } from "@/content/types";
import { casePage, type WorkCase } from "@/content/work/case-page";
import { caseThumbs, type CaseThumb as Thumb } from "@/content/work/thumbs";
import type { WorkCard } from "@/content/work/work-page";
import { cx } from "@/lib/cx";
import { BrowserFrame, PhoneFrame } from "./case-frames";
import styles from "./case-stage.module.css";
import { ScreenImage } from "./case-thumb";
import { MockArt } from "./thumb-mocks";

// The stage is five-twelfths of the hero from 1080px, and up to 44rem wide below that.
const browserSizes = "(min-width: 1320px) 440px, (min-width: 1080px) 34vw, (min-width: 760px) 600px, 84vw";
const phoneSizes = "(min-width: 1080px) 130px, (min-width: 760px) 170px, 24vw";
const pairSizes = "(min-width: 1080px) 160px, (min-width: 760px) 210px, 30vw";

/** The real screen in the stage's browser: the one the case's card names, else its cover. */
function browserScreen(study: WorkCase, thumb: Thumb): Figure | null {
  if (thumb.frame !== "browser" || "mock" in thumb) return null;
  return ("screen" in thumb ? thumb.screen : undefined) ?? study.media.cover ?? study.card.image;
}

/** Every picture the stage shows, so the gallery under it can leave them out. */
export function stageFigures(study: WorkCase): Figure[] {
  const thumb: Thumb = caseThumbs[study.slug];
  if (thumb.frame === "phones") return "screens" in thumb ? [...thumb.screens] : [];
  return [browserScreen(study, thumb), study.screens?.phone].filter((figure) => figure != null);
}

/**
 * The case hero's picture: the live site in a browser with the same site on a phone in
 * front of it, or two phone screens for an app, on the violet wash the case cards share.
 * The case's key fact sits over the foot of it, like a notification.
 */
export function CaseStage({ study, card, className }: { study: WorkCase; card: WorkCard; className?: string }) {
  const thumb: Thumb = caseThumbs[study.slug];
  const screen = browserScreen(study, thumb);
  const phone = thumb.frame === "browser" ? study.screens?.phone : undefined;
  const drawn = "mock" in thumb || "mocks" in thumb;
  const illustrative = drawn || screen?.illustrative === true;

  return (
    <div
      className={cx(
        "wash-panel",
        styles.stage,
        thumb.frame === "phones" ? styles.pairs : !phone && styles.solo,
        className,
      )}
    >
      <div aria-hidden="true" className={styles.dots} />
      {thumb.frame === "phones" ? (
        [0, 1].map((index) => (
          <PhoneFrame key={index} className={cx(styles.pair, index === 0 ? styles.pairA : styles.pairB)}>
            {"screens" in thumb ? (
              <ScreenImage figure={thumb.screens[index]} sizes={pairSizes} preload={index === 0} />
            ) : (
              // One label for the pair, on the first phone, so it is read once.
              <MockArt mock={thumb.mocks[index]} label={index === 0 ? thumb.label : undefined} />
            )}
          </PhoneFrame>
        ))
      ) : (
        <>
          <BrowserFrame bar={thumb.bar} className={styles.browser}>
            {"mock" in thumb ? (
              <MockArt mock={thumb.mock} label={thumb.label} />
            ) : screen ? (
              <ScreenImage figure={screen} sizes={browserSizes} preload />
            ) : (
              <p aria-hidden="true" className="absolute inset-x-[8%] top-[18%] font-display text-[clamp(1rem,6cqw,2rem)] text-balance">
                {study.client}
              </p>
            )}
          </BrowserFrame>
          {phone ? (
            <PhoneFrame className={styles.phone}>
              <ScreenImage figure={phone} sizes={phoneSizes} preload={false} />
            </PhoneFrame>
          ) : null}
        </>
      )}
      <p className={styles.fact}>
        <span aria-hidden="true" className={styles.factIcon}>
          <Icon name="check" stroke={2} />
        </span>
        <span>
          {card.fact}
          {card.factSelfReported ? (
            <span className="ms-2 inline-flex h-5 items-center rounded-pill border border-line px-2 align-[1px] font-mono text-micro whitespace-nowrap text-muted uppercase">
              {casePage.labels.selfReported}
            </span>
          ) : null}
        </span>
      </p>
      {illustrative ? (
        <Illustrative className="absolute top-3 right-3 z-2 rounded-pill bg-paper/90 px-2 py-0.5 ring-1 ring-line backdrop-blur-sm" />
      ) : null}
    </div>
  );
}
