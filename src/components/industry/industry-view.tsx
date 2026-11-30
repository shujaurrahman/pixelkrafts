import { Reveal } from "@/components/motion/reveal";
import { CaseCard } from "@/components/sections/case-card";
import { Faq } from "@/components/sections/faq";
import { NextSteps } from "@/components/sections/next-steps";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { snapCardSm, snapRowSm } from "@/components/ui/snap-row";
import { TextLink } from "@/components/ui/text-link";
import { ctas, nextSteps, organizationRef } from "@/content/global";
import { industryCases, industryHref, industryLabels, resolveOffering, type Industry } from "@/content/industries";
import { offeringHref } from "@/content/offerings";
import { site } from "@/lib/site";
import { cx } from "@/lib/cx";
import { BuildPath } from "./build-path";
import { DayFlow } from "./day-flow";
import { IndustryPhoto } from "./industry-photo";
import { OtherIndustries } from "./other-industries";
import { ProblemGrid } from "./problem-grid";

/**
 * One page for an industry: a photo and a one-line promise, the problems in
 * pictures, what we would build first, a normal day with it running, work in
 * that space, questions, and where to go next.
 */
export function IndustryView({ industry }: { industry: Industry }) {
  const href = industryHref(industry.slug);
  const cases = industryCases(industry);
  const build = industry.build.flatMap(({ slug }) => resolveOffering(slug) ?? []);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: industry.meta.title,
    description: industry.meta.description,
    serviceType: "Software development",
    url: new URL(href, site.url).href,
    provider: organizationRef,
    areaServed: ["IN", "AE", "CA", "US"],
    audience: { "@type": "BusinessAudience", name: industry.label },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: industryLabels.first,
      itemListElement: build.map((offering) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: offering.name, url: new URL(offeringHref(offering), site.url).href },
      })),
    },
  };

  return (
    <main id="main">
      <JsonLd data={schema} />
      <PageHero
        breadcrumb={[{ label: "Home", href: "/" }, industryLabels.hubCrumb, { label: industry.label, href }]}
        eyebrow={industryLabels.eyebrow}
        eyebrowDetail={industry.label}
        heading={industry.hero.heading}
        accent={industry.hero.accent}
        lede={industry.hero.lede}
        cta={ctas.primary}
        secondaryCta={ctas.call}
        media={<IndustryPhoto industry={industry} />}
      />

      <ProblemGrid problems={industry.problems} />
      <BuildPath build={industry.build} />
      <DayFlow day={industry.day} />

      {cases.length ? (
        <Section id="proof" tone="tint" aria-labelledby="proof-heading">
          <Container>
            <SectionHeader
              id="proof-heading"
              eyebrow={industryLabels.proof.eyebrow}
              title={industryLabels.proof.heading}
              action={<TextLink href={industryLabels.proof.link.href}>{industryLabels.proof.link.label}</TextLink>}
            />
            <Reveal
              as="ul"
              stagger={110}
              className={cx(
                "grid gap-5",
                cases.length === 2 && "md:grid-cols-2",
                cases.length > 2 && "md:grid-cols-2 lg:grid-cols-3",
                // Two or more cases scroll sideways in one row on phones.
                cases.length > 1 && snapRowSm,
              )}
            >
              {cases.map((card) => (
                <li
                  key={card.slug}
                  className={cx(cases.length > 2 && "last:md:col-span-2 last:lg:col-span-1", cases.length > 1 && snapCardSm)}
                >
                  <CaseCard
                    card={card}
                    lead={cases.length === 1}
                    row={cases.length > 1}
                    sizes={
                      cases.length === 1
                        ? "(min-width: 1080px) 58vw, 100vw"
                        : "(min-width: 1080px) 33vw, (min-width: 760px) 50vw, 100vw"
                    }
                  />
                </li>
              ))}
            </Reveal>
          </Container>
        </Section>
      ) : null}

      <Faq eyebrow={industryLabels.faq} heading={industry.faq.heading} items={industry.faq.items} />
      <OtherIndustries current={industry.slug} />
      <NextSteps {...nextSteps} />
    </main>
  );
}
