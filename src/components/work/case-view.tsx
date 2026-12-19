import Image from "next/image";
import { Film } from "@/components/media/film";
import { Reveal } from "@/components/motion/reveal";
import { OfferingScreen } from "@/components/offering/screens";
import { Breadcrumb } from "@/components/sections/breadcrumb";
import { ContactBand } from "@/components/sections/contact-band";
import { Container } from "@/components/ui/container";
import { Illustrative } from "@/components/ui/illustrative";
import { JsonLd } from "@/components/ui/json-ld";
import { TextLink } from "@/components/ui/text-link";
import { organizationRef } from "@/content/global";
import { casePage, nextCase, type WorkCase } from "@/content/work";
import { cx } from "@/lib/cx";
import { site } from "@/lib/site";
import { WorkStage } from "./stage";
import { WorkTile } from "./tile";

/** One project: its name and its stage, the story in three short blocks, the figures, a closer look, and the next one. */
export function CaseView({ item }: { item: WorkCase }) {
  const path = `/work/${item.slug}` as const;
  const facts = (["client", "place", "year", "status"] as const).filter((key) => item[key]);
  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: item.name,
    description: item.meta.description,
    url: new URL(path, site.url).href,
    creator: organizationRef,
  };

  return (
    <>
      <header className="pt-8 sm:pt-16">
        <Container>
          <Breadcrumb
            items={[
              { label: casePage.back, href: "/work" },
              { label: item.name, href: path },
            ]}
          />
          <div className="mt-3 grid gap-x-16 gap-y-8 sm:mt-5 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-end">
            <div>
              <h1 className="text-hero text-balance">{item.name}</h1>
              <p className="mt-4 max-w-[28em] text-lede text-pretty text-copy sm:mt-6">{item.line}</p>
              {item.live ? (
                <TextLink href={item.live.href} className="mt-3">
                  {item.live.label}
                </TextLink>
              ) : null}
            </div>
            <dl className="grid gap-3 text-small max-lg:sm:grid-cols-2">
              {facts.map((key) => (
                <div key={key} className="grid grid-cols-[4.5rem_1fr] gap-3">
                  <dt className="text-muted">{casePage.facts[key]}</dt>
                  <dd>{item[key]}</dd>
                </div>
              ))}
            </dl>
          </div>
          {item.look ? <WorkStage item={{ look: item.look, tint: item.tint }} shape="wide" preload className="mt-10 sm:mt-14" /> : null}
        </Container>
      </header>

      <section aria-label={casePage.storyLabel} className="py-section">
        <Container>
          <Reveal stagger={90} className="grid gap-8 md:grid-cols-3 md:gap-10 lg:gap-16">
            {(["need", "made", "result"] as const).map((key) => (
              <div key={key}>
                <h2 className="text-small font-medium text-accent">{casePage.story[key]}</h2>
                <p className="mt-2 text-lede text-pretty sm:mt-3">{item[key]}</p>
              </div>
            ))}
          </Reveal>

          {item.figures.length ? (
            <Reveal
              as="ul"
              stagger={90}
              className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 sm:mt-20 md:grid-cols-3 md:gap-x-10 lg:gap-x-16"
            >
              {item.figures.map((figure) => (
                <li key={figure.label} className="border-t border-divider pt-5">
                  <p className="font-display text-display leading-none sm:text-page sm:leading-none">{figure.value}</p>
                  <p className="mt-3 max-w-[16em] text-copy">
                    {figure.label}
                    {figure.ours ? <span className="text-muted">, {casePage.ours}</span> : null}
                  </p>
                </li>
              ))}
            </Reveal>
          ) : null}
        </Container>
      </section>

      <CaseLooks item={item} />

      <section aria-labelledby="inside-heading" className="pb-section">
        <Container>
          <div className="grid gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <h2 id="inside-heading" className="text-heading">
                {casePage.inside}
              </h2>
              <ul className="mt-5 grid gap-x-8 sm:mt-6 sm:grid-cols-2">
                {item.inside.map((part) => (
                  <li key={part} className="border-t border-divider py-3">
                    {part}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-heading">{casePage.stack}</h2>
              <p className="mt-5 text-lede text-pretty text-copy sm:mt-6">{item.stack.join(", ")}.</p>
              <p className="mt-5 max-w-[36em] text-small text-muted">{item.credit}</p>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="next-heading" className="pb-section">
        <Container>
          <h2 id="next-heading" className="mb-6 text-heading sm:mb-8">
            {casePage.next}
          </h2>
          <WorkTile item={nextCase(item)} shape="wide" />
        </Container>
      </section>

      <ContactBand />
      <JsonLd data={schema} />
    </>
  );
}

/** More of the project: its film, its screens on the client's colour, and a drawn view of a private system. */
function CaseLooks({ item }: { item: WorkCase }) {
  const { film, shots } = item;
  const system = item.slug === "material-matters";
  if (!film && !shots.length && !system) return null;

  return (
    <section aria-labelledby="shots-heading" className="pb-section">
      <Container>
        <h2 id="shots-heading" className="sr-only">
          {casePage.shots}
        </h2>
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:gap-8">
          {system ? (
            <figure className="rounded-[12px] p-4 sm:p-10 md:col-span-2 lg:px-24 lg:py-16" style={{ background: item.tint }}>
              <div aria-hidden="true">
                <OfferingScreen screen="erp" />
              </div>
              <figcaption className="mt-4 flex items-baseline justify-between gap-4 text-small">
                {casePage.system}
                <Illustrative />
              </figcaption>
            </figure>
          ) : null}
          {film ? (
            <Film
              film={film}
              playLabel={casePage.film.play}
              pauseLabel={casePage.film.pause}
              sizes="(width < 1320px) 100vw, 1320px"
              className="md:col-span-2"
            />
          ) : null}
          {shots.map((shot, index) => (
            <figure
              key={shot.alt}
              style={{ background: item.tint }}
              className={cx(
                "grid place-items-center rounded-[12px] p-5 sm:p-10",
                // An odd one out takes the full row.
                shots.length % 2 === 1 && index === 0 && "md:col-span-2 lg:px-24",
              )}
            >
              <Image
                src={shot.image}
                alt={shot.alt}
                sizes="(width < 760px) 92vw, 640px"
                className="rounded-[8px] shadow-float"
              />
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
