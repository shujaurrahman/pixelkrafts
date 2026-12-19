import type { ReactNode } from "react";
import { DotField } from "@/components/motion/dot-field";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import type { Hero } from "@/content/types";
import { cx } from "@/lib/cx";
import { Breadcrumb } from "./breadcrumb";

type PageHeroProps = Hero & {
  /** An object beside the copy, such as a screen or a panel. Without one the hero is centred. */
  aside?: ReactNode;
  /** Full-width media under the hero, such as a product screen or a map. */
  media?: ReactNode;
  /** A line under the actions, such as another way to get in touch. */
  children?: ReactNode;
};

/**
 * The opening of an inner page: the way back up, one heading with an optional violet
 * second line, one sentence and the actions, over a dot field that ripples under the
 * pointer. Centred by default; an aside moves the copy to the left.
 */
export function PageHero({ breadcrumb, heading, accent, lede, cta, secondaryCta, aside, media, children }: PageHeroProps) {
  const centred = !aside;
  const copy = (
    <div className={cx(centred ? "mx-auto max-w-[56rem] text-center" : "max-w-copy")}>
      {breadcrumb ? <Breadcrumb items={breadcrumb} className={cx("mb-3 sm:mb-5", centred && "flex justify-center")} /> : null}
      <h1 className="text-page text-balance">
        {heading}
        {accent ? <span className="block text-brand-vivid"> {accent}</span> : null}
      </h1>
      {lede ? <p className={cx("mt-4 max-w-[34em] text-lede text-copy sm:mt-6", centred ? "mx-auto text-balance" : "text-pretty")}>{lede}</p> : null}
      {cta || secondaryCta ? (
        <div className={cx("mt-7 flex flex-wrap gap-3 sm:mt-9", centred && "justify-center")}>
          {cta ? <ButtonLink href={cta.href}>{cta.label}</ButtonLink> : null}
          {secondaryCta ? (
            <ButtonLink href={secondaryCta.href} variant="dark">
              {secondaryCta.label}
            </ButtonLink>
          ) : null}
        </div>
      ) : null}
      {children ? <div className={cx("mt-5 sm:mt-6", centred && "flex justify-center")}>{children}</div> : null}
    </div>
  );

  return (
    <header className="relative isolate overflow-x-clip pt-8 pb-section-tight sm:pt-20">
      <DotField mask="page" className="absolute inset-x-0 top-0 -z-10 h-[min(100%,40rem)]" />
      <Container>
        {aside ? (
          <div className="grid gap-10 sm:gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
            {copy}
            <div>{aside}</div>
          </div>
        ) : (
          copy
        )}
        {media ? <div className="mt-10 sm:mt-16">{media}</div> : null}
      </Container>
    </header>
  );
}
