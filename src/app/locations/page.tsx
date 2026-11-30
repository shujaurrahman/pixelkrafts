import { Checklist } from "@/components/sections/checklist";
import { NextSteps } from "@/components/sections/next-steps";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { JsonLd } from "@/components/ui/json-ld";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { SmartLink } from "@/components/ui/smart-link";
import { TextLink } from "@/components/ui/text-link";
import { labels } from "@/content/global";
import { locationHref, locations, locationsHub } from "@/content/locations";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { cx } from "@/lib/cx";

export const metadata = pageMetadata({ ...locationsHub.meta, path: "/locations" });

export default function LocationsPage() {
  const { hero, offices, reach } = locationsHub;
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: locationsHub.meta.title,
    itemListElement: locations.map((location, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: location.schema.name,
      url: new URL(locationHref(location.slug), site.url).href,
    })),
  };

  return (
    <main id="main">
      <PageHero {...hero} />

      <Section id="offices" aria-labelledby="offices-heading" divider>
        <Container>
          <SectionHeader id="offices-heading" title={offices.heading} lede={offices.lede} />
          <ul className="grid gap-4 md:grid-cols-3">
            {locations.map((location, index) => {
              const { office } = location;
              const head = index === 0;
              return (
                <li
                  key={location.slug}
                  className={cx(
                    "relative flex flex-col overflow-hidden rounded-panel border p-5 sm:p-7",
                    head ? "border-ink bg-ink text-paper" : "border-line bg-paper",
                  )}
                >
                  {head ? (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-brand-vivid/35 blur-3xl"
                    />
                  ) : null}
                  <p
                    className={cx(
                      "relative flex items-center justify-between gap-3 font-mono text-micro uppercase",
                      head ? "text-brand-bright" : "text-slate",
                    )}
                  >
                    <span className="flex items-center gap-2">
                      <span aria-hidden="true" className="signal-dot" />
                      {office.kind}
                    </span>
                    <span className={head ? "text-on-ink-muted" : undefined}>{office.country}</span>
                  </p>
                  <h3 className="relative mt-5 font-display text-[1.75rem] leading-none tracking-tight sm:mt-8">
                    <SmartLink href={locationHref(location.slug)} className="hover:underline">
                      {office.city}
                    </SmartLink>
                  </h3>
                  <p className={cx("relative mt-3 text-small text-pretty", head ? "text-paper" : "text-copy")}>
                    {location.summary}
                  </p>
                  <address
                    className={cx("relative mt-4 flex-1 text-small not-italic", head ? "text-on-ink-muted" : "text-slate")}
                  >
                    {office.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <div className="relative mt-4 flex flex-wrap gap-x-6 gap-y-1 text-small font-medium sm:mt-6">
                    <SmartLink
                      href={locationHref(location.slug)}
                      className={cx(
                        "inline-flex min-h-hit items-center gap-1.5",
                        head ? "text-paper hover:text-brand-bright" : "text-brand hover:underline",
                      )}
                    >
                      {offices.linkLabel}
                      <span className="sr-only">: {office.city}</span>
                      <span aria-hidden="true">→</span>
                    </SmartLink>
                    <SmartLink
                      href={office.map}
                      className={cx(
                        "inline-flex min-h-hit items-center gap-1.5",
                        head ? "text-on-ink-muted hover:text-paper" : "text-slate hover:text-ink",
                      )}
                    >
                      <Icon name="pin" className="size-4" />
                      {labels.openInMaps}
                      <span className="sr-only">: {office.city}</span>
                    </SmartLink>
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      <Section id="reach" tone="tint" aria-labelledby="reach-heading">
        <Container className="grid gap-10 max-sm:gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <SectionHeader
            id="reach-heading"
            title={reach.heading}
            lede={reach.lede}
            className="mb-0"
            action={<TextLink href="/about">About us</TextLink>}
          />
          <Checklist items={reach.items} />
        </Container>
      </Section>

      <NextSteps {...locationsHub.nextSteps} />
      <JsonLd data={list} />
    </main>
  );
}
