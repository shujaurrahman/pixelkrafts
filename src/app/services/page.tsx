import { Reveal } from "@/components/motion/reveal";
import { OfferingCard } from "@/components/offering/offering-card";
import { OfferingScreen } from "@/components/offering/screens";
import { NextSteps } from "@/components/sections/next-steps";
import { PageHero } from "@/components/sections/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { SmartLink } from "@/components/ui/smart-link";
import { TextLink } from "@/components/ui/text-link";
import { nextSteps } from "@/content/global";
import { offeringBySlug, offeringHref, offeringLabels } from "@/content/offerings";
import { servicesHub } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ ...servicesHub.meta, path: "/services" });

export default function ServicesPage() {
  const { hero, groups, whiteLabel, picker, promises } = servicesHub;
  const [build, found] = groups;
  const spotlight = offeringBySlug(found.slugs[0]);

  return (
    <main id="main">
      <PageHero {...hero} />

      <Section id="build" tone="tint" aria-labelledby="build-heading">
        <Container>
          <SectionHeader id="build-heading" eyebrow={build.eyebrow} title={build.heading} lede={build.lede} />
          <Reveal as="ul" stagger={90} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {build.slugs.map((slug, index) => (
              <li key={slug}>
                <OfferingCard offering={offeringBySlug(slug)} index={index} />
              </li>
            ))}
          </Reveal>
        </Container>
      </Section>

      <Section id="get-found" aria-labelledby="found-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <SectionHeader id="found-heading" eyebrow={found.eyebrow} eyebrowDetail="AEO · GEO" title={found.heading} lede={found.lede} className="mb-8" />
              <h3 className="font-display text-title">
                {spotlight.hero.heading} <span className="text-brand-vivid">{spotlight.hero.accent}</span>
              </h3>
              <p className="mt-3 max-w-[34em] text-pretty text-copy">{spotlight.plain.body}</p>
              <div className="mt-8">
                <ButtonLink href={offeringHref(spotlight)}>{`See ${spotlight.name}`}</ButtonLink>
              </div>
            </div>
            <div className="wash-panel rounded-panel p-3 sm:p-5">
              <OfferingScreen screen="ai-search" />
            </div>
          </div>
        </Container>
      </Section>

      <Section id="picker" tone="ink" aria-labelledby="picker-heading">
        <Container>
          <SectionHeader id="picker-heading" eyebrow={picker.eyebrow} title={picker.heading} lede={picker.lede} />
          <Reveal as="ul" stagger={80} className="grid gap-x-10 md:grid-cols-2">
            {picker.items.map((item) => {
              const answer = offeringBySlug(item.answer);
              return (
                <li key={item.problem} className="border-t border-divider">
                  <SmartLink
                    href={offeringHref(answer)}
                    className="group/pick flex min-h-20 items-center justify-between gap-6 py-5"
                  >
                    <span>
                      <span className="block text-lede text-balance">&ldquo;{item.problem}&rdquo;</span>
                      <span className="mt-1.5 flex items-center gap-2 font-mono text-micro text-accent uppercase">
                        <Icon name={answer.icon} className="size-4" />
                        {offeringLabels[answer.kind]} · {answer.name}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="grid size-10 flex-none place-items-center rounded-full border border-divider transition-[background-color,border-color,translate] duration-(--duration-base) group-hover/pick:translate-x-1 group-hover/pick:border-brand group-hover/pick:bg-brand group-focus-visible/pick:translate-x-1 group-focus-visible/pick:border-brand group-focus-visible/pick:bg-brand motion-reduce:transition-none"
                    >
                      →
                    </span>
                  </SmartLink>
                </li>
              );
            })}
          </Reveal>
        </Container>
      </Section>

      <Section id="promises" aria-labelledby="promises-heading">
        <Container>
          <SectionHeader id="promises-heading" eyebrow={promises.eyebrow} title={promises.heading} />
          <Reveal as="ul" stagger={90} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {promises.items.map((item) => (
              <li key={item.title} className="rounded-card border border-line p-6">
                <Icon name={item.icon} className="size-7 text-brand" />
                <h3 className="mt-5 font-display text-title">{item.title}</h3>
                <p className="mt-2 text-small text-pretty text-copy">{item.body}</p>
              </li>
            ))}
          </Reveal>

          <div className="mt-6 flex flex-col gap-6 rounded-panel bg-panel p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div className="flex gap-5">
              <span className="grid size-12 flex-none place-items-center rounded-sm bg-paper text-brand ring-1 ring-line">
                <Icon name="handshake" className="size-6" />
              </span>
              <div>
                <Eyebrow dot={false} className="text-slate">
                  {whiteLabel.eyebrow}
                </Eyebrow>
                <h3 className="mt-2 font-display text-title">{whiteLabel.title}</h3>
                <p className="mt-1 max-w-[36em] text-small text-pretty text-copy">{whiteLabel.body}</p>
              </div>
            </div>
            <TextLink href={whiteLabel.link.href} className="flex-none">
              {whiteLabel.link.label}
            </TextLink>
          </div>
        </Container>
      </Section>

      <NextSteps {...nextSteps} />
    </main>
  );
}
