import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { TextLink } from "@/components/ui/text-link";
import { snapCardMd, snapRowMd } from "@/components/ui/snap-row";
import { voices, voicesBand } from "@/content/voices";
import { cx } from "@/lib/cx";

// "R.A. Malik" gives "RM", "Vikram Dhawan" gives "VD".
function initials(name: string) {
  const words = name.replace(/\./g, " ").split(/\s+/).filter(Boolean);
  return `${words[0]?.[0] ?? ""}${words.at(-1)?.[0] ?? ""}`.toUpperCase();
}

/**
 * What clients wrote, word for word, with initials in place of photos and no star ratings.
 * Below tablet width the quotes become one row that scrolls sideways, so three long
 * cards do not stack into a column taller than the screen.
 */
export function Voices({ tone = "tint" }: { tone?: "paper" | "tint" }) {
  return (
    <Section id="voices" tone={tone} aria-labelledby="voices-heading">
      <Container>
        <SectionHeader id="voices-heading" eyebrow={voicesBand.eyebrow} title={voicesBand.heading} accent={voicesBand.accent} />
        <Reveal as="ul" stagger={100} rail="md" className={cx("grid gap-4 md:grid-cols-3 lg:gap-5", snapRowMd)}>
          {voices.map((voice) => (
            <li key={voice.name} className={cx("flex", snapCardMd)}>
              <figure className="relative flex w-full flex-col gap-6 overflow-hidden rounded-panel bg-paper p-5 ring-1 ring-line sm:p-7 md:gap-8 lg:p-8">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-6 -right-2 font-display text-[9rem] leading-none text-brand/10 select-none"
                >
                  &rdquo;
                </span>
                <blockquote className="relative flex-1">
                  <p className="text-body text-pretty text-ink lg:text-[1.0625rem]">&ldquo;{voice.quote}&rdquo;</p>
                </blockquote>
                <figcaption className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-5">
                  <span
                    aria-hidden="true"
                    className="grid size-11 flex-none place-items-center rounded-full bg-brand-soft font-display text-small text-brand"
                  >
                    {initials(voice.name)}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="font-medium text-ink">{voice.name}</span>
                    <span className="text-caption text-muted">{voice.role}</span>
                  </span>
                  {"caseHref" in voice ? (
                    <TextLink href={voice.caseHref} className="text-small text-brand">
                      {voicesBand.caseLabel}
                      <span className="sr-only">: {voice.role}</span>
                    </TextLink>
                  ) : null}
                </figcaption>
              </figure>
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
