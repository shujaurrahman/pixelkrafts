import { DotField } from "@/components/motion/dot-field";
import { PlayGate } from "@/components/motion/play-gate";
import { Breadcrumb } from "@/components/sections/breadcrumb";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Illustrative } from "@/components/ui/illustrative";
import { ctas } from "@/content/global";
import { aiSearchStory } from "@/content/services";
import type { Cta, Offering } from "@/content/types";
import { AnswerBoard } from "./answer-board";
import { EngineRotator } from "./engine-rotator";

/** The opening of the AI search page: a headline whose AI tool turns over, then a board that plays the service in four steps. */
export function AiSearchHero({ breadcrumb, hero }: { breadcrumb: readonly Cta[]; hero: Offering["hero"] }) {
  const { hero: story, demo } = aiSearchStory;
  const names = new Intl.ListFormat("en-GB", { type: "disjunction" }).format(story.engines.map((engine) => engine.label));

  return (
    <header className="relative isolate overflow-x-clip pt-8 pb-section-tight sm:pt-20">
      <DotField mask="page" className="absolute inset-x-0 top-0 -z-10 h-[min(100%,44rem)]" />
      <Container>
        <Breadcrumb items={breadcrumb} className="mb-3 flex justify-center sm:mb-5" />
        <PlayGate className="mx-auto max-w-[56rem] text-center">
          <h1 className="text-page text-balance">
            <span className="block">{story.lead}</span> <span className="sr-only">{names}</span>{" "}
            <span className="mt-[0.14em] block">
              <EngineRotator engines={story.engines} />
            </span>{" "}
            <span className="mt-[0.08em] block text-brand-vivid">{hero.accent}</span>
          </h1>
          <p className="mx-auto mt-4 max-w-[34em] text-lede text-balance text-copy sm:mt-6">{hero.lede}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3 sm:mt-9">
            <ButtonLink href={story.cta.href}>{story.cta.label}</ButtonLink>
            <ButtonLink href={ctas.call.href} variant="dark">
              {ctas.call.label}
            </ButtonLink>
          </div>
        </PlayGate>

        <div className="relative mt-10 rounded-[12px] bg-panel-2 px-3 pt-11 pb-3 sm:mt-16 sm:px-8 sm:pt-14 sm:pb-8 lg:px-12 lg:pb-12">
          <Illustrative className="absolute top-4 right-4 sm:top-5 sm:right-5" />
          <div className="mx-auto max-w-[68rem]">
            <AnswerBoard demo={demo} engines={story.engines} />
          </div>
        </div>
      </Container>
    </header>
  );
}
