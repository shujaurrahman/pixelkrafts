import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cropClass, cropStyle } from "@/components/ui/photo-crop";
import { Section, type Tone } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { founder, founderNote } from "@/content/team";
import { cx } from "@/lib/cx";

type FounderNoteProps = { tone?: Tone };

/**
 * The founder's photo beside a short note in the founder's own words, signed
 * with the name, title and LinkedIn. On phones a small photo sits beside the
 * heading and the note runs full width under both, as a byline would.
 */
export function FounderNote({ tone = "paper" }: FounderNoteProps) {
  return (
    <Section id="founder" tone={tone} aria-labelledby="founder-heading">
      <Container>
        <Reveal className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-x-4 gap-y-5 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div
            className="zoom-host relative aspect-[4/5] w-full max-w-[22rem] self-start overflow-hidden rounded-panel bg-tint max-sm:rounded-card sm:self-auto"
            style={cropStyle(founder.crop)}
          >
            <div className="zoom-media absolute inset-0">
              <Image
                src={founder.photo.image}
                alt={founder.photo.alt}
                fill
                placeholder="blur"
                sizes={`(min-width: 64rem) ${Math.ceil(352 * founder.crop.zoom)}px, (min-width: 37.5rem) ${Math.ceil(36 * founder.crop.zoom)}vw, ${Math.ceil(88 * founder.crop.zoom)}px`}
                className={cx("object-cover contrast-[1.05] grayscale", cropClass)}
              />
            </div>
          </div>
          <div className="min-w-0 max-sm:contents">
            <div>
              <Eyebrow className="mb-2 sm:mb-5">{founderNote.eyebrow}</Eyebrow>
              <h2 id="founder-heading" className="text-display text-balance">
                {founderNote.heading}
              </h2>
            </div>
            <div className="mt-6 space-y-4 max-sm:col-span-2 max-sm:mt-0 text-lede text-pretty text-copy">
              {founderNote.note.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-end gap-x-6 gap-y-2 border-t border-line pt-6 max-sm:col-span-2 max-sm:mt-0 max-sm:pt-5">
              <div>
                <p className="font-medium text-ink">{founder.name}</p>
                <p className="text-small text-muted">{founder.title}</p>
              </div>
              {founder.links.map((link) => (
                <TextLink key={link.href} href={link.href} arrow className="text-small">
                  <span className="sr-only">{founder.name}, </span>
                  {link.label}
                </TextLink>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
