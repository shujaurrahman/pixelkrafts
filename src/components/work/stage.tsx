import Image, { getImageProps, type StaticImageData } from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { LoopVideo } from "@/components/media/loop-video";
import { Illustrative } from "@/components/ui/illustrative";
import { casePage, type CaseLook, type ShownCase } from "@/content/work";
import { cx } from "@/lib/cx";
import { DrawnScreenArt } from "./drawn-screens";
import styles from "./stage.module.css";

/** Wide has the full row to itself. Mini shows the phone alone, for a row that scrolls sideways. */
export type StageShape = "half" | "wide" | "mini";

type WorkStageProps = {
  item: Pick<ShownCase, "look" | "phone">;
  shape?: StageShape;
  /** For the stage that is likely the largest paint on the page. */
  preload?: boolean;
  /** The words on the card. */
  children: ReactNode;
};

type ArtProps<Look = CaseLook> = { look: Look; phone?: StaticImageData; wide: boolean; preload: boolean };

const HALF_SIZES = "(width < 760px) 94vw, 650px";

/** A project's card in the client's own colours: the words first, then the work rising from the foot. */
export function WorkStage({ item: { look, phone }, shape = "half", preload = false, children }: WorkStageProps) {
  const art = { look, phone, wide: shape === "wide", preload };

  return (
    <div
      data-dark={look.dark}
      className={cx(styles.stage, styles[shape], look.dark ? "tone-ink" : "tone-page")}
      style={{ "--stage-fill": look.background } as CSSProperties}
    >
      <div className={styles.words}>{children}</div>
      {shape === "mini" && phone ? (
        <div role="img" aria-label={look.alt} className={cx(styles.art, styles.single)}>
          <Phone>
            <Capture image={phone} sizes="240px" preload={preload} />
          </Phone>
        </div>
      ) : (
        <StageArt {...art} />
      )}
    </div>
  );
}

/** The picture itself. Each one is named once, by its alt text. */
function StageArt({ look, phone, wide, preload }: ArtProps) {
  switch (look.frame) {
    case "scene":
      return (
        <div role="img" aria-label={look.alt} className={cx(styles.art, styles.scene, look.clearLeft && styles.clearLeft)}>
          {[look.back, look.front].map((layer) => (
            <Image key={layer.src} src={layer} alt="" sizes={sceneSizes(layer, wide)} preload={preload} />
          ))}
        </div>
      );
    case "full":
      return <FullArt look={look} wide={wide} preload={preload} />;
    case "site":
      return (
        <div role="img" aria-label={look.alt} className={cx(styles.art, styles.site)}>
          <Browser address={look.address} whole={look.desktop.height < look.desktop.width}>
            <Capture image={look.desktop} sizes={wide ? "(width < 760px) 75vw, 760px" : "(width < 760px) 75vw, 520px"} preload={preload} />
          </Browser>
          {phone ? (
            <Phone>
              <Capture image={phone} sizes="200px" preload={preload} />
            </Phone>
          ) : null}
        </div>
      );
    case "drawn":
      return (
        <div role="img" aria-label={look.alt} className={cx(styles.art, styles.site)}>
          <Browser address={look.address} whole>
            <DrawnScreenArt name={look.screen} />
          </Browser>
          <Illustrative className={styles.tag} />
        </div>
      );
    case "drawn-phones":
      return (
        <div role="img" aria-label={look.alt} className={cx(styles.art, styles.pair)}>
          {look.screens.map((name) => (
            <Phone key={name}>
              <DrawnScreenArt name={name} />
            </Phone>
          ))}
          <Illustrative className={styles.tag} />
        </div>
      );
  }
}

/** Most scenes are 1280px wide, the same shape as their box. A wider one shows that much larger. */
function sceneSizes({ width }: StaticImageData, wide: boolean) {
  const scale = width / 1280;
  return `(width < 760px) ${Math.round(94 * scale)}vw, ${Math.round((wide ? 800 : 650) * scale)}px`;
}

/** A picture edge to edge. Its film plays over it, so the picture stands alone until the film has a frame to show. */
function FullArt({ look, wide, preload }: ArtProps<Extract<CaseLook, { frame: "full" }>>) {
  const { film } = look;
  const common = { alt: look.alt, loading: preload ? "eager" : "lazy", fetchPriority: preload ? "high" : "auto" } as const;
  const { alt, ...narrow } = getImageProps({ ...common, src: look.narrow, sizes: HALF_SIZES }).props;
  const row = getImageProps({ ...common, src: look.wide, sizes: "(width < 1440px) 94vw, 1320px" }).props;

  return (
    <div className={cx(styles.art, styles.full)}>
      <picture>
        {wide ? (
          <source media="(width >= 47.5rem)" srcSet={row.srcSet} sizes={row.sizes} width={row.width} height={row.height} />
        ) : null}
        <img {...narrow} alt={alt} />
      </picture>
      {film ? (
        <LoopVideo
          src={wide ? film.wide : film.narrow}
          phoneSrc={wide ? film.narrow : undefined}
          playLabel={casePage.film.play}
          pauseLabel={casePage.film.pause}
          button="round"
          className={styles.reel}
        />
      ) : null}
    </div>
  );
}

/** A browser window. whole shows all of a 16:10 screen instead of running off the card. */
function Browser({ address, whole, children }: { address: string; whole?: boolean; children: ReactNode }) {
  return (
    <div className={cx(styles.browser, whole && styles.whole)}>
      <div className={styles.bar}>
        <i />
        <i />
        <i />
        <span>{address}</span>
      </div>
      <div className={styles.screen}>{children}</div>
    </div>
  );
}

function Phone({ children }: { children: ReactNode }) {
  return (
    <div className={styles.phone}>
      <div className={styles.screen}>{children}</div>
    </div>
  );
}

function Capture({ image, sizes, preload }: { image: StaticImageData; sizes: string; preload: boolean }) {
  return <Image src={image} alt="" sizes={sizes} preload={preload} className={styles.capture} />;
}
