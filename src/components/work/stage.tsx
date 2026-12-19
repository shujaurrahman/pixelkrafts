import Image, { type StaticImageData } from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Illustrative } from "@/components/ui/illustrative";
import type { ShownCase } from "@/content/work";
import { cx } from "@/lib/cx";
import { DrawnScreenArt } from "./drawn-screens";
import styles from "./stage.module.css";

type WorkStageProps = {
  item: Pick<ShownCase, "look" | "tint">;
  /** Wide is for a project with the full row to itself. */
  shape?: "half" | "wide";
  /** For the stage that is likely the largest paint on the page. */
  preload?: boolean;
  className?: string;
};

/** A project on its stage. The whole stage is one picture, named once by its alt text. */
export function WorkStage({ item: { look, tint }, shape = "half", preload = false, className }: WorkStageProps) {
  const wide = shape === "wide";
  const pair = look.frame === "phones" || look.frame === "drawn-phones";
  const sizes = wide ? "(width < 760px) 70vw, 900px" : "(width < 760px) 70vw, 500px";

  return (
    <div
      role="img"
      aria-label={look.alt}
      className={cx(styles.stage, wide && styles.wide, pair && styles.pair, className)}
      style={{ "--stage-tint": look.frame === "picture" ? look.edge : tint } as CSSProperties}
    >
      {look.frame === "site" ? (
        <>
          <Browser address={look.address} whole={look.desktop.height < look.desktop.width}>
            <Capture image={look.desktop} sizes={sizes} preload={preload} />
          </Browser>
          {look.phone ? (
            <Phone>
              <Capture image={look.phone} sizes="240px" preload={preload} />
            </Phone>
          ) : null}
        </>
      ) : null}
      {look.frame === "phones"
        ? look.screens.map((image) => (
            <Phone key={image.src}>
              <Capture image={image} sizes="300px" preload={preload} />
            </Phone>
          ))
        : null}
      {look.frame === "drawn-phones"
        ? look.screens.map((name) => (
            <Phone key={name}>
              <DrawnScreenArt name={name} />
            </Phone>
          ))
        : null}
      {look.frame === "drawn" ? (
        <Browser address={look.address} whole>
          <DrawnScreenArt name={look.screen} />
        </Browser>
      ) : null}
      {look.frame === "picture" ? (
        <Image src={look.picture} alt="" fill sizes={wide ? "100vw" : "(width < 760px) 92vw, 640px"} preload={preload} className={styles.picture} />
      ) : null}
      {look.frame.startsWith("drawn") ? (
        <Illustrative className="absolute top-3 right-3 rounded-pill bg-paper/90 px-2.5 py-1" />
      ) : null}
    </div>
  );
}

/** A browser window. whole shows all of a 16:10 screen instead of running off the stage. */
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
