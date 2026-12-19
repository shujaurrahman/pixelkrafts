import Image from "next/image";
import { SmartLink } from "@/components/ui/smart-link";
import { industryHref, type Industry } from "@/content/industries";

type IndustryTileProps = { industry: Industry; as?: "h2" | "h3" };

/** An industry as its photo with the name over the foot. The whole tile is the link. */
export function IndustryTile({ industry, as: Heading = "h3" }: IndustryTileProps) {
  return (
    <article className="zoom-host sweep-host relative overflow-hidden rounded-[12px] bg-panel-2 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-(--tone-focus)">
      <Image
        src={industry.photo.image}
        alt=""
        placeholder="blur"
        sizes="(width < 760px) 50vw, 430px"
        className="zoom-media aspect-square w-full object-cover sm:aspect-[4/3]"
        style={{ objectPosition: industry.photo.focus }}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/15 to-transparent" />
      <Heading className="absolute inset-x-0 bottom-0 p-4 text-body font-medium text-balance text-paper sm:p-6 sm:text-title">
        <SmartLink href={industryHref(industry.slug)} className="after:absolute after:-top-[100vh] after:inset-x-0 after:bottom-0 focus-visible:outline-none">
          <span className="sweep">{industry.label}</span>
        </SmartLink>
      </Heading>
    </article>
  );
}
