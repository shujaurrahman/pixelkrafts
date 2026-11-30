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
 * Phones keep two cards to a row, as the desktop grid does, with a smaller icon
 * and less padding, so the list reads as a grid rather than a long column.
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
          className={cx("grid grid-cols-2 gap-3 sm:gap-4", askTile ? "lg:grid-cols-4" : "lg:grid-cols-3")}
        >
          {items.map((item) => (
            <li
              key={item.title}
              className="group flex flex-col rounded-card bg-paper p-4 ring-1 ring-line transition-shadow duration-(--duration-base) hover:shadow-card hover:ring-brand/30 sm:p-7"
            >
              <span className="grid size-9 place-items-center rounded-sm bg-brand-soft text-brand transition-colors duration-(--duration-base) group-hover:bg-brand group-hover:text-paper sm:size-11">
                <Icon name={item.icon} className="size-4.5 sm:size-5" />
              </span>
              <h3 className="mt-3 font-display text-balance max-sm:text-[1.0625rem] max-sm:leading-snug sm:mt-6 sm:text-title">{item.title}</h3>
              <p className="mt-1.5 text-caption text-pretty text-copy sm:mt-2 sm:text-small">{item.body}</p>
            </li>
          ))}
          {askTile ? (
            // On a phone an odd count leaves the tile alone on its row, so it spans the row.
            <li
              className={cx(
                "flex flex-col justify-between rounded-card border border-dashed border-line-strong p-4 sm:p-7",
                items.length % 2 === 0 && "max-sm:col-span-2",
              )}
            >
              <div>
                <span className="grid size-9 place-items-center rounded-sm bg-panel-2 text-graphite sm:size-11">
                  <Icon name="plus" className="size-4.5 sm:size-5" />
                </span>
                <h3 className="mt-3 font-display max-sm:text-[1.0625rem] max-sm:leading-snug sm:mt-6 sm:text-title">{serviceLabels.askUs.title}</h3>
                <p className="mt-1.5 text-caption text-pretty text-copy sm:mt-2 sm:text-small">{serviceLabels.askUs.body}</p>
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
