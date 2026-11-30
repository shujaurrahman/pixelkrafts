import { PlayGate } from "@/components/motion/play-gate";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import type { homePage } from "@/content/home";
import { cx } from "@/lib/cx";
import styles from "./home-cta.module.css";

type HomeCtaProps = (typeof homePage)["closing"];

/**
 * The home page's last word, after Antino's closing band: a dark panel lit by
 * slow violet rays from below, one big line, both ways to reach us, and the
 * three steps that follow, joined by a line that draws across on arrival.
 * The footer hides its own smaller call to action on this page.
 */
export function HomeCta({ eyebrow, heading, accent, lede, steps, cta, secondaryCta }: HomeCtaProps) {
  return (
    <Section id="home-cta" aria-labelledby="home-cta-heading">
      <Container>
        <PlayGate
          threshold={0.3}
          className="tone-ink relative isolate overflow-hidden rounded-panel px-5 pt-12 pb-6 sm:px-10 sm:pt-20 sm:pb-10 lg:px-16 lg:pt-24 lg:pb-16"
        >
          <div aria-hidden="true" className="ink-grid absolute inset-0 -z-10 mask-radial-from-5% mask-radial-to-70% mask-radial-at-top" />
          <div aria-hidden="true" className={cx(styles.rays, "-z-10")} />
          <div aria-hidden="true" className={cx(styles.core, "-z-10")} />

          <div className="mx-auto flex max-w-[52rem] flex-col items-center text-center">
            {eyebrow ? <Eyebrow className="text-brand-bright">{eyebrow}</Eyebrow> : null}
            <h2 id="home-cta-heading" className="mt-4 text-display text-balance text-paper sm:mt-6">
              {heading} <span className="block text-brand-bright">{accent}</span>
            </h2>
            <p className="mt-4 max-w-[36rem] text-lede text-pretty text-copy sm:mt-6">{lede}</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3 sm:mt-9">
              <ButtonLink href={cta.href} arrow>
                {cta.label}
              </ButtonLink>
              <ButtonLink href={secondaryCta.href} variant="secondary" arrow>
                {secondaryCta.label}
              </ButtonLink>
            </div>
          </div>

          <ol className="relative mt-10 grid gap-2.5 sm:mt-20 sm:gap-3 lg:grid-cols-3 lg:gap-10">
            {/* The line through the numbers, from the first to the last. */}
            <span
              aria-hidden="true"
              className={cx(
                styles.track,
                "absolute inset-x-[16.67%] top-5 hidden h-px bg-linear-to-r from-brand-bright via-brand-bright/50 to-on-ink-line lg:block",
              )}
            />
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-4 rounded-panel border border-on-ink-line bg-white/[0.03] p-4 backdrop-blur-sm sm:p-5 lg:flex lg:flex-col lg:items-center lg:gap-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:text-center lg:backdrop-blur-none"
              >
                {/* The list is ordered already, so the number is decoration. */}
                <span
                  aria-hidden="true"
                  className={cx(
                    "grid size-10 place-items-center rounded-full font-mono text-small tabular-nums ring-4 ring-ink",
                    index === 0 ? "bg-brand text-paper" : "border border-on-ink-line bg-ink text-paper",
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="lg:mt-5">
                  <p className="font-mono text-micro text-brand-bright uppercase">{step.when}</p>
                  <h3 className="mt-2 font-display text-title text-paper">{step.title}</h3>
                  <p className="mt-1.5 text-small text-pretty text-on-ink-muted lg:mx-auto lg:max-w-[18rem]">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </PlayGate>
      </Container>
    </Section>
  );
}
