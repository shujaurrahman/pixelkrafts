import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { SmartLink } from "@/components/ui/smart-link";
import { TextLink } from "@/components/ui/text-link";
import { industries, industryHref, industryLabels, type Industry } from "@/content/industries";

/** The other industries as small photo links: rows on phones, five across on wide screens. */
export function OtherIndustries({ current }: { current: Industry["slug"] }) {
  const others = industries.filter((industry) => industry.slug !== current);

  return (
    <Section id="other-industries" tone="tint" spacing="compact" aria-labelledby="other-industries-heading">
      <Container>
        <SectionHeader
          id="other-industries-heading"
          eyebrow={industryLabels.others.eyebrow}
          title={industryLabels.others.heading}
          as="h2"
          action={<TextLink href={industryLabels.hubCrumb.href}>{industryLabels.others.all}</TextLink>}
        />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {others.map((industry) => (
            <li key={industry.slug}>
              <SmartLink
                href={industryHref(industry.slug)}
                className="group/other zoom-host flex h-full items-center gap-4 rounded-card bg-paper p-2 pr-4 ring-1 ring-line transition-shadow duration-(--duration-base) hover:shadow-card lg:flex-col lg:items-stretch lg:p-2 lg:pr-2"
              >
                <span className="block size-16 flex-none overflow-hidden rounded-sm bg-panel-2 lg:aspect-[3/2] lg:size-auto">
                  <Image
                    src={industry.photo.image}
                    alt=""
                    placeholder="blur"
                    sizes="(min-width: 1080px) 16vw, 64px"
                    className="zoom-media size-full object-cover"
                    style={{ objectPosition: industry.photo.focus }}
                  />
                </span>
                <span className="flex flex-col lg:px-2 lg:pt-2 lg:pb-3">
                  <span className="font-display text-[1.0625rem] leading-snug font-medium text-ink group-hover/other:text-brand">
                    {industry.label}
                  </span>
                  <span className="mt-1 text-caption text-pretty text-muted">{industry.short}</span>
                </span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
