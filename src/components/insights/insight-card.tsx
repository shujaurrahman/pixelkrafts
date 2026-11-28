import Link from "next/link";
import { type AnchoredHeading, anchorHeadings } from "@/components/legal/prose";
import { proseLabels } from "@/content/blocks";
import type { insights } from "@/content/insights";
import { cx } from "@/lib/cx";
import styles from "./insight-card.module.css";
import { PublishedDate } from "./published-date";

export type Insight = (typeof insights)[number];

type InsightCardProps = {
  post: Insight;
  readingTime: string;
  /** The first card on /insights: from 1080px its cover sits beside the words, under a larger title. */
  lead?: boolean;
};

const coverTones = {
  ink: "tone-ink",
  tint: "tone-tint ring-1 ring-line ring-inset",
} as const;

// The cover lists this many of the article's sections, then counts the rest.
const outlineLength = 3;

/** A section's number in a column of its own. An unnumbered section leaves it empty, so the labels line up. */
function SectionNumber({ number }: { number?: string }) {
  return <span className="w-[2ch] shrink-0 text-accent tabular-nums">{number}</span>;
}

/**
 * An article in a grid: a brand cover with the post's topic and the start of
 * its outline, then the date, title and excerpt. Every post gets the same
 * cover, so cards line up; the legacy artwork shows only on the article itself.
 * A wide card, as in a two-up row, gets a flatter cover so it does not outweigh
 * the words. The title's link covers the whole card.
 */
export function InsightCard({ post, readingTime, lead = false }: InsightCardProps) {
  const sections = anchorHeadings(post.blocks).filter(
    (block): block is AnchoredHeading => block.type === "heading" && block.level === 2,
  );
  const outline = sections.slice(0, outlineLength);
  const rest = sections.length - outline.length;
  const numbered = outline.some((section) => section.number);

  return (
    <article
      className={cx(
        styles.card,
        "group sweep-host relative @container flex flex-col rounded-card has-[h3_a:focus-visible]:outline-2 has-[h3_a:focus-visible]:outline-offset-[6px] has-[h3_a:focus-visible]:outline-brand",
        lead && "lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-x-10",
      )}
    >
      <div
        className={cx(
          styles.cover,
          coverTones[post.coverTone],
          "relative flex aspect-[16/10] flex-col overflow-hidden rounded-card p-5 sm:p-6 @min-[32rem]:aspect-[5/2]",
        )}
      >
        <p className="relative flex items-center gap-2.5 font-mono text-micro uppercase">
          <span aria-hidden="true" className="signal-dot" />
          {post.categories[0]}
        </p>
        {outline.length ? (
          <ol className="relative mt-auto divide-y divide-divider border-t border-divider font-mono text-micro uppercase">
            {outline.map((section) => (
              <li key={section.id} className="flex gap-3 py-2">
                {numbered ? <SectionNumber number={section.number} /> : null}
                <span className="truncate">{section.label}</span>
              </li>
            ))}
            {rest > 0 ? (
              <li className="flex gap-3 py-2 text-muted">
                {numbered ? <SectionNumber /> : null}
                {proseLabels.moreSections.replace("{count}", String(rest))}
              </li>
            ) : null}
          </ol>
        ) : null}
      </div>
      <div className={cx("mt-5", lead && "lg:mt-0")}>
        <p className="font-mono text-micro text-muted uppercase tabular-nums">
          <PublishedDate published={post.published} />
          <span aria-hidden="true" className="mx-2">
            ·
          </span>
          {readingTime}
        </p>
        <h3
          className={cx(
            "mt-2.5 text-title text-pretty transition-colors duration-(--duration-fast) ease-out group-hover:text-accent",
            lead && "lg:text-heading",
          )}
        >
          <Link href={`/insights/${post.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            <span className="sweep">{post.title}</span>
          </Link>
        </h3>
        <p className="mt-3 text-small text-pretty text-copy">{post.excerpt}</p>
      </div>
    </article>
  );
}
