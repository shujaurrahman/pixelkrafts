import { AiEngineMark } from "@/components/brand/ai-engines";
import { DotField } from "@/components/motion/dot-field";
import { PlayGate } from "@/components/motion/play-gate";
import { Crumbs } from "@/components/offering/service/parts";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ctas } from "@/content/global";
import { offeringHref } from "@/content/offerings";
import { aiSearchStory, type Service } from "@/content/services";
import { serviceLabels } from "@/content/services/labels";
import { AnswerBoard } from "./answer-board";
import { EngineRotator } from "./engine-rotator";

const story = aiSearchStory;

/**
 * The opening: a headline whose AI tool turns over, the marks of the tools we
 * check, then the answer board that shows the whole service in four steps.
 */
export function AiSearchHero({ service }: { service: Service }) {
  const { hero } = story;
  const names = new Intl.ListFormat("en-GB", { type: "disjunction" }).format(hero.engines.map((engine) => engine.label));

  return (
    <header className="relative isolate overflow-x-clip pt-8 pb-section-tight sm:pt-10">
      <DotField mask="page" className="absolute inset-x-0 top-0 -z-10 h-[min(100%,44rem)]" />
      <Container>
        <Crumbs
          items={[{ label: "Home", href: "/" }, serviceLabels.hub, { label: service.name, href: offeringHref(service) }]}
          className="mb-8 flex justify-center sm:mb-16"
        />
        <PlayGate className="mx-auto max-w-[60rem] text-center">
          <Eyebrow detail={`${hero.index} / ${service.name}`} className="mb-7 justify-center">
            {service.hero.eyebrow}
          </Eyebrow>
          <h1 className="text-hero text-balance">
            <span className="block">{hero.lead}</span> <span className="sr-only">{names}</span>{" "}
            <span className="mt-[0.14em] block">
              <EngineRotator engines={hero.engines} />
            </span>{" "}
            <span className="mt-[0.08em] block text-brand-vivid">{service.hero.accent}</span>
          </h1>
          <p className="mx-auto mt-7 max-w-[38em] text-lede text-pretty text-copy">{service.hero.lede}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href={hero.cta.href}>{hero.cta.label}</ButtonLink>
            <ButtonLink href={ctas.call.href} variant="dark">
              {ctas.call.label}
            </ButtonLink>
          </div>
          <div className="mt-8 flex flex-col items-center gap-4 sm:mt-12">
            <p className="font-mono text-micro text-muted uppercase">{hero.checks}</p>
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-slate">
              {hero.engines.map((engine) => (
                <li key={engine.id} className="flex items-center gap-2 text-small">
                  <AiEngineMark id={engine.id} className="text-lg" />
                  {engine.label}
                </li>
              ))}
            </ul>
          </div>
        </PlayGate>

        <div className="wash-panel mt-10 rounded-panel p-3 sm:mt-16 sm:p-6 lg:p-10">
          <div className="mx-auto max-w-[68rem]">
            <AnswerBoard demo={story.demo} engines={hero.engines} />
          </div>
        </div>
      </Container>
    </header>
  );
}
