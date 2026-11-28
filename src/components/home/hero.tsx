import { DotField } from "@/components/motion/dot-field";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { TextLink } from "@/components/ui/text-link";
import type { homePage } from "@/content/home";
import { offeringBySlug } from "@/content/offerings";
import { cx } from "@/lib/cx";
import { HeroGlobe } from "./hero-globe";
import { HeroPlus } from "./hero-plus";
import styles from "./hero.module.css";

type HomeHeroProps = (typeof homePage)["hero"];

/**
 * The home hero, after Antino's: the promise over a dot field that ripples
 * under the pointer, then a pale stage with a turning globe of what we build.
 */
export function HomeHero({ eyebrow, heading, accent, lede, cta, secondaryCta, orbit, orbitLabel, tags, words, link, sphereLabel }: HomeHeroProps) {
  const names = orbit.map((slug) => offeringBySlug(slug).name);
  return (
    <header className="relative isolate overflow-x-clip pt-10 pb-6 sm:pt-16 sm:pb-8">
      <DotField mask="hero" />
      <Container>
        <div className="mx-auto max-w-[80rem] text-center">
          {/* On phones the list wraps to two balanced lines, so the dot steps aside. */}
          <Eyebrow className="mb-7 flex-nowrap! justify-center text-center *:text-balance max-sm:[&>.signal-dot]:hidden">{eyebrow}</Eyebrow>
          <h1 className="text-hero leading-[0.98] text-balance">
            {heading} <span className="block text-brand-vivid">{accent}</span>
          </h1>
          <p className="mx-auto mt-7 max-w-[38em] text-lede text-pretty text-copy">{lede}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
            <ButtonLink href={secondaryCta.href} variant="dark">
              {secondaryCta.label}
            </ButtonLink>
          </div>
        </div>
        <div className={cx(styles.stage, "mt-14 h-[clamp(21.25rem,40vw,35rem)] sm:mt-16")}>
          <p className="sr-only">
            {sphereLabel} {orbitLabel}: {names.join(", ")}.
          </p>
          <HeroPlus words={words} />
          <HeroGlobe tags={tags} speed={0.5} className="z-2 h-full" />
          <TextLink
            href={link.href}
            className="absolute right-5 bottom-3 z-5 text-small *:text-brand-vivid sm:right-6 sm:bottom-4"
          >
            {link.label}
          </TextLink>
        </div>
      </Container>
    </header>
  );
}
