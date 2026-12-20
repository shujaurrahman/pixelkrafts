import { TextLink } from "@/components/ui/text-link";
import { offeringHref, offeringLabels } from "@/content/offerings";
import type { Offering, ScreenKey } from "@/content/types";
import { OfferingSwitch } from "./offering-switch";
import { OfferingStage } from "./offering-tile";

type OfferingListProps = {
  items: readonly {
    offering: Offering;
    /** Why it fits here; the offering's own line when left out. */
    line?: string;
    /** An example closer to the reader; the offering's own screen when left out. */
    screen?: ScreenKey;
  }[];
};

/** Products or services by name, the chosen one with its screen, a line and its link. */
export function OfferingList({ items }: OfferingListProps) {
  return (
    <OfferingSwitch
      items={items.map(({ offering, line = offering.short, screen = offering.screen }) => ({
        id: offering.slug,
        name: offering.name,
        panel: (
          <div className="flex h-full flex-col">
            <OfferingStage screen={screen} className="h-[22rem] sm:h-[34rem] lg:h-auto lg:flex-1" />
            <div className="mt-4 flex items-start justify-between gap-x-8 max-sm:flex-col">
              <p className="max-w-[34em] text-pretty text-copy">{line}</p>
              <TextLink href={offeringHref(offering)} className="flex-none sm:-mt-2.5">
                {offeringLabels.more}
                <span className="sr-only">: {offering.name}</span>
              </TextLink>
            </div>
          </div>
        ),
      }))}
    />
  );
}
