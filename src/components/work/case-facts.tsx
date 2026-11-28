import type { ReactNode } from "react";
import { Chip } from "@/components/ui/chip";
import { InlineLink } from "@/components/ui/inline-link";
import { stackNote } from "@/content/services";
import type { ServiceSlug } from "@/content/types";
import { casePage, type WorkCase } from "@/content/work/case-page";
import { workPage } from "@/content/work/work-page";
import { cx } from "@/lib/cx";
import { StatusChip } from "./case-status";

const { facts } = casePage.labels;

// The mono caps that label every fact.
const factLabel = "font-mono text-micro uppercase";

// The /work filters already pair each service's menu name with its page.
const serviceSlugs = new Map<string, ServiceSlug>(
  workPage.explorer.filters.options.map(({ label, value }) => [label, value]),
);

/** The page for a service named in a case study, if it has one. */
function serviceHref(label: string) {
  const slug = serviceSlugs.get(label);
  return slug ? (`/services/${slug}` as const) : undefined;
}

type OverviewItem = { label: string; note?: string; children: ReactNode };

/**
 * The case at a glance, under the hero's copy: where the project stands, who it was for, the
 * industry, where and when. Each fact under a hairline, as the key facts on the hub pages are;
 * two to a row on phones, three from 600px, all in one row from 1080px.
 */
export function CaseOverview({ study }: { study: WorkCase }) {
  const items: OverviewItem[] = [
    { label: facts.status, note: study.statusNote, children: <StatusChip status={study.status} /> },
    { label: facts.client, note: study.clientNote, children: <span className="font-medium">{study.client}</span> },
    { label: facts.industry, children: study.industry },
    { label: facts.location, children: study.location },
  ];
  if (study.year) items.push({ label: facts.year, children: study.year });

  return (
    <dl className={cx("grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3", items.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4")}>
      {items.map((item, index) => (
        <div
          key={item.label}
          // Status and client carry a note, so each takes a full row on phones.
          className={cx("border-t border-divider pt-5", index < 2 && "max-sm:col-span-2")}
        >
          <dt className={cx(factLabel, "text-muted")}>{item.label}</dt>
          <dd className="mt-3 text-small text-pretty">
            {item.children}
            {item.note ? <span className="mt-2 block text-caption text-muted">{item.note}</span> : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}

type FactProps = { label: string; id?: string; wide?: boolean; children: ReactNode };

function Fact({ label, id, wide = false, children }: FactProps) {
  return (
    <div
      id={id}
      className={cx("border-b border-divider py-4 lg:py-3.5 lg:last:border-b-0", wide && "col-span-2 lg:col-span-1")}
    >
      <dt className={cx(factLabel, "text-muted")}>{label}</dt>
      <dd className="mt-2 text-small text-pretty">{children}</dd>
    </div>
  );
}

/**
 * How the project was built: the services (each linked to its page), the platform and the
 * stack. Two columns after the story on small screens; from 1080px a white card beside it, which
 * stays in view while the reader scrolls on screens tall enough to show all of it.
 */
export function CaseFacts({ study, className }: { study: WorkCase; className?: string }) {
  const { factsHeading, stack } = casePage.labels;

  return (
    <section
      id="case-facts"
      aria-labelledby="case-facts-heading"
      className={cx(
        "lg:top-[calc(var(--header-h)+16px)] lg:self-start lg:rounded-panel lg:bg-paper lg:px-6 lg:pt-5 lg:pb-3 lg:ring-1 lg:ring-line lg:[@media(min-height:52rem)]:sticky",
        className,
      )}
    >
      <h2 id="case-facts-heading" className={cx(factLabel, "flex items-center gap-2")}>
        <span aria-hidden="true" className="size-1.5 rounded-[1px] bg-accent" />
        {factsHeading}
      </h2>
      <dl className="mt-3.5 grid grid-cols-2 gap-x-6 border-t border-divider lg:grid-cols-1">
        <Fact label={facts.services}>
          {/* Pulled into the row's padding so each 44px link reads at the rhythm of the plain-text facts. */}
          <ul className="-my-2.5">
            {study.services.map((service) => {
              const href = serviceHref(service);
              return <li key={service}>{href ? <InlineLink href={href}>{service}</InlineLink> : service}</li>;
            })}
          </ul>
        </Fact>
        <Fact label={facts.platform}>{study.platform}</Fact>
        <Fact label={stack} id="case-stack" wide>
          <ul className="mt-1 flex flex-wrap gap-1.5">
            {study.stack.map((item) => (
              <li key={item}>
                <Chip>{item}</Chip>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-caption text-muted">{stackNote}</p>
        </Fact>
      </dl>
    </section>
  );
}
