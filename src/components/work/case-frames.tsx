import type { ReactNode } from "react";
import type { ThumbBar } from "@/content/work/thumbs";
import { cx } from "@/lib/cx";
import styles from "./case-frames.module.css";
import { BarIcon } from "./case-thumb";

type FrameProps = { className?: string; children: ReactNode };

/**
 * A browser window around a 16:10 screen. The address is decoration here: every screen's
 * alt text already names the site it shows.
 */
export function BrowserFrame({ bar, className, children }: FrameProps & { bar: ThumbBar }) {
  return (
    <div className={cx(styles.browser, className)}>
      <div aria-hidden="true" className={styles.bar}>
        <span className={styles.lights}>
          <span />
          <span />
          <span />
        </span>
        <span className={styles.address}>
          <BarIcon icon={bar.icon} />
          <span>{bar.text}</span>
        </span>
      </div>
      <div className={styles.screen}>{children}</div>
    </div>
  );
}

/** A phone around a portrait screen, with its camera island. */
export function PhoneFrame({ className, children }: FrameProps) {
  return (
    <div className={cx(styles.phone, className)}>
      <div className={styles.phoneScreen}>{children}</div>
    </div>
  );
}
