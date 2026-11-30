import type { CSSProperties } from "react";
import { PlayGate } from "@/components/motion/play-gate";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import type { homePage } from "@/content/home";
import { cx } from "@/lib/cx";
import { PlaybookScreen } from "./ai-playbook-screens";
import styles from "./ai-playbook.module.css";
import { snapCard, snapRow } from "./snap-row";

type HomeAiPlaybookProps = (typeof homePage)["aiPlaybook"];

/**
 * How the AI search work runs, after Cintra's "how it works": one card per
 * step, the words on the left and a violet panel on the right with a screen
 * that acts the step out. From 1080px the cards stick under the header and
 * stack on each other as the page scrolls. On phones the cards run in one row
 * that scrolls sideways instead, each step a card's width.
 */
export function HomeAiPlaybook({ eyebrow, eyebrowDetail, heading, accent, lede, steps, caption }: HomeAiPlaybookProps) {
  return (
    <Section id="how-ai-search-works" tone="tint" aria-labelledby="how-ai-search-works-heading">
      <Container>
        <div className="grid items-end gap-x-24 gap-y-6 lg:grid-cols-2">
          <div className="flex flex-col gap-5">
            <Eyebrow detail={eyebrowDetail}>{eyebrow}</Eyebrow>
            <h2 id="how-ai-search-works-heading" className="text-display text-balance">
              {heading} <span className="text-brand-vivid">{accent}</span>
            </h2>
          </div>
          <p className="max-w-[34rem] text-body leading-[1.6] text-copy">{lede}</p>
        </div>

        <ol className={cx("mt-[clamp(3rem,6vw,5rem)] grid gap-5 max-sm:mt-8", snapRow)}>
          {steps.map((step, index) => (
            <li key={step.tag} className={cx(styles.item, snapCard)} style={{ "--i": index } as CSSProperties}>
              {/* In the phone row the cards share one height; the words stay together
                  at the top and the slack falls below them, not between heading and text. */}
              <article className="grid overflow-hidden rounded-panel border border-line bg-paper shadow-card max-sm:h-full max-sm:grid-rows-[minmax(0,1fr)_auto] lg:min-h-[28rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                <div className="flex flex-col justify-between gap-6 p-5 max-sm:justify-start sm:gap-10 sm:p-10">
                  <div>
                    <p className="flex items-center gap-2 font-mono text-micro text-slate uppercase">
                      <span aria-hidden="true" className="signal-dot" />
                      {String(index + 1).padStart(2, "0")} / {step.tag}
                    </p>
                    <h3 className="mt-3 font-display text-heading text-balance sm:mt-5">{step.title}</h3>
                  </div>
                  <div>
                    <p className="max-w-[28rem] text-body leading-[1.6] text-pretty text-copy">{step.body}</p>
                    <p className="mt-5 font-mono text-micro text-faint uppercase">{caption}</p>
                  </div>
                </div>
                <PlayGate threshold={0.4} className={styles.panel}>
                  <PlaybookScreen index={index} />
                </PlayGate>
              </article>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
