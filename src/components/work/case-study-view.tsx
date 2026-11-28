import { Reveal } from "@/components/motion/reveal";
import Image from "next/image";
import type { ReactNode } from "react";
import { CaseCard } from "@/components/sections/case-card";
import { Checklist } from "@/components/sections/checklist";
import { NextSteps } from "@/components/sections/next-steps";
import { PageHero } from "@/components/sections/page-hero";
import { Steps } from "@/components/sections/steps";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { JsonLd } from "@/components/ui/json-ld";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { SmartLink } from "@/components/ui/smart-link";
import { TextLink } from "@/components/ui/text-link";
import { organizationRef } from "@/content/global";
import type { Hero } from "@/content/types";
import { casePage, moreWork, workPage, type WorkCase } from "@/content/work";
import { cx } from "@/lib/cx";
import { site } from "@/lib/site";
import { CaseCallout } from "./case-callout";
import { CaseFacts, CaseOverview } from "./case-facts";
import { CaseGallery, CaseMedia } from "./case-media";
import { CaseOutcomes, CaseProof, splitOutcomes } from "./case-outcomes";
import { CasePager } from "./case-pager";

const { labels } = casePage;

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

type BodySectionProps = { id: string; eyebrow: string; heading: string; children: ReactNode };

function BodySection({ id, eyebrow, heading, children }: BodySectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`}>
      <Eyebrow className="mb-4">{eyebrow}</Eyebrow>
      <h2 id={`${id}-heading`} className="mb-8 text-display text-balance">
        {heading}
      </h2>
      {children}
    </section>
  );
}

/**
 * One case study: a centred hero (the title, the summary and the live product), its figures and
 * an overview strip, the film or cover, then the story (the question, the plan and its sign-offs,
 * what was built, results, credits) beside how it was built, the gallery, more work and next steps.
 */
export function CaseStudyView({ study }: { study: WorkCase }) {
  const path = `/work/${study.slug}` as const;
  // Outcomes that open with a figure are the proof over the overview; the rest close the story.
  const { figures, statements } = splitOutcomes(study.outcomes);
  const more = moreWork(study.slug);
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
        eyebrowDetail={study.services.join(" · ")}
        heading={study.title}
        headingParts={titleParts(study.title)}
        lede={study.summary}
        cta={study.liveLink}
        media={
          <div className="grid gap-12">
            {figures.length ? (
              <div>
                <CaseProof figures={figures} />
              </div>
            ) : null}
            <CaseOverview study={study} />
          </div>
        }
      />

      <CaseMedia media={study.media} />

      {/* With no film or cover the story follows the hero directly, so the hero's own padding is the gap. */}
      <Container
        className={cx(
          "grid gap-y-14 pb-section lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-x-12 xl:grid-cols-[minmax(0,1fr)_18rem] xl:gap-x-16",
          (study.media.video || study.media.cover) && "pt-section",
        )}
      >
        <div className="flex min-w-0 flex-col gap-y-20 lg:col-start-1 lg:row-start-1">
          <CaseCallout id="case-problem" label={labels.problem}>
            {study.problem}
          </CaseCallout>
          <BodySection id="case-approach" eyebrow={labels.sections.approach} heading={labels.approach}>
            <Steps items={study.approach.map((step) => ({ ...step, signOff: `${labels.signOff}: ${step.signOff}` }))} />
          </BodySection>
          <BodySection id="case-built" eyebrow={labels.sections.built} heading={labels.built}>
            <Checklist items={study.whatWeBuilt} columns={2} />
          </BodySection>
          {statements.length ? (
            <BodySection id="case-outcomes" eyebrow={labels.sections.outcomes} heading={labels.outcomes}>
              <CaseOutcomes outcomes={statements} />
            </BodySection>
          ) : null}
          <p id="case-credits" className="border-t border-divider pt-5 text-small text-pretty text-muted">
            <span className="me-2 font-mono text-micro text-ink uppercase">{labels.credits}</span>
            {study.attribution}
          </p>
        </div>
        {/* After the story in reading order; beside it from 1080px. */}
        <CaseFacts study={study} className="lg:col-start-2 lg:row-start-1" />
      </Container>

      <CaseGallery gallery={study.media.gallery} />

      <Section id="more-work" divider aria-labelledby="more-work-heading">
        <Container>
          <SectionHeader
            id="more-work-heading"
            eyebrow={labels.moreWorkEyebrow}
            title={labels.moreWork}
            action={
              <TextLink href={casePage.back.href} arrow>
                {casePage.back.label}
              </TextLink>
            }
          />
          {/* Three compact cards from 760px; on phones, three rows that keep the pager in reach. */}
          <Reveal as="ul" stagger={110} className="hidden gap-x-6 gap-y-12 md:grid md:grid-cols-3">
            {more.map((card) => (
              <li key={card.slug}>
                {/* Three to a row leaves no room for chips or the live link. */}
                <CaseCard
                  card={{ ...card, chips: [], external: undefined }}
                  sizes="(min-width: 1280px) 411px, (min-width: 760px) 33vw, 100vw"
                />
              </li>
            ))}
          </Reveal>
          <ul className="divide-y divide-divider border-y border-divider md:hidden">
            {more.map((card) => (
              <li key={card.slug}>
                <SmartLink
                  href={card.href}
                  className="group grid min-h-hit grid-cols-[5.5rem_minmax(0,1fr)_auto] items-center gap-x-4 py-4"
                >
                  {/* A screen as a thumbnail; a diagram is left out, as it is too small to carry its Illustrative tag. */}
                  <span className="tone-tint relative aspect-[16/10] overflow-hidden rounded-sm ring-1 ring-line">
                    {card.image && !card.image.illustrative ? (
                      <Image src={card.image.image} alt="" fill sizes="88px" className="object-cover object-top" />
                    ) : (
                      <span aria-hidden="true" className="dot-grid absolute inset-0" />
                    )}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-micro text-muted uppercase">{card.client}</span>
                    <span className="mt-1.5 block text-small font-medium text-pretty group-hover:text-accent">
                      {card.title}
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
