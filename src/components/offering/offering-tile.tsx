import { Illustrative } from "@/components/ui/illustrative";
import { SmartLink } from "@/components/ui/smart-link";
import { offeringHref } from "@/content/offerings";
import type { Offering, ScreenKey } from "@/content/types";
import { cx } from "@/lib/cx";
import { OfferingScreen } from "./screens";

/** A drawn example screen on a soft stage, tagged as an example. It runs off the foot when the stage is shorter. */
export function OfferingStage({ screen, className }: { screen: ScreenKey; className?: string }) {
  return (
    <div className={cx("relative overflow-hidden rounded-[12px] bg-panel-2 px-4 pt-11 sm:px-10 sm:pt-14", className)}>
      <Illustrative className="absolute top-4 right-4 sm:top-5 sm:right-5" />
      <OfferingScreen screen={screen} />
    </div>
  );
}

type OfferingTileProps = {
  offering: Pick<Offering, "kind" | "slug" | "name" | "short" | "screen">;
  as?: "h2" | "h3";
};

/** A product or service shown by its screen, with its name and one line under it. The whole tile is the link. */
export function OfferingTile({ offering, as: Heading = "h3" }: OfferingTileProps) {
  return (
    <article className="sweep-host relative">
      <OfferingStage screen={offering.screen} className="h-[19rem] sm:h-[27rem]" />
      <Heading className="mt-4 text-title sm:mt-5 sm:text-heading">
        <SmartLink href={offeringHref(offering)} className="after:absolute after:inset-0 after:rounded-[12px]">
          <span className="sweep">{offering.name}</span>
        </SmartLink>
      </Heading>
      <p className="mt-1 max-w-[34em] text-pretty text-copy">{offering.short}</p>
    </article>
  );
}
