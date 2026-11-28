import type { CSSProperties, ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { InlineLink } from "@/components/ui/inline-link";
import type { IconName, ServiceSlug } from "@/content/types";
import { casePage, type WorkCase } from "@/content/work/case-page";
import { workPage } from "@/content/work/work-page";
import { cx } from "@/lib/cx";

const { facts, snapshot } = casePage.labels;

// The /work filters already pair each service's menu name with its page.
const serviceSlugs = new Map<string, ServiceSlug>(
  workPage.explorer.filters.options.map(({ label, value }) => [label, value]),
);

/** The page for a service named in a case study, if it has one. */
function serviceHref(label: string) {
  const slug = serviceSlugs.get(label);
  return slug ? (`/services/${slug}` as const) : undefined;
}

type SnapshotItem = { label: string; icon: IconName; note?: string; wide?: boolean; children: ReactNode };

/**
 * The project at a glance, under the hero: who it was for, the sector, where, the services
 * (each linked to its page), the platform and when. Each fact sits under a hairline with a
 * short violet tick, two to a row on phones, three from 600px and all in one row from 1080px.
 */
export function CaseSnapshot({ study }: { study: WorkCase }) {
  const items: SnapshotItem[] = [
    {
      label: facts.client,
      icon: "handshake",
      note: study.clientNote,
      wide: true,
      children: <span className="font-medium text-ink">{study.client}</span>,
    },
    { label: facts.industry, icon: "building", children: study.industry },
  ];
  // A location the client keeps private is left out rather than shown as a blank.
  if (study.location !== "Not disclosed") items.push({ label: facts.location, icon: "pin", children: study.location });
  items.push(
    {
      label: facts.services,
      icon: "layers",
      children: (
        // Pulled into the cell's rhythm so each 44px link reads like a line of text.
        <ul className="-my-2.5">
          {study.services.map((service) => {
            const href = serviceHref(service);
            return <li key={service}>{href ? <InlineLink href={href}>{service}</InlineLink> : service}</li>;
          })}
        </ul>
      ),
    },
    { label: facts.platform, icon: "browser", wide: true, children: study.platform },
  );
  if (study.year) items.push({ label: facts.year, icon: "clock", children: study.year });

  return (
    <>
      <h2 className="sr-only">{snapshot}</h2>
      <dl
        style={{ "--cols": items.length } as CSSProperties}
        className="grid grid-flow-row-dense grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))]"
      >
        {items.map((item) => (
          <div
            key={item.label}
            className={cx(
              "relative border-t border-divider pt-5 before:absolute before:-top-px before:left-0 before:h-px before:w-8 before:bg-accent",
              item.wide && "max-sm:col-span-2",
            )}
          >
            <dt className="flex items-center gap-2 font-mono text-micro text-muted uppercase">
              <Icon name={item.icon} className="size-4 text-accent" />
              {item.label}
            </dt>
            <dd className="mt-3 text-small text-pretty text-copy">
              {item.children}
              {item.note ? <span className="mt-1.5 block text-caption text-muted">{item.note}</span> : null}
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}
