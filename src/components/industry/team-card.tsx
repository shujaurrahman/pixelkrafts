import { SmartLink } from "@/components/ui/smart-link";
import { Icon } from "@/components/ui/icon";
import { industryLabels, resolveOffering, type Team } from "@/content/industries";
import { offeringHref } from "@/content/offerings";
import type { WorkCard } from "@/content/work";

/** A team as a card: the problem it brings us, what we would build first, the products behind it and work for it. */
export function TeamCard({ team, cases }: { team: Team; cases: readonly WorkCard[] }) {
  const offerings = team.offerings.flatMap((slug) => resolveOffering(slug) ?? []);
  const labels = industryLabels.team;

  return (
    <article className="flex h-full flex-col rounded-panel bg-paper p-5 ring-1 ring-line sm:p-8">
      <div className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-sm bg-brand-soft text-brand">
          <Icon name={team.icon} className="size-5.5" />
        </span>
        <h3 className="font-display text-heading">{team.label}</h3>
      </div>
      <dl className="mt-5 grid gap-4 sm:mt-6 sm:gap-5">
        <div>
          <dt className="font-mono text-micro text-brand uppercase">{labels.problem}</dt>
          <dd className="mt-1.5 text-lede text-pretty">{team.problem}</dd>
        </div>
        <div>
          <dt className="font-mono text-micro text-slate uppercase">{labels.first}</dt>
          <dd className="mt-1.5 text-pretty text-copy">{team.first}</dd>
        </div>
        <div>
          <dt className="font-mono text-micro text-slate uppercase">{labels.offerings}</dt>
          <dd className="mt-2.5">
            <ul className="flex flex-wrap gap-2">
              {offerings.map((offering) => (
                <li key={offering.slug}>
                  <SmartLink
                    href={offeringHref(offering)}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-pill border border-line px-3 text-small text-copy transition-colors duration-(--duration-fast) hover:border-brand hover:text-brand"
                  >
                    <Icon name={offering.icon} className="size-4 text-brand" />
                    {offering.name}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </dd>
        </div>
        {cases.length ? (
          <div>
            <dt className="font-mono text-micro text-slate uppercase">{labels.cases}</dt>
            <dd className="mt-1.5">
              <ul className="flex flex-wrap gap-x-5">
                {cases.map((card) => (
                  <li key={card.slug}>
                    <SmartLink
                      href={`/work/${card.slug}`}
                      className="inline-flex min-h-hit items-center gap-1.5 text-small font-medium text-ink underline-offset-4 hover:text-brand hover:underline"
                    >
                      {card.name}
                      <span aria-hidden="true">→</span>
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ) : null}
      </dl>
    </article>
  );
}
