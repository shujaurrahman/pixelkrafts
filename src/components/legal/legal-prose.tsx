import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { type Block, proseLabels } from "@/content/blocks";
import { cx } from "@/lib/cx";
import { type AnchoredHeading, anchorHeadings, Prose } from "./prose";

type LegalProseProps = {
  id?: string;
  blocks: readonly Block[];
  /**
   * Lists the sections: beside the text from 1080px, and in a disclosure above
   * it below that. A text with fewer than three sections goes without.
   */
  toc?: boolean;
  /** Set above the first block, such as an article's cover. */
  lead?: ReactNode;
};

/** The body of a legal page or an article: one reading column, with an optional list of sections. */
export function LegalProse({ id = "body", blocks, toc = false, lead }: LegalProseProps) {
  const anchored = anchorHeadings(blocks);
  const sections = anchored.filter(
    (block): block is AnchoredHeading => block.type === "heading" && block.level === 2,
  );
  const listed = toc && sections.length >= 3;

  return (
    <Section id={id} spacing="compact" divider>
      <Container>
        <div className={cx("grid gap-y-8", listed && "lg:grid-cols-[minmax(0,42rem)_minmax(0,15rem)] lg:gap-x-20")}>
          {listed ? <Toc sections={sections} /> : null}
          <div className="min-w-0 lg:col-start-1 lg:row-start-1">
            {lead}
            <Prose blocks={anchored} />
          </div>
        </div>
      </Container>
    </Section>
  );
}

// The same list twice: in a disclosure on small screens and as a sticky column
// on large ones. Only one is displayed, so assistive tech meets one list. A
// column longer than the window scrolls on its own, so its last links stay
// reachable; its padding, cancelled by the margin, keeps focus rings unclipped.
function Toc({ sections }: { sections: readonly AnchoredHeading[] }) {
  // When some sections are numbered, the numbers take a column of their own and
  // an unnumbered one (an article's introduction) leaves it empty.
  const numbered = sections.some((section) => section.number);
  const list = (
    <ol>
      {sections.map((section) => (
        <li key={section.id}>
          <a
            href={`#${section.id}`}
            className="flex min-h-hit items-baseline gap-3 py-2.5 text-small text-muted hover:text-accent"
          >
            {numbered ? (
              <span className="w-[2ch] shrink-0 font-mono text-caption tabular-nums">{section.number}</span>
            ) : null}
            <span>{section.label}</span>
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <nav
      aria-label={proseLabels.toc}
      className="max-w-(--container-prose) lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:col-start-2 lg:row-start-1 lg:-m-1 lg:max-h-[calc(100dvh-var(--header-h)-4rem)] lg:max-w-none lg:self-start lg:overflow-y-auto lg:p-1"
    >
      <details className="group rounded-panel border border-line bg-paper lg:hidden">
        <summary className="flex min-h-hit cursor-pointer list-none items-center justify-between gap-4 px-4 py-2.5 text-small font-medium [&::-webkit-details-marker]:hidden">
          {proseLabels.toc}
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="size-4 shrink-0 text-muted group-open:rotate-180"
          >
            <path d="m4 6 4 4 4-4" />
          </svg>
        </summary>
        <div className="border-t border-divider px-4 py-1.5">{list}</div>
      </details>
      <div className="hidden lg:block">
        <p aria-hidden="true" className="font-mono text-micro text-muted uppercase">
          {proseLabels.toc}
        </p>
        <div className="mt-3 border-s border-divider ps-4">{list}</div>
      </div>
    </nav>
  );
}
