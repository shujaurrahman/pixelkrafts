import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { TextLink } from "@/components/ui/text-link";
import { voices, voicesBand } from "@/content/voices";

/** What clients wrote, word for word, with no photos and no star ratings. On a phone the quotes sit in a row to swipe. */
export function Voices() {
  return (
    <Section id="voices" aria-labelledby="voices-heading">
      <Container>
        <SectionHeader id="voices-heading" title={voicesBand.heading} />
        <Reveal
          as="ul"
          stagger={100}
          className="gap-x-6 max-md:-mx-gutter max-md:flex max-md:snap-x max-md:snap-mandatory max-md:scroll-px-gutter max-md:overflow-x-auto max-md:px-gutter md:grid md:grid-cols-3 md:gap-x-10 md:gap-y-6 lg:gap-x-16 [scrollbar-width:none]"
        >
          {voices.map((voice) => (
            // Two rows shared across the columns, so the names line up under quotes of any length.
            <li key={voice.name} className="max-md:w-[80vw] max-md:flex-none max-md:snap-start md:row-span-2 md:grid md:grid-rows-subgrid">
              <figure className="border-t border-divider pt-6 max-md:grid max-md:gap-5 md:row-span-2 md:grid md:grid-rows-subgrid">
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
