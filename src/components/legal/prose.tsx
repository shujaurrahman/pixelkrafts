import { Fragment } from "react";
import { SmartLink } from "@/components/ui/smart-link";
import { type Block, proseLabels, type Span } from "@/content/blocks";
import { cx } from "@/lib/cx";
import styles from "./prose.module.css";

/** A heading with the id its section is linked by, and its number split off. */
export type AnchoredHeading = Extract<Block, { type: "heading" }> & {
  id: string;
  number?: string;
  label: string;
};

type ProseBlock = Exclude<Block, { type: "heading" }> | AnchoredHeading;

// Legal sections and most article sections are numbered as "1. Title".
const numbered = /^(\d+)\.\s+(.+)$/;

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/^[a-z]\.\s+/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Gives every heading an id made from its words. The number stays out of the
 * id, so renumbering keeps old links working, and a repeated heading (an
 * article's "Myth" and "Reality") takes a suffix.
 */
export function anchorHeadings(blocks: readonly Block[]): readonly ProseBlock[] {
  const seen = new Map<string, number>();
  return blocks.map((block) => {
    if (block.type !== "heading") return block;
    const match = numbered.exec(block.text);
    const label = match?.[2] ?? block.text;
    const base = slugify(label) || "section";
    const count = (seen.get(base) ?? 0) + 1;
    seen.set(base, count);
    return { ...block, id: count > 1 ? `${base}-${count}` : base, number: match?.[1], label };
  });
}

/** Renders article and legal blocks at a reading measure of about 68 characters. */
export function Prose({ blocks, className }: { blocks: readonly ProseBlock[]; className?: string }) {
  return (
    <div className={cx(styles.flow, "max-w-(--container-prose) leading-[1.65] text-copy", className)}>
      {blocks.map((block, index) => (
        <ProseBlockView key={index} block={block} />
      ))}
    </div>
  );
}

function ProseBlockView({ block }: { block: ProseBlock }) {
  switch (block.type) {
    case "heading":
      return <Heading heading={block} />;
    case "paragraph":
      return (
        <p className="text-pretty">
          {block.spans.map((span, index) => (
            <SpanView key={index} span={span} />
          ))}
        </p>
      );
    case "quote":
      return (
        <blockquote className="border-s-2 border-accent ps-5 font-display text-title text-pretty text-ink">
          {block.text}
        </blockquote>
      );
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List>
          {block.items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </List>
      );
    }
  }
}

// The link to each section appears on hover and on keyboard focus. It follows the
// heading's last word, so it wraps with the heading rather than holding a column.
function Heading({ heading }: { heading: AnchoredHeading }) {
  const Tag = heading.level === 2 ? "h2" : "h3";
  return (
    <div data-heading={heading.level} className="group/heading text-balance">
      <Tag
        id={heading.id}
        className={cx(
          "inline text-ink",
          heading.level === 2 ? "text-heading" : "text-title",
        )}
      >
        {/* The space keeps the number apart from the words in the heading's accessible name. */}
        {heading.number ? (
          <>
            <span className="me-[0.2em] text-muted tabular-nums">{heading.number}.</span>{" "}
          </>
        ) : null}
        {heading.label}
      </Tag>
      <a
        href={`#${heading.id}`}
        className="relative ms-1.5 inline-block rounded-xs px-1 font-medium text-muted opacity-0 group-hover/heading:opacity-100 after:absolute after:-inset-x-3.5 after:-inset-y-3 hover:text-accent focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
      >
        <span aria-hidden="true">#</span>
        <span className="sr-only">{`${proseLabels.anchor}: ${heading.label}`}</span>
      </a>
    </div>
  );
}

function SpanView({ span }: { span: Span }) {
  if (typeof span === "string") return <Lines text={span} />;
  if ("href" in span) {
    return (
      <SmartLink
        href={span.href}
        className="font-medium text-accent underline decoration-accent/40 decoration-1 underline-offset-[0.2em] hover:decoration-current"
      >
        <Lines text={span.text} />
      </SmartLink>
    );
  }
  return (
    <strong>
      <Lines text={span.text} />
    </strong>
  );
}

// A "\n" in the text is a line break the author typed.
function Lines({ text }: { text: string }) {
  return text.split("\n").map((line, index) => (
    <Fragment key={index}>
      {index > 0 ? <br /> : null}
      {line}
    </Fragment>
  ));
}
