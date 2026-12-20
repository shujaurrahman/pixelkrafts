import Image from "next/image";
import { Film } from "@/components/media/film";
import { Reveal } from "@/components/motion/reveal";
import { OfferingScreen } from "@/components/offering/screens";
import { Breadcrumb } from "@/components/sections/breadcrumb";
import { ContactBand } from "@/components/sections/contact-band";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Illustrative } from "@/components/ui/illustrative";
import { JsonLd } from "@/components/ui/json-ld";
import { SmartLink } from "@/components/ui/smart-link";
import { organizationRef } from "@/content/global";
import { casePage, isShown, nextCases, type WorkCase } from "@/content/work";
import { cx } from "@/lib/cx";
import { site } from "@/lib/site";
import { WorkStage } from "./stage";
import { WorkTile } from "./tile";

/** One project: its card opened up, the story in three short blocks, a closer look, and the next two. */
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

  const title = (
    <>
      <h1 className="text-page text-balance">{item.name}</h1>
      <p className="mt-3 max-w-[28em] text-lede text-pretty text-current/80 sm:mt-4">{item.line}</p>
      {item.live ? (
        <ButtonLink href={item.live.href} className="mt-5 sm:mt-7">
          {item.live.label}
        </ButtonLink>
      ) : null}
    </>
  );

  return (
    <>
      <header className="pt-6 sm:pt-10">
        <Container>
          <Breadcrumb
            items={[
              { label: casePage.back, href: "/work" },
              { label: item.name, href: path },
            ]}
          />
          <div className="mt-3 sm:mt-5">
            {isShown(item) ? (
              <WorkStage item={item} shape="wide" preload>
                {title}
              </WorkStage>
            ) : (
              title
            )}
          </div>
          <dl className="mt-6 grid grid-cols-1 gap-x-10 gap-y-3 text-small sm:mt-8 sm:flex sm:flex-wrap sm:gap-x-16">
            {facts.map((key) => (
              <div key={key} className="max-sm:grid max-sm:grid-cols-[4.5rem_1fr] max-sm:gap-3">
                <dt className="text-muted">{casePage.facts[key]}</dt>
                <dd>{item[key]}</dd>
              </div>
            ))}
          </dl>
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
              {item.photos ? (
                <p className="mt-3 max-w-[44em] text-caption text-muted">
                  {casePage.photos}{" "}
                  {item.photos.map((photo, index) => (
                    <span key={photo.href}>
                      {index ? "; " : null}
                      <SmartLink href={photo.href} className="underline decoration-current/40 underline-offset-2 hover:text-ink">
                        {photo.label}
                      </SmartLink>
                    </span>
                  ))}
                  .
                </p>
              ) : null}
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="next-heading" className="pb-section">
        <Container>
          <h2 id="next-heading" className="mb-6 text-heading sm:mb-8">
            {casePage.next}
          </h2>
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
            {nextCases(item).map((next) => (
              <li key={next.slug}>
                <WorkTile item={next} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ContactBand />
      <JsonLd data={schema} />
    </>
  );
}

/** More of the project: an app's own screens, its film, a drawn view of a private system, and close-ups. */
function CaseLooks({ item }: { item: WorkCase }) {
  const { film, look, screens, shots } = item;
  const system = item.slug === "material-matters";
  if (!film && !screens && !shots.length && !system) return null;

  const tone = look?.dark ? "tone-ink" : "tone-page";
  const fill = { background: look?.background };

  return (
    <section aria-labelledby="shots-heading" className="pb-section">
      <Container>
        <h2 id="shots-heading" className="sr-only">
          {casePage.shots}
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
          {screens ? (
            <figure className={cx("rounded-[1.25rem] py-8 sm:py-12 md:col-span-2 lg:py-16", tone)} style={fill}>
              <ul
                tabIndex={0}
                className="flex snap-x gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] sm:gap-6 sm:px-10 lg:justify-center lg:px-14 [&::-webkit-scrollbar]:hidden"
              >
                {screens.map((screen) => (
                  <li key={screen.alt} className="w-[11.5rem] flex-none snap-center sm:w-[13.5rem] lg:w-auto lg:max-w-[15.5rem] lg:flex-1 lg:even:mt-10">
                    <Image src={screen.image} alt={screen.alt} sizes="250px" className="h-auto w-full" />
                  </li>
                ))}
              </ul>
              <figcaption className="mt-6 px-6 text-center text-small text-current/80 sm:mt-8">{casePage.screens}</figcaption>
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
          {system ? (
            <figure className={cx("rounded-[1.25rem] p-4 sm:p-10 md:col-span-2 lg:px-24 lg:py-16", tone)} style={fill}>
              <div aria-hidden="true">
                <OfferingScreen screen="erp" />
              </div>
              <figcaption className="mt-4 flex items-baseline justify-between gap-4 text-small">
                {casePage.system}
                <Illustrative />
              </figcaption>
            </figure>
          ) : null}
          {shots.map((shot, index) => (
            <figure
              key={shot.alt}
              style={shot.bleed ? undefined : fill}
              className={cx(
                "relative grid place-items-center overflow-hidden rounded-[1.25rem]",
                !shot.bleed && "p-5 sm:p-10",
                // An odd one out takes the full row.
                shots.length % 2 === 1 && index === 0 && "md:col-span-2 lg:px-24",
              )}
            >
              <Image
                src={shot.image}
                alt={shot.alt}
                sizes="(width < 760px) 94vw, 650px"
                className={shot.bleed ? "size-full object-cover" : "rounded-[8px] shadow-float"}
              />
              {shot.caption ? (
                <figcaption className="absolute bottom-4 left-4 rounded-pill bg-paper/90 px-3.5 py-1.5 text-small font-medium text-ink md:bottom-6 md:left-6">
                  {shot.caption}
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
