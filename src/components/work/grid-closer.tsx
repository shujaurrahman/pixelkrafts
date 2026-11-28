import { ButtonLink } from "@/components/ui/button-link";
import { workPage } from "@/content/work/work-page";
import { cx } from "@/lib/cx";
import styles from "./case-thumb.module.css";

/**
 * The case grid's last tile: the same violet well as every card, holding an empty browser
 * window drawn in dashes, then an invitation to start the next project. It fills the gap
 * the last row would otherwise leave, and reads as the list continuing rather than ending.
 */
export function GridCloser() {
  const { closer } = workPage.explorer;
  return (
    <article data-thumb-host className="flex h-full flex-col rounded-panel bg-paper ring-1 ring-line">
      <div aria-hidden="true" className={cx("wash-panel m-1.5 rounded-card", styles.well)}>
        <div className={styles.dots} />
        <div className={cx(styles.browser, styles.draft)}>
          <div className={styles.bar}>
            <div className={styles.lights}>
              <span />
              <span />
              <span />
            </div>
            <div className={styles.address}>
              <span>{closer.address}</span>
            </div>
          </div>
          <div className={styles.screen}>
            <span className={styles.plus}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" focusable="false">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col px-6 pt-5 pb-6">
        <p className="flex items-center gap-2 font-mono text-micro text-muted uppercase">
          <span aria-hidden="true" className="signal-dot flex-none" />
          {closer.eyebrow}
        </p>
        <h3 className="mt-4 font-display text-heading text-balance">{closer.heading}</h3>
        <p className="mt-3.5 max-w-[38ch] text-small text-pretty text-copy">{closer.lede}</p>
        <div className="mt-auto pt-6">
          <ButtonLink href={closer.link.href} size="small">
            {closer.link.label}
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
