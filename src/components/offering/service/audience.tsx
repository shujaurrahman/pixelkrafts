import type { Route } from "next";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { SmartLink } from "@/components/ui/smart-link";
import type { Service } from "@/content/services";
import { serviceLabels } from "@/content/services/labels";
import { solutionsPage } from "@/content/solutions";
import type { IconName } from "@/content/types";

type Link = { id: string; label: string; icon: IconName; href: Route };

// The industries and teams whose solution includes this service: industries open
// their own page, teams their card on /industries.
function solutionLinks(slug: Service["slug"]): readonly Link[] {
  return solutionsPage.groups.flatMap((group) =>
    group.items
      .filter((item) => item.offerings.includes(slug))
      .map((item) => ({
        id: item.id,
        label: item.label,
        icon: item.icon,
        href: (group.id === "by-industry" ? `/industries/${item.id}` : `/industries#${item.id}`) as Route,
      })),
  );
}

/** Who the service suits, as icon cards, then links to the industries and teams it serves. */
export function Audience({ service, tone = "tint" }: { service: Service; tone?: "tint" | "paper" }) {
  const { audience } = service;
  const links = solutionLinks(service.slug);
  if (!audience && !links.length) return null;

  return (
    <Section id="who" tone={tone} aria-labelledby="who-heading">
      <Container>
        <SectionHeader
          id="who-heading"
          eyebrow={serviceLabels.audience}
          title={audience?.heading ?? serviceLabels.industries.label}
          lede={audience?.lede}
        />
        {audience ? (
          <Reveal as="ul" stagger={70} className="grid gap-px overflow-hidden rounded-card bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-3">
            {audience.items.map((item) => (
              <li key={item.title} className="flex gap-3.5 bg-paper px-4 py-4.5 sm:gap-4 sm:p-7">
                <Icon name={item.icon} className="mt-0.5 size-5 flex-none text-brand sm:size-6" />
                <div>
                  <h3 className="font-display text-title text-balance">{item.title}</h3>
                  <p className="mt-1.5 text-small text-pretty text-copy">{item.body}</p>
                </div>
              </li>
            ))}
          </Reveal>
        ) : null}
        {links.length ? (
          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center sm:gap-4">
            <p className="flex-none font-mono text-micro text-slate uppercase">{serviceLabels.industries.label}</p>
            <ul className="flex flex-wrap gap-2">
              {links.map((link) => (
                <li key={link.id}>
                  <SmartLink
                    href={link.href}
                    className="inline-flex min-h-hit items-center gap-2 rounded-pill border border-line bg-paper px-4 text-small transition-colors duration-(--duration-fast) hover:border-brand/40 hover:text-brand"
                  >
                    <Icon name={link.icon} className="size-4 text-brand" />
                    {link.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </Container>
    </Section>
  );
}
