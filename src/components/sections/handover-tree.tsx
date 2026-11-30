import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import type { FileEntry, Handover as HandoverData } from "@/content/types";
import { cx } from "@/lib/cx";

type HandoverTreeProps = {
  tree: readonly FileEntry[];
  /** The root folder at the top of the listing; it also names the list. */
  folder?: string;
  id?: string;
  className?: string;
};

/**
 * What the client owns at handover, drawn as a folder listing on an ink
 * panel: the root folder, then each entry on a branch of the tree, with
 * what it is beside it from 600px.
 */
export function HandoverTree({ tree, folder = "handover/", id = "handover-tree", className = "" }: HandoverTreeProps) {
  const rootId = `${id}-root`;
  return (
    <div
      className={cx(
        "tone-ink overflow-hidden rounded-panel shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_32px_64px_-36px_rgb(11_11_15/0.55)]",
        className,
      )}
    >
      <div aria-hidden="true" className="flex h-10 items-center gap-1.5 border-b border-on-ink-line-soft bg-white/3 px-4">
        <i className="size-2.5 rounded-full bg-white/12" />
        <i className="size-2.5 rounded-full bg-white/12" />
        <i className="size-2.5 rounded-full bg-white/12" />
      </div>
      <div className="px-5 pt-4 pb-5 font-mono text-caption leading-5 sm:px-6">
        <p id={rootId} className="flex items-center gap-2 py-1.5 font-medium">
          <Glyph name="folder" className="text-accent" />
          {folder}
        </p>
        {/* Each entry draws its stretch of the trunk and its own branch; the
            last stops the trunk at its branch. */}
        <ul aria-labelledby={rootId}>
          {tree.map((entry) => {
            const isFolder = entry.name.endsWith("/");
            return (
              <li
                key={entry.name}
                className={cx(
                  "relative grid gap-0.5 py-[7px] pl-8 sm:grid-cols-[11.5rem_minmax(0,1fr)] sm:gap-6",
                  "before:absolute before:top-0 before:left-[7px] before:h-full before:w-px before:bg-on-ink-line last:before:h-[17px]",
                  "after:absolute after:top-[17px] after:left-[7px] after:h-px after:w-4 after:bg-on-ink-line",
                )}
              >
                <code className="flex items-center gap-2 whitespace-nowrap">
                  <Glyph name={isFolder ? "folder" : "file"} className={isFolder ? "text-accent" : "text-muted"} />
                  {entry.name}
                </code>
                <span className="pl-6 font-sans text-small leading-5 text-muted sm:pl-0">{entry.description}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

const glyphs = {
  folder: "M2 4.5a1 1 0 0 1 1-1h3.25l1.5 1.5H13a1 1 0 0 1 1 1v5.5a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1Z",
  file: "M4.5 2h4.25L12 5.25V13a1 1 0 0 1-1 1H4.5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1ZM8.5 2v3.5H12",
} as const;

function Glyph({ name, className }: { name: keyof typeof glyphs; className: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cx("size-4 flex-none", className)}
    >
      <path d={glyphs[name]} />
    </svg>
  );
}

type HandoverProps = HandoverData & { id?: string };

/** The handover as a section: heading, what moves to the client and the list beside the tree. */
export function Handover({ id = "handover", heading, lede, tree, list }: HandoverProps) {
  const headingId = `${id}-heading`;
  return (
    <Section id={id} aria-labelledby={headingId}>
      <Container className="grid gap-6 sm:gap-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-16">
        <div>
          <SectionHeader id={headingId} title={heading} lede={lede} className="mb-6 sm:mb-8" />
          {list.length ? (
            <ul className="border-b border-divider">
              {list.map((item) => (
                <li key={item.title} className="border-t border-divider py-3 text-small sm:py-3.5">
                  <span className="font-medium">{item.title}</span>
                  {item.body ? <span className="block text-muted">{item.body}</span> : null}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <HandoverTree tree={tree} id={`${id}-tree`} />
      </Container>
    </Section>
  );
}
