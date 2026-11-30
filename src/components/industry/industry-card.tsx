import Image from "next/image";
import { Icon } from "@/components/ui/icon";
import { SmartLink } from "@/components/ui/smart-link";
import { industryHref, industryLabels, resolveOffering, type Industry } from "@/content/industries";
import { cx } from "@/lib/cx";

type IndustryCardProps = { industry: Industry; as?: "h2" | "h3"; className?: string };

/** An industry as a photo card: its photo, name, one line and what we would build first. The whole card links to its page. */
export function IndustryCard({ industry, as: Heading = "h3", className }: IndustryCardProps) {
  const build = industry.build.flatMap(({ slug }) => resolveOffering(slug) ?? []);

  return (
    <article
      className={cx(
        "group/card lift zoom-host sweep-host relative flex h-full flex-col overflow-hidden rounded-card bg-paper ring-1 ring-line",
        "has-[h3_a:focus-visible]:outline-2 has-[h3_a:focus-visible]:outline-offset-2 has-[h3_a:focus-visible]:outline-(--tone-focus)",
        "has-[h2_a:focus-visible]:outline-2 has-[h2_a:focus-visible]:outline-offset-2 has-[h2_a:focus-visible]:outline-(--tone-focus)",
        className,
      )}
    >
      <div className="relative overflow-hidden bg-panel-2">
        <Image
          src={industry.photo.image}
          alt=""
          placeholder="blur"
          sizes="(min-width: 1080px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="zoom-media aspect-[3/2] w-full object-cover"
          style={{ objectPosition: industry.photo.focus }}
        />
        <span className="absolute top-4 left-4 grid size-11 place-items-center rounded-sm bg-paper text-brand shadow-card">
          <Icon name={industry.icon} className="size-5.5" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <Heading className="font-display text-title text-balance">
          <SmartLink href={industryHref(industry.slug)} className="after:absolute after:inset-0 focus-visible:outline-none">
            {industry.label}
          </SmartLink>
        </Heading>
        <p className="mt-2 text-small text-pretty text-copy">{industry.short}</p>
        <p className="mt-4 font-mono text-micro text-slate uppercase sm:mt-5">{industryLabels.first}</p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {build.map((offering) => (
            <li key={offering.slug} className="rounded-pill bg-panel-2 px-2.5 py-1 text-caption text-copy">
              {offering.name}
            </li>
          ))}
        </ul>
        <span
          aria-hidden="true"
          className="mt-auto inline-flex items-center gap-1.5 pt-4 text-small sm:pt-6 font-medium text-ink transition-colors duration-(--duration-base) group-hover/card:text-brand"
        >
          <span className="sweep">{industryLabels.explore}</span>
          <span className="transition-transform duration-(--duration-base) ease-out group-hover/card:translate-x-1 motion-reduce:transition-none">
            →
          </span>
        </span>
      </div>
    </article>
  );
}
