import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { CaseCard } from "@/components/sections/case-card";
import { NextSteps } from "@/components/sections/next-steps";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { Section, type Tone } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { SmartLink } from "@/components/ui/smart-link";
import { TextLink } from "@/components/ui/text-link";
import { organizationRef } from "@/content/global";
import { stackNote } from "@/content/services";
import type { Hero } from "@/content/types";
import { casePage, relatedWork, workPage, type WorkCase } from "@/content/work";
import { site } from "@/lib/site";
import { CaseApproach } from "./case-approach";
import { CaseBuilt } from "./case-built";
import { CaseChallenge } from "./case-challenge";
import { CaseGallery, galleryFigures } from "./case-gallery";
import { CasePager } from "./case-pager";
import { CaseResults } from "./case-results";
import { CaseSnapshot } from "./case-snapshot";
import { CaseStage } from "./case-stage";
import { StatusChip } from "./case-status";
import { CaseStack } from "./case-stack";
import { CaseSystemMap } from "./case-system";

const { labels } = casePage;
const { eyebrows, headings } = labels;

/**
 * A case title reads "Client: what changed". The hero sets the client in violet as the accent and
 * the change in ink, so the violet stays a short mark however long the sentence runs.
 */
function titleParts(title: string): Hero["headingParts"] {
  const colon = title.indexOf(": ");
  if (colon < 0) return undefined;
  return [
    { text: title.slice(0, colon + 1), tone: "accent" },
    { text: title.slice(colon + 2), tone: "ink" },
  ];
}

type BlockProps = {
  id: string;
  eyebrow: string;
  title: string;
  lede?: string;
  tone?: Tone;
  divider?: boolean;
  children: ReactNode;
};

/** One section of the story: an eyebrow and heading over its diagram, grid or list. */
function Block({ id, eyebrow, title, lede, tone, divider, children }: BlockProps) {
  return (
    <Section id={id} tone={tone} divider={divider} aria-labelledby={`${id}-heading`}>
      <Container>
        <SectionHeader id={`${id}-heading`} eyebrow={eyebrow} title={title} lede={lede} />
        {children}
      </Container>
    </Section>
  );
}

const relatedSizes = "(min-width: 1280px) 411px, (min-width: 760px) 33vw, 100vw";

/**
 * One case study, in the order a reader asks: the hero (the title, the summary and the live
 * screens, then the project at a glance), the challenge, the approach as a rail of steps, what
 * we built as icon cards, how it fits together as a map, screens, results, the stack, related
 * work and next steps. A section with nothing to show is left out.
 */
export function CaseStudyView({ study }: { study: WorkCase }) {
  const path = `/work/${study.slug}` as const;
  const card = workPage.explorer.items.find((item) => item.slug === study.slug);
  const related = relatedWork(study.slug);
  const hasGallery = galleryFigures(study).length > 0 || study.media.video != null;
  const changes = study.changes ?? [];
  const hasResults = study.outcomes.length > 0 || changes.length > 0;
  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: study.title,
    description: study.summary,
    url: new URL(path, site.url).href,
    creator: organizationRef,
  };

  return (
    <>
      <PageHero
        breadcrumb={[...workPage.hero.breadcrumb, { label: study.client, href: path }]}
        eyebrow={labels.eyebrow}
        eyebrowDetail={card?.kind ?? study.services.join(" · ")}
        heading={study.title}
        headingParts={titleParts(study.title)}
        lede={study.summary}
        cta={study.liveLink}
        aside={card ? <CaseStage study={study} card={card} className="max-lg:max-w-[44rem]" /> : undefined}
        media={<CaseSnapshot study={study} />}
      >
        <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-small text-pretty text-muted">
          <StatusChip status={study.status} />
          {study.statusNote}
        </p>
      </PageHero>

      <CaseChallenge problem={study.problem} />

      <Block id="case-approach" tone="tint" eyebrow={eyebrows.approach} title={headings.approach}>
        <CaseApproach steps={study.approach} />
      </Block>

      <Block id="case-built" eyebrow={eyebrows.built} title={headings.built}>
        <CaseBuilt items={study.whatWeBuilt} />
      </Block>

      {study.system ? (
        <Block id="case-system" tone="tint" eyebrow={eyebrows.system} title={headings.system}>
          <CaseSystemMap system={study.system} />
        </Block>
      ) : null}

      {hasGallery ? (
        <Block id="case-gallery" eyebrow={eyebrows.gallery} title={headings.gallery}>
          <CaseGallery study={study} />
        </Block>
      ) : null}

      {hasResults ? (
        <Block
          id="case-results"
          tone="ink"
          eyebrow={eyebrows.results}
          title={study.outcomes.length ? headings.results : headings.changes}
        >
          <CaseResults outcomes={study.outcomes} changes={changes} />
        </Block>
      ) : null}

      <Section id="case-stack" aria-labelledby="case-stack-heading">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div>
            <SectionHeader
              id="case-stack-heading"
              eyebrow={eyebrows.stack}
              title={headings.stack}
              lede={stackNote}
              className="mb-0"
            />
          </div>
          <div>
            <CaseStack stack={study.stack} />
            <p id="case-credits" className="mt-6 text-small text-pretty text-muted">
              <span className="me-2 font-mono text-micro text-ink uppercase">{labels.credits}</span>
              {study.attribution}
            </p>
          </div>
        </Container>
      </Section>

      <Section id="related-work" divider aria-labelledby="related-work-heading">
        <Container>
          <SectionHeader
            id="related-work-heading"
            eyebrow={eyebrows.related}
            title={headings.related}
            action={
              <TextLink href={casePage.back.href} arrow>
                {casePage.back.label}
              </TextLink>
            }
          />
          {/* Three compact cards from 760px; on phones, three rows that keep the pager in reach. */}
          <Reveal as="ul" stagger={110} className="hidden gap-x-6 gap-y-12 md:grid md:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                {/* Three to a row leaves no room for chips or the live link. */}
                <CaseCard card={{ ...item, chips: [], external: undefined }} sizes={relatedSizes} />
              </li>
            ))}
          </Reveal>
          <ul className="divide-y divide-divider border-y border-divider md:hidden">
            {related.map((item) => (
              <li key={item.slug}>
                <SmartLink
                  href={item.href}
                  className="group grid min-h-hit grid-cols-[5.5rem_minmax(0,1fr)_auto] items-center gap-x-4 py-4"
                >
                  {/* A screen as a thumbnail; a diagram is left out, as it is too small to carry its Illustrative tag. */}
                  <span className="tone-tint relative aspect-[16/10] overflow-hidden rounded-sm ring-1 ring-line">
                    {item.image && !item.image.illustrative ? (
                      <Image src={item.image.image} alt="" fill sizes="88px" className="object-cover object-top" />
                    ) : (
                      <span aria-hidden="true" className="dot-grid absolute inset-0" />
                    )}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-micro text-muted uppercase">{item.client}</span>
                    <span className="mt-1.5 block text-small font-medium text-pretty group-hover:text-accent">
                      {item.title}
                    </span>
                  </span>
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    focusable="false"
                    className="size-4 text-muted"
                  >
                    <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
                  </svg>
                </SmartLink>
              </li>
            ))}
          </ul>
          <CasePager slug={study.slug} />
        </Container>
      </Section>

      <NextSteps {...casePage.nextSteps} />
      <JsonLd data={schema} />
    </>
  );
}
