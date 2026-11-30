import type { CSSProperties } from "react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import type { Section as SectionData } from "@/content/types";
import type { Phase } from "@/content/white-label";
import { keepCompounds } from "./keep-compounds";

type PhaseListProps = SectionData<Phase> & { id?: string; labels: { locked: string } };

/**
 * How a project runs: numbered phases joined by a hairline, each ending with a
 * tag for what is locked once it is done. Down the page on phones; from 1080px
 * left to right, each phase spanning three shared rows (title, body, tag) so
 * the bodies start level and every tag takes the height of the tallest. The
 * list is static; nothing here moves on its own.
 */
export function PhaseList({ id = "phases", heading, lede, items, labels }: PhaseListProps) {
  const headingId = `${id}-heading`;
  const last = items.length - 1;

  return (
    <Section id={id} aria-labelledby={headingId}>
      <Container>
        <SectionHeader id={headingId} title={keepCompounds(heading)} lede={lede} />
        <ol
          className="grid gap-5 sm:gap-7 lg:grid-cols-(--phases) lg:grid-rows-[repeat(3,auto)] lg:gap-x-7 lg:gap-y-2.5"
          style={{ "--phases": `repeat(${items.length}, minmax(0, 1fr))` } as CSSProperties}
        >
          {items.map((phase, index) => (
            <li
              key={phase.title}
              className="relative flex flex-col items-start gap-2.5 pl-12 lg:row-span-3 lg:grid lg:grid-rows-subgrid lg:pt-11.5 lg:pl-0"
            >
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 grid size-7 place-items-center rounded-full bg-ink font-mono text-micro text-paper tabular-nums"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              {index < last ? (
                <span
                  aria-hidden="true"
                  className="absolute top-9 -bottom-5 left-[13.5px] w-px bg-line-strong lg:top-[13.5px] lg:-right-4 lg:bottom-auto lg:left-10 lg:h-px lg:w-auto"
                />
              ) : null}
              <h3 className="pt-0.5 text-title lg:pt-0">{phase.title}</h3>
              <p className="max-w-[52ch] text-pretty text-copy">{phase.body}</p>
              <p className="mt-1 self-stretch rounded-sm border border-divider bg-wash px-3.5 py-2.5 max-lg:max-w-sm sm:mt-1.5 sm:py-3 lg:mt-1">
                {/* Screen readers get "Locked: …" as one run of text: a hidden colon
                    after the visible label would pick up a stray space. */}
                <span aria-hidden="true" className="flex items-center gap-1.5 font-mono text-micro text-muted uppercase">
                  <svg
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    className="size-3 flex-none text-accent"
                  >
                    <rect x="2" y="5.5" width="8" height="5" rx="1.2" />
                    <path d="M4 5.5V4a2 2 0 0 1 4 0v1.5" />
                  </svg>
                  {labels.locked}
                </span>
                <span className="sr-only">{`${labels.locked}: `}</span>
                <span className="mt-1.5 block text-small leading-snug font-medium">{phase.locked}</span>
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
