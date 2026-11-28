import Link from "next/link";
import type { CaseSlug } from "@/content/types";
import { casePage } from "@/content/work/case-page";
import { workPage, type WorkCard } from "@/content/work/work-page";
import { cx } from "@/lib/cx";

/** The cases either side of this one in the work page's order, wrapping at both ends. */
function neighbours(slug: CaseSlug) {
  const cards = workPage.explorer.items;
  const index = cards.findIndex((card) => card.slug === slug);
  return {
    previous: cards[(index - 1 + cards.length) % cards.length],
    next: cards[(index + 1) % cards.length],
  };
}

function PagerLink({ card, direction }: { card: WorkCard; direction: "previous" | "next" }) {
  const next = direction === "next";
  return (
    <Link
      href={`/work/${card.slug}`}
      rel={next ? "next" : "prev"}
      className={cx(
        "group/pager flex h-full min-h-hit flex-col gap-1.5 border-t border-divider py-6 transition-colors duration-(--duration-fast) ease-out hover:text-accent",
        next && "sm:items-end sm:text-end",
      )}
    >
      <span className="flex items-center gap-2 font-mono text-micro text-muted uppercase">
        {next ? null : <Arrow direction="previous" />}
        {next ? casePage.labels.next : casePage.labels.previous}
        {next ? <Arrow direction="next" /> : null}
      </span>
      <span className="mt-1 text-small font-medium text-muted">{card.name}</span>
      <span className="font-display text-title text-balance">{card.title}</span>
    </Link>
  );
}

function Arrow({ direction }: { direction: "previous" | "next" }) {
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
      className={cx(
        "size-4 flex-none transition-transform duration-(--duration-base) ease-out motion-reduce:transition-none",
        direction === "next" ? "group-hover/pager:translate-x-[3px]" : "-scale-x-100 group-hover/pager:-translate-x-[3px]",
      )}
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

/** Previous and next case links, stacked on phones and side by side from 600px. */
export function CasePager({ slug }: { slug: CaseSlug }) {
  const { previous, next } = neighbours(slug);
  return (
    <nav aria-label={casePage.labels.pager} className="mt-section">
      <ul className="grid border-b border-divider sm:grid-cols-2 sm:gap-x-10">
        <li>
          <PagerLink card={previous} direction="previous" />
        </li>
        <li>
          <PagerLink card={next} direction="next" />
        </li>
      </ul>
    </nav>
  );
}
