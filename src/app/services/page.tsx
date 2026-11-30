import { Reveal } from "@/components/motion/reveal";
import { OfferingScreen } from "@/components/offering/screens";
import { NextSteps } from "@/components/sections/next-steps";
import { PageHero } from "@/components/sections/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { SmartLink } from "@/components/ui/smart-link";
import { nextSteps } from "@/content/global";
import { offeringBySlug, offeringHref, offeringLabels } from "@/content/offerings";
import { services, servicesHub } from "@/content/services";
import type { Href, IconName } from "@/content/types";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ ...servicesHub.meta, path: "/services" });

// One numbered row of the overview; the whole row links to the page. On phones
// the number sits beside the name instead of on a line of its own.
function OfferingRow({
  number,
  name,
  icon,
  short,
  points,
  href,
  linkLabel,
}: {
  number: string;
  name: string;
  icon: IconName;
  short: string;
  points: readonly string[];
  href: Href;
  linkLabel: string;
}) {
  return (
    <article className="group/row relative grid gap-4 border-t border-line py-8 max-sm:grid-cols-[2.25rem_minmax(0,1fr)] max-sm:items-center max-sm:gap-x-2 max-sm:gap-y-3 max-sm:py-5 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-(--tone-focus) sm:grid-cols-[4.5rem_minmax(0,1fr)_auto] sm:items-center sm:gap-6 lg:grid-cols-[6rem_minmax(0,5fr)_minmax(0,6fr)_auto] lg:gap-10 lg:py-10">
      <span className="font-display text-faint tabular-nums transition-colors max-sm:text-title sm:text-heading duration-(--duration-base) group-hover/row:text-brand group-has-[a:focus-visible]/row:text-brand">
        {number}
      </span>
      <div className="flex items-center gap-4">
        <span className="grid size-10 flex-none place-items-center rounded-sm bg-panel-2 text-brand transition-colors duration-(--duration-base) group-hover/row:bg-brand group-hover/row:text-paper sm:size-11">
          <Icon name={icon} className="size-5" />
        </span>
        <h3 className="font-display text-title text-balance">
          <SmartLink href={href} className="after:absolute after:inset-0 focus-visible:outline-none">
            {name}
          </SmartLink>
        </h3>
      </div>
      <div className="max-sm:col-span-2 sm:col-start-2 lg:col-start-auto">
        <p className="max-w-[34em] text-small text-pretty text-copy">{short}</p>
        <ul aria-label={`${name}: highlights`} className="mt-3 flex flex-wrap gap-1.5">
          {points.map((point) => (
            <li key={point} className="rounded-pill border border-line px-2.5 py-0.5 text-caption text-slate">
              {point}
            </li>
          ))}
        </ul>
      </div>
      <span
        aria-hidden="true"
        className="hidden size-11 place-items-center rounded-full border border-line transition-[background-color,border-color,color,translate] duration-(--duration-base) group-hover/row:translate-x-1 group-hover/row:border-brand group-hover/row:bg-brand group-hover/row:text-paper motion-reduce:transition-none sm:row-start-1 sm:col-start-3 sm:grid lg:col-start-4"
      >
        →
      </span>
      <span className="sr-only">{linkLabel}</span>
    </article>
  );
}

