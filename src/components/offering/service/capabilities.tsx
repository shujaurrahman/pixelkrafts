import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { TextLink } from "@/components/ui/text-link";
import type { Service } from "@/content/services";
import { serviceLabels } from "@/content/services/labels";
import { cx } from "@/lib/cx";

/**
 * What the service covers, as a grid of icon cards. When the cards would
 * leave a gap in the last row, a tile asks about anything the list leaves out.
 */
export function Capabilities({ ships, tone = "tint" }: { ships: Service["ships"]; tone?: "tint" | "paper" }) {
  const { items } = ships;
  const askTile = items.length % 3 !== 0;
  return (
    <Section id="capabilities" tone={tone} aria-labelledby="capabilities-heading">
      <Container>
        <SectionHeader id="capabilities-heading" eyebrow={serviceLabels.ships} title={ships.heading} lede={ships.lede} />
        <Reveal
          as="ul"
          stagger={70}
          className={cx("grid gap-4 sm:grid-cols-2", askTile ? "lg:grid-cols-4" : "lg:grid-cols-3")}
        >
          {items.map((item) => (
            <li
              key={item.title}
              className="group flex flex-col rounded-card bg-paper p-6 ring-1 ring-line transition-shadow duration-(--duration-base) hover:shadow-card hover:ring-brand/30 sm:p-7"
            >
              <span className="grid size-11 place-items-center rounded-sm bg-brand-soft text-brand transition-colors duration-(--duration-base) group-hover:bg-brand group-hover:text-paper">
                <Icon name={item.icon} className="size-5" />
              </span>
              <h3 className="mt-6 font-display text-title text-balance">{item.title}</h3>
              <p className="mt-2 text-small text-pretty text-copy">{item.body}</p>
            </li>
          ))}
          {askTile ? (
            <li className="flex flex-col justify-between rounded-card border border-dashed border-line-strong p-6 sm:p-7">
              <div>
                <span className="grid size-11 place-items-center rounded-sm bg-panel-2 text-graphite">
                  <Icon name="plus" className="size-5" />
                </span>
                <h3 className="mt-6 font-display text-title">{serviceLabels.askUs.title}</h3>
                <p className="mt-2 text-small text-pretty text-copy">{serviceLabels.askUs.body}</p>
              </div>
              <TextLink href={serviceLabels.askUs.link.href} className="mt-4 self-start text-small">
                {serviceLabels.askUs.link.label}
              </TextLink>
            </li>
          ) : null}
        </Reveal>
      </Container>
    </Section>
  );
}
