import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { TextLink } from "@/components/ui/text-link";
import { voices, voicesBand } from "@/content/voices";

/** What clients wrote, word for word, with no photos and no star ratings. */
export function Voices() {
  return (
    <Section id="voices" aria-labelledby="voices-heading">
      <Container>
        <SectionHeader id="voices-heading" title={voicesBand.heading} />
        <Reveal as="ul" stagger={100} className="grid gap-x-10 gap-y-6 md:grid-cols-3 lg:gap-x-16">
          {voices.map((voice) => (
            // Two rows shared across the columns, so the names line up under quotes of any length.
            <li key={voice.name} className="row-span-2 grid grid-rows-subgrid max-md:mb-6">
              <figure className="row-span-2 grid grid-rows-subgrid border-t border-divider pt-6">
                <blockquote className="text-lede text-pretty">&ldquo;{voice.quote}&rdquo;</blockquote>
                <figcaption>
                  <span className="block font-medium">{voice.name}</span>
                  <span className="block text-small text-copy">{voice.role}</span>
                  {"caseHref" in voice ? (
                    <TextLink href={voice.caseHref} className="text-small">
                      {voicesBand.caseLabel}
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
