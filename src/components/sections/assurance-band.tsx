import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import type { Cta, IconName } from "@/content/types";
import { cx } from "@/lib/cx";

type AssuranceBandProps = {
  eyebrow: string;
  heading: string;
  accent: string;
  items: readonly { icon: IconName; title: string; body: string; link?: Cta }[];
};

/**
 * Practices we follow on every project, each linked to the page that sets it out. These
 * are working practices, not certificates; certified standards can join the row later.
 */
export function AssuranceBand({ eyebrow, heading, accent, items }: AssuranceBandProps) {
  return (
    <Section id="assurance" tone="ink" className="relative isolate overflow-hidden" aria-labelledby="assurance-heading">
      <span aria-hidden="true" className="ink-grid absolute inset-0 -z-10 [mask-image:radial-gradient(70%_80%_at_50%_0%,#000,transparent)]" />
      <Container>
        <Reveal stagger={90} className="mb-8 max-w-[46rem] sm:mb-12">
          <Eyebrow className="mb-3 sm:mb-5">{eyebrow}</Eyebrow>
          <h2 id="assurance-heading" className="text-display text-balance">
            {heading} <span className="text-brand-bright">{accent}</span>
          </h2>
        </Reveal>
        <Reveal as="ul" stagger={80} className="grid gap-px overflow-hidden rounded-panel bg-on-ink-line ring-1 ring-on-ink-line sm:grid-cols-2 lg:grid-cols-5">
          {/* On a phone the icon moves beside the title, so five practices read as a
              short list rather than five tall tiles. */}
          {items.map((item) => (
            <li
              key={item.title}
              className="flex flex-col gap-3 bg-ink p-6 max-sm:grid max-sm:grid-cols-[2.5rem_minmax(0,1fr)] max-sm:gap-x-4 max-sm:gap-y-0 max-sm:p-5 lg:p-7"
            >
              <span className="relative mb-3 grid size-12 max-sm:row-span-3 max-sm:mb-0 max-sm:size-10 place-items-center rounded-full bg-brand/20 text-brand-bright ring-1 ring-brand-bright/40">
                <span aria-hidden="true" className="absolute -inset-1.5 rounded-full border border-dashed border-brand-bright/25" />
                <Icon name={item.icon} className="size-5" />
              </span>
              <h3 className="font-display text-title text-balance text-paper max-sm:col-start-2 max-sm:self-center">{item.title}</h3>
              <p className={cx("max-sm:col-start-2 max-sm:mt-1.5", item.link ? "text-small text-pretty text-copy" : "font-mono text-caption break-all text-copy")}>
                {item.body}
              </p>
              {item.link ? (
                <TextLink href={item.link.href} className="mt-auto text-small text-brand-bright max-sm:col-start-2 max-sm:mt-2 max-sm:justify-self-start">
                  {item.link.label}
                </TextLink>
              ) : null}
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