export default function ServicesPage() {
  const { hero, list, whiteLabel, picker, promises } = servicesHub;
  const [lead, ...rest] = services;
  const number = (index: number) => String(index + 1).padStart(2, "0");
  const highlights = (service: (typeof services)[number]) => service.ships.items.slice(0, 3).map((item) => item.title);

  return (
    <main id="main">
      <PageHero
        {...hero}
        aside={
          <ol aria-label={list.heading} className="grid gap-px overflow-hidden rounded-panel bg-line ring-1 ring-line">
            {[...services.map((service) => ({ name: service.name, icon: service.icon, href: offeringHref(service) })), { name: whiteLabel.name, icon: whiteLabel.icon, href: whiteLabel.link.href }].map((item, index) => (
              <li key={item.name}>
                <SmartLink href={item.href} className="group/idx flex items-center gap-4 bg-paper px-5 py-3.5 transition-colors duration-(--duration-base) hover:bg-panel">
                  <span className="font-mono text-micro text-faint tabular-nums group-hover/idx:text-brand">{number(index)}</span>
                  <Icon name={item.icon} className="size-4 text-brand" />
                  <span className="text-small font-medium">{item.name}</span>
                  <span aria-hidden="true" className="ms-auto text-faint transition-transform duration-(--duration-base) group-hover/idx:translate-x-1 group-hover/idx:text-brand motion-reduce:transition-none">→</span>
                </SmartLink>
              </li>
            ))}
          </ol>
        }
      />

      <Section id="offerings" aria-labelledby="offerings-heading">
        <Container>
          <SectionHeader id="offerings-heading" eyebrow={list.eyebrow} eyebrowDetail="01–07" title={list.heading} lede={list.lede} />

          <article className="group/lead relative grid gap-8 overflow-hidden rounded-panel bg-panel p-5 ring-1 max-sm:gap-6 ring-line has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-(--tone-focus) sm:p-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-12 lg:p-10">
            <div>
              <div className="flex items-center gap-3">
                <span className="font-display text-heading text-brand tabular-nums">{number(0)}</span>
                <span className="rounded-pill bg-brand px-2.5 py-0.5 font-mono text-micro text-paper uppercase">{list.featured.label}</span>
                <span className="font-mono text-micro text-slate uppercase">{list.featured.detail}</span>
              </div>
              <h3 className="mt-4 font-display text-display text-balance sm:mt-6">
                <SmartLink href={offeringHref(lead)} className="focus-visible:outline-none">
                  {lead.name}
                </SmartLink>
              </h3>
              <p className="mt-4 max-w-[34em] text-lede text-pretty text-copy">
                {lead.hero.heading} <span className="text-brand-vivid">{lead.hero.accent}</span>
              </p>
              <ul aria-label={`${lead.name}: highlights`} className="mt-5 flex flex-wrap gap-1.5 sm:mt-6">
                {highlights(lead).map((point) => (
                  <li key={point} className="rounded-pill border border-line bg-paper px-2.5 py-0.5 text-caption text-slate">
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-6 sm:mt-8">
                <ButtonLink href={offeringHref(lead)}>{`See ${lead.name}`}</ButtonLink>
              </div>
            </div>
            <div className="wash-panel rounded-panel p-3 sm:p-5">
              <OfferingScreen screen={lead.screen} />
            </div>
          </article>

          <Reveal as="ul" stagger={70} className="mt-8 sm:mt-10">
            {rest.map((service, index) => (
              <li key={service.slug}>
                <OfferingRow
                  number={number(index + 1)}
                  name={service.name}
                  icon={service.icon}
                  short={service.short}
                  points={highlights(service)}
                  href={offeringHref(service)}
                  linkLabel={offeringLabels.learnMore}
                />
              </li>
            ))}
            <li>
              <OfferingRow
                number={number(services.length)}
                name={whiteLabel.name}
                icon={whiteLabel.icon}
                short={whiteLabel.short}
                points={whiteLabel.points}
                href={whiteLabel.link.href}
                linkLabel={whiteLabel.link.label}
              />
            </li>
          </Reveal>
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
                    className="group/pick flex min-h-20 items-center justify-between gap-6 py-5 max-sm:min-h-16 max-sm:gap-4 max-sm:py-4"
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
          {/* Two by two on phones too, so the four promises read as one block. */}
          <Reveal as="ul" stagger={90} className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {promises.items.map((item) => (
              <li key={item.title} className="rounded-card border border-line p-4 sm:p-6">
                <Icon name={item.icon} className="size-6 text-brand sm:size-7" />
                <h3 className="mt-3 font-display max-sm:text-[1.0625rem] max-sm:leading-snug sm:mt-5 sm:text-title">{item.title}</h3>
                <p className="mt-1.5 text-pretty text-copy max-sm:text-caption sm:mt-2 sm:text-small">{item.body}</p>
              </li>
            ))}
          </Reveal>

        </Container>
      </Section>

      <NextSteps {...nextSteps} />
    </main>
  );
}
