import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { SmartLink } from "@/components/ui/smart-link";
import { TextLink } from "@/components/ui/text-link";
import type { homePage } from "@/content/home";
import { offeringBySlug, offeringHref } from "@/content/offerings";
import type { Href, IconName } from "@/content/types";
import { cx } from "@/lib/cx";

type HomeOfferingsProps = (typeof homePage)["offerings"];
type Offer = { name: string; icon: IconName; short: string; href: Href };

/**
 * What we do, numbered 01 to 07 after Antino's services grid: every service from
 * its own page, then white-label work across the full width. Each cell is one link.
 */
export function HomeOfferings({ eyebrow, eyebrowDetail, heading, accent, link, services, extra }: HomeOfferingsProps) {
  const offers: Offer[] = services.map((slug) => {
    const offering = offeringBySlug(slug);
    return { name: offering.name, icon: offering.icon, short: offering.short, href: offeringHref(offering) };
  });

  return (
    <Section id="what-we-do" tone="tint" aria-labelledby="offerings-heading">
      <Container>
        <SectionHeader
          id="offerings-heading"
          eyebrow={eyebrow}
          eyebrowDetail={eyebrowDetail}
          title={heading}
          accent={accent}
          action={<TextLink href={link.href}>{link.label}</TextLink>}
        />
        {/* The grid rises as one: its cells share hairline gaps that would show grey if they rose apart. */}
        <Reveal as="ol" className="grid gap-px overflow-hidden rounded-panel bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-3">
          {offers.map((offer, index) => (
            <li key={offer.href} className="bg-paper">
              <OfferLink offer={offer} number={index + 1} />
            </li>
          ))}
          <li className="bg-paper sm:col-span-2 lg:col-span-3">
            <OfferLink offer={extra} number={offers.length + 1} wide />
          </li>
        </Reveal>
      </Container>
    </Section>
  );
}

function OfferLink({ offer, number, wide = false }: { offer: Offer; number: number; wide?: boolean }) {
  return (
    <SmartLink
      href={offer.href}
      className={cx(
        "group/offer relative isolate flex h-full gap-x-6 gap-y-4 overflow-hidden p-6 transition-colors duration-(--duration-base) focus-visible:-outline-offset-2 sm:p-7 lg:p-8",
        wide ? "flex-col md:flex-row md:items-center" : "flex-col",
        // On phones the icon sits beside the name with the number under it, so
        // each cell is a short row rather than a tall card, and the words keep the width.
        "max-sm:grid max-sm:grid-cols-[2.75rem_minmax(0,1fr)] max-sm:content-start max-sm:gap-x-4 max-sm:gap-y-2 max-sm:p-5",
      )}
    >
      {/* A violet wash that rises from the bottom on hover. */}
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 translate-y-full bg-[radial-gradient(120%_90%_at_0%_100%,rgb(150_110_255/0.14),transparent_70%)] transition-transform duration-(--duration-slow) ease-out group-hover/offer:translate-y-0 group-focus-visible/offer:translate-y-0 motion-reduce:transition-none"
      />
      <span className={cx("flex items-center justify-between gap-4 max-sm:contents", wide && "md:contents")}>
        <span className="font-mono text-caption text-slate transition-colors duration-(--duration-base) group-hover/offer:text-brand max-sm:col-start-1 max-sm:row-start-2 max-sm:justify-self-center md:order-first">
          {String(number).padStart(2, "0")}
        </span>
        <span
          className={cx(
            "grid size-11 place-items-center rounded-sm bg-panel-2 text-brand transition-[background-color,color,scale] duration-(--duration-base) group-hover/offer:bg-brand group-hover/offer:text-paper group-focus-visible/offer:bg-brand group-focus-visible/offer:text-paper max-sm:col-start-1 max-sm:row-start-1 motion-safe:group-hover/offer:scale-105",
            wide && "md:order-first",
          )}
        >
          <Icon name={offer.icon} className="size-5" />
        </span>
      </span>
      <span
        className={cx(
          "flex flex-col gap-2 max-sm:col-start-2 max-sm:row-span-2 max-sm:row-start-1 max-sm:gap-1",
          wide ? "md:flex-1 md:flex-row md:items-baseline md:gap-8" : "flex-1 max-sm:mt-0.5 sm:mt-6",
        )}
      >
        <span className={cx("font-display text-heading text-balance", wide && "md:w-[22rem] md:flex-none")}>{offer.name}</span>
        <span className="max-w-[34rem] text-small text-pretty text-copy">{offer.short}</span>
      </span>
      <span
        aria-hidden="true"
        className="flex items-center gap-2 text-small font-medium text-brand transition-transform max-sm:hidden duration-(--duration-base) ease-out group-hover/offer:translate-x-1 motion-reduce:transition-none"
      >
        <span className="h-px w-6 bg-current transition-[width] duration-(--duration-base) group-hover/offer:w-9" />
        <Icon name="arrow" className="size-4" />
      </span>
    </SmartLink>
  );
}
