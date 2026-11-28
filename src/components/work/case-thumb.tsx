import Image from "next/image";
import type { ReactNode } from "react";
import { Illustrative } from "@/components/ui/illustrative";
import type { CaseSlug, Figure } from "@/content/types";
import { caseThumbs, type ThumbBar, type ThumbMock } from "@/content/work/thumbs";
import { cx } from "@/lib/cx";
import styles from "./case-thumb.module.css";
import { MockArt } from "./thumb-mocks";

type CaseThumbProps = {
  slug: CaseSlug;
  /** The card's own cover, shown in the browser frame unless the case names another screen. */
  image: Figure | null;
  /** Shown on the frame when a case has nothing to show at all. */
  name: string;
  sizes: string;
  /** For the picture that is likely the largest paint on the page. */
  preload?: boolean;
  className?: string;
};

/**
 * A case's picture in the frame every card shares: a 16:10 violet wash with a dot field,
 * and the work standing in it as a browser window or two phones, cut off by the foot so
 * the top of each screen is what shows. The hover lift is driven from the card, which
 * carries data-thumb-host.
 */
export function CaseThumb({ slug, image, name, sizes, preload = false, className }: CaseThumbProps) {
  const thumb = caseThumbs[slug];
  const drawn = "mock" in thumb || "mocks" in thumb;
  const screen: Figure | null = thumb.frame === "browser" && "screen" in thumb ? thumb.screen : image;
  const illustrative = drawn || (thumb.frame === "browser" && !("mock" in thumb) && screen?.illustrative === true);

  return (
    <div className={cx("wash-panel", styles.well, className)}>
      <div aria-hidden="true" className={styles.dots} />
      {thumb.frame === "phones" ? (
        [0, 1].map((index) => (
          <div key={index} className={cx(styles.phone, index === 0 ? styles.phoneA : styles.phoneB)}>
            <div className={styles.phoneScreen}>
              {"screens" in thumb ? (
                <ScreenImage figure={thumb.screens[index]} sizes={phoneSizes(sizes)} preload={preload} />
              ) : (
                // One label for the pair, on the first phone, so it is read once.
                <MockArt mock={thumb.mocks[index] as ThumbMock} label={index === 0 ? thumb.label : undefined} />
              )}
            </div>
          </div>
        ))
      ) : (
        <div className={styles.browser}>
          <div className={styles.bar}>
            <span aria-hidden="true" className={styles.lights}>
              <span />
              <span />
              <span />
            </span>
            {/* The address is a caption for the picture, not a link: the card links out. */}
            <span className={styles.address}>
              <BarIcon icon={thumb.bar.icon} />
              <span>{thumb.bar.text}</span>
            </span>
          </div>
          <div className={styles.screen}>
            {"mock" in thumb ? (
              <MockArt mock={thumb.mock} label={thumb.label} />
            ) : screen ? (
              <ScreenImage figure={screen} sizes={sizes} preload={preload} />
            ) : (
              <p aria-hidden="true" className="absolute inset-x-[8%] top-[18%] font-display text-[clamp(1rem,6cqw,2rem)] text-balance">
                {name}
              </p>
            )}
          </div>
        </div>
      )}
      {illustrative ? (
        <Illustrative className="absolute top-2.5 right-2.5 z-1 rounded-pill bg-paper/90 px-2 py-0.5 ring-1 ring-line backdrop-blur-sm" />
      ) : null}
    </div>
  );
}

export function ScreenImage({ figure, sizes, preload }: { figure: Figure; sizes: string; preload: boolean }) {
  return (
    <Image
      src={figure.image}
      alt={figure.alt}
      fill
      sizes={sizes}
      preload={preload}
      className="object-cover object-top"
    />
  );
}

// A phone is about a quarter of the frame's width.
function phoneSizes(sizes: string) {
  return sizes.replace(/(\d+(?:\.\d+)?)(vw|px)/g, (_, value: string, unit: string) => `${Math.ceil(Number(value) / 4)}${unit}`);
}

const barIcons = {
  // A padlock: a live site over HTTPS.
  lock: <path d="M4.5 7V5a3.5 3.5 0 0 1 7 0v2M3.5 7h9v6.5h-9z" />,
  // A play sign: the picture is a frame from a film.
  play: <path d="M5 3.5v9l7.5-4.5z" />,
  // A key: a private app behind a sign-in.
  private: <path d="M9.5 8.5a3.5 3.5 0 1 0-1-1L2.5 13.5h2.5v-2h2v-2h1.5z" />,
  // A box: archived work that is no longer online.
  archive: <path d="M2.5 3.5h11v3h-11zM3.5 6.5v6h9v-6M6.5 9h3" />,
  // A flask: a prototype.
  prototype: <path d="M6 2.5h4M6.75 2.5v4L3 13.5h10L9.25 6.5v-4M4.6 10.5h6.8" />,
} as const satisfies Record<ThumbBar["icon"], ReactNode>;

export function BarIcon({ icon }: { icon: ThumbBar["icon"] }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {barIcons[icon]}
    </svg>
  );
}
