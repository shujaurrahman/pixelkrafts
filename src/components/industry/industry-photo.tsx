import Image from "next/image";
import { SmartLink } from "@/components/ui/smart-link";
import { industryLabels, resolveOffering, type Industry } from "@/content/industries";
import { offeringHref } from "@/content/offerings";

/**
 * The hero photo, wide, with what we would build first laid over its corner
 * from 640px, and set under it on phones. The photo is stock and says so.
 */
export function IndustryPhoto({ industry }: { industry: Industry }) {
  const build = industry.build.flatMap(({ slug }) => resolveOffering(slug) ?? []);

  return (
    <figure className="relative">
      <div className="relative overflow-hidden rounded-panel bg-panel-2 ring-1 ring-line">
        <Image
          src={industry.photo.image}
          alt={industry.photo.alt}
          placeholder="blur"
          priority
          sizes="(min-width: 1320px) 1320px, 100vw"
          className="aspect-[4/3] w-full object-cover sm:aspect-[16/9] lg:aspect-[21/9]"
          style={{ objectPosition: industry.photo.focus }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden bg-linear-to-t from-ink/55 via-ink/5 to-transparent sm:block"
        />
        <figcaption className="absolute right-3 bottom-3 rounded-pill bg-ink/60 px-2.5 py-1 font-mono text-micro text-paper uppercase backdrop-blur-sm">
          {industryLabels.stockPhoto}
        </figcaption>
      </div>

      <div className="mt-3 rounded-panel bg-paper p-4 ring-1 ring-line sm:absolute sm:bottom-5 sm:left-5 sm:mt-0 sm:max-w-[min(34rem,calc(100%-9rem))] sm:bg-paper/90 sm:p-5 sm:shadow-card sm:backdrop-blur-md">
        <p className="flex items-center gap-2 font-mono text-micro text-slate uppercase">
          <span aria-hidden="true" className="signal-dot" />
          {industryLabels.first}
        </p>
        <ol className="mt-3 flex flex-wrap items-center gap-2">
          {build.map((offering, index) => (
            <li key={offering.slug} className="flex items-center gap-2">
              {index > 0 ? (
                <span aria-hidden="true" className="text-faint">
                  →
                </span>
              ) : null}
              <SmartLink
                href={offeringHref(offering)}
                className="inline-flex min-h-9 items-center gap-2 rounded-pill bg-brand-soft px-3 text-small font-medium text-brand transition-colors duration-(--duration-fast) hover:bg-brand hover:text-paper focus-visible:bg-brand focus-visible:text-paper"
              >
                <span className="font-mono text-micro tabular-nums opacity-70">{String(index + 1).padStart(2, "0")}</span>
                {offering.name}
              </SmartLink>
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}
