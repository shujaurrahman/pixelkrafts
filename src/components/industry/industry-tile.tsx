import Image from "next/image";
import { SmartLink } from "@/components/ui/smart-link";
import { industryHref, type Industry } from "@/content/industries";
import { cx } from "@/lib/cx";

type IndustryTileProps = {
  industry: Industry;
  /** Fills two columns of the grid, as tall as the tiles beside it. */
  wide?: boolean;
};

/** An industry as its photo with the name over the foot. The whole tile is the link. */
export function IndustryTile({ industry, wide }: IndustryTileProps) {
  return (
    <article
      className={cx(
        "zoom-host sweep-host relative overflow-hidden rounded-[12px] bg-panel-2 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-(--tone-focus)",
        wide ? "aspect-[16/10] sm:aspect-[5/2] lg:aspect-auto lg:h-full" : "aspect-square sm:aspect-[4/3] lg:aspect-[4/5]",
      )}
    >
      <Image
        src={industry.photo.image}
        alt=""
        fill
        placeholder="blur"
        sizes={wide ? "(width < 1080px) 100vw, 650px" : "(width < 1080px) 50vw, 600px"}
        className="zoom-media object-cover"
        style={{ objectPosition: industry.photo.focus }}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/15 to-transparent" />
      <h2 className="absolute inset-x-0 bottom-0 p-4 text-body font-medium text-balance text-paper sm:p-6 sm:text-title">
        <SmartLink href={industryHref(industry.slug)} className="after:absolute after:-top-[100vh] after:inset-x-0 after:bottom-0 focus-visible:outline-none">
          <span className="sweep">{industry.label}</span>
        </SmartLink>
      </h2>
    </article>
  );
}
