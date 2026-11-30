import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import type { Band } from "@/content/types";
import { cx } from "@/lib/cx";

type CtaBandProps = Band & { id?: string };

/**
 * A short band that asks for one action: a centred heading on the warm wash
 * over a dot field. "quiet" is a white card, for a band beside another panel.
 */
export function CtaBand({ id = "cta", tone, eyebrow, heading, lede, cta, secondaryCta, secondaryLink }: CtaBandProps) {
  const headingId = `${id}-heading`;

  return (
    <Section id={id} aria-labelledby={headingId}>
      <Container>
        <div
          className={cx(
            "relative isolate overflow-hidden rounded-panel px-5 py-10 text-center sm:px-10 sm:py-14 lg:py-20",
            tone === "quiet" ? "border border-line bg-paper" : "wash-panel",
          )}
        >
          {tone === "quiet" ? null : (
            <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 opacity-60 mask-radial-from-10% mask-radial-to-75%" />
          )}
          {eyebrow ? <Eyebrow className="mb-3 justify-center sm:mb-5">{eyebrow}</Eyebrow> : null}
          <h2 id={headingId} className="mx-auto max-w-[22em] text-display text-balance">
            {heading}
          </h2>
          <p className="mx-auto mt-3 max-w-[36em] sm:mt-5 text-lede text-pretty text-copy">{lede}</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-9">
            <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
            {secondaryCta ? (
              <ButtonLink href={secondaryCta.href} variant="dark">
                {secondaryCta.label}
              </ButtonLink>
            ) : null}
            {secondaryLink ? (
              <TextLink href={secondaryLink.href} className="sm:ms-3">
                {secondaryLink.label}
              </TextLink>
            ) : null}
          </div>
        </div>
      </Container>
    </Section>
  );
}
