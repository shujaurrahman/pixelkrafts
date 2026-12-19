import type { CSSProperties } from "react";
import { PlayGate } from "@/components/motion/play-gate";
import { AppWindow } from "@/components/ui/app-window";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Section, type Tone } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { TextLink } from "@/components/ui/text-link";
import type { Cta } from "@/content/types";
import { cx } from "@/lib/cx";
import styles from "./check-section.module.css";

export type CheckList = {
  heading: string;
  lede?: string;
  link?: Cta;
  /** The name in the window's title bar. */
  window: string;
  items: readonly { title: string; note: string }[];
};

type CheckSectionProps = CheckList & {
  id: string;
  tone?: Tone;
  /** Puts the window on the left from 1080px. */
  flip?: boolean;
};

/** A short heading beside a window that ticks off one line after another. */
export function CheckSection({ id, heading, lede, link, window: title, items, tone, flip = false }: CheckSectionProps) {
  const headingId = `${id}-heading`;

  return (
    <Section id={id} tone={tone} aria-labelledby={headingId}>
      <Container className="grid items-center gap-y-8 lg:grid-cols-2 lg:gap-x-20">
        <div className={flip ? "lg:order-2" : undefined}>
          <SectionHeader id={headingId} title={heading} lede={lede} className="mb-0!" />
          {link ? (
            <TextLink href={link.href} arrow className="mt-4 sm:mt-6">
              {link.label}
            </TextLink>
          ) : null}
        </div>
        <PlayGate>
          <AppWindow title={title} className="rounded-[12px]">
            <ul className="px-5 py-2 sm:px-8 sm:py-4">
              {items.map((item, index) => (
                <li key={item.title} className="flex items-center gap-4 border-b border-line py-3.5 last:border-b-0 sm:py-4">
                  <span
                    aria-hidden="true"
                    className={cx(styles.tick, "grid size-6 flex-none place-items-center rounded-full bg-brand text-paper")}
                    style={{ "--i": index } as CSSProperties}
                  >
                    <Icon name="check" className="size-3.5" stroke={2.5} />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-6">
                    <span className="font-medium text-ink">{item.title}</span>
                    <span className="text-small text-slate">{item.note}</span>
                  </span>
                </li>
              ))}
            </ul>
          </AppWindow>
        </PlayGate>
      </Container>
    </Section>
  );
}
