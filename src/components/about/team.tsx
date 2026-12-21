import Image from "next/image";
import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { cropClass, cropStyle } from "@/components/ui/photo-crop";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { initials, team, teamSection, type TeamMember } from "@/content/team";
import { cx } from "@/lib/cx";
import styles from "./team.module.css";

/**
 * Photo widths: a quarter of the site width from 760px (312px at most), half
 * of it below. A zoomed crop shows the photo larger than its frame, so it asks
 * for more pixels.
 */
function photoSizes(zoom = 1) {
  return [
    `(min-width: 82.5rem) ${Math.ceil(312 * zoom)}px`,
    `(min-width: 47.5rem) ${Math.ceil(23 * zoom)}vw`,
    `${Math.ceil(47 * zoom)}vw`,
  ].join(", ");
}

/**
 * Someone without a photo yet: their initials drawn in lit violet dots on the
 * same dark, dotted panel as the menu pictures, so the tile reads as part of
 * the set rather than a missing photo.
 */
function InitialsPanel({ name }: { name: string }) {
  const letters = initials(name);
  const id = `team-${letters}`;

  return (
    <svg viewBox="0 0 160 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 size-full bg-[#131314]">
      <defs>
        <radialGradient id={`${id}-glow`} cx="50%" cy="46%" r="60%">
          <stop offset="0" stopColor="#7b2ff7" stopOpacity="0.42" />
          <stop offset="1" stopColor="#7b2ff7" stopOpacity="0" />
        </radialGradient>
        <pattern id={`${id}-dots`} width="3.2" height="3.2" patternUnits="userSpaceOnUse">
          <circle cx="1.6" cy="1.6" r="0.6" fill="rgb(250 250 249 / 0.16)" />
        </pattern>
        <pattern id={`${id}-lit`} width="3.2" height="3.2" patternUnits="userSpaceOnUse">
          <circle cx="1.6" cy="1.6" r="0.95" fill="#c4b5fd" />
        </pattern>
        {/* The letters as a stencil: only the dots inside them light up. */}
        <mask id={`${id}-mask`}>
          <text
            x="80"
            y="124"
            textAnchor="middle"
            fontSize="92"
            fontWeight="500"
            letterSpacing="3"
            fill="#fff"
            className="font-display"
          >
            {letters}
          </text>
        </mask>
      </defs>
      <rect width="160" height="200" fill={`url(#${id}-glow)`} />
      <rect width="160" height="200" fill={`url(#${id}-dots)`} />
      <rect width="160" height="200" fill={`url(#${id}-lit)`} mask={`url(#${id}-mask)`} />
    </svg>
  );
}

/** What someone works on, as a tag over their photo from 600px. */
function FocusTag({ children }: { children: string }) {
  return (
    <span className="absolute bottom-3 left-3 flex max-w-[calc(100%-1.5rem)] items-center gap-2 rounded-full bg-[#131314]/72 py-1.5 pr-3 pl-2.5 font-mono text-[0.75rem] leading-none text-white ring-1 ring-white/12 backdrop-blur-md max-sm:hidden">
      <span aria-hidden="true" className="size-1.5 flex-none rounded-full bg-brand-bright shadow-[0_0_8px_2px_rgb(167_139_250/0.6)]" />
      <span className="truncate">{children}</span>
    </span>
  );
}

function Portrait({ person }: { person: TeamMember }) {
  const { photo, crop } = person;

  return (
    <div
      className={cx("relative aspect-[4/5] overflow-hidden rounded-card bg-tint", styles.scan)}
      style={crop ? cropStyle(crop) : undefined}
    >
      {photo ? (
        // The crop zooms the photo itself, so the hover zoom sits on a layer around it.
        <div className="zoom-media absolute inset-0">
          <Image
            src={photo.image}
            alt={photo.alt}
            fill
            placeholder="blur"
            sizes={photoSizes(crop?.zoom)}
            className={cx(
              "object-cover contrast-[1.05] grayscale transition-[filter] duration-700 ease-out",
              "group-hover:grayscale-0 group-focus-within:grayscale-0",
              crop && cropClass,
            )}
          />
        </div>
      ) : (
        <div className="zoom-media absolute inset-0">
          <InitialsPanel name={person.name} />
        </div>
      )}
      <FocusTag>{person.focus}</FocusTag>
    </div>
  );
}

/**
 * The team on /about: a heading with the headcount beside it, then everyone a
 * client works with, founders first. Each tile is a 4:5 portrait with a tag
 * for what they work on, then their name, title and LinkedIn: two to a row on
 * phones, four from 760px, each part on a row shared across the grid so a name
 * that wraps keeps the titles beside it level. The photos were taken in
 * different light, so one black-and-white grade makes them a set; hovering a
 * tile brings its colour back. On phones the tag moves under the title.
 *
 * The list has no row gap: a subgrid takes its parent's gap between its own
 * rows, which would hold every line of text 40px apart. Each card's bottom
 * padding spaces the rows of cards instead (the last row's is taken back).
 */
export function Team() {
  const { heading, line, people } = teamSection;

  return (
    <Section id="team" aria-labelledby="team-heading">
      <Container>
        <div className="mb-head grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <Reveal stagger={90} className="max-w-[46rem]">
            <h2 id="team-heading" className="text-display text-balance">
              {heading}
            </h2>
            <p className="mt-3 max-w-[38em] text-lede text-pretty text-copy sm:mt-5">{line}</p>
          </Reveal>
          <Reveal delay={180} className="flex items-end gap-4 lg:flex-col lg:items-end lg:gap-2 lg:text-right">
            <CountUp
              value={people.value}
              className="font-display text-[clamp(3.5rem,2.4rem+3.6vw,6rem)] leading-[0.8] tracking-[-0.05em] text-accent tabular-nums"
            />
            <span className="max-w-[16ch] text-small text-balance text-copy">{people.label}</span>
          </Reveal>
        </div>
        <Reveal as="ul" stagger={110} className="grid grid-cols-2 gap-x-4 max-md:-mb-10 sm:gap-x-6 md:grid-cols-4">
          {team.map((person) => (
            <li key={person.name} className="group zoom-host row-span-5 grid grid-rows-subgrid pb-10 md:pb-0">
              <Portrait person={person} />
              <h3 className="mt-4 text-body leading-snug text-balance sm:text-lede xl:text-title">{person.name}</h3>
              <p className="mt-0.5 text-caption text-muted sm:text-small">{person.title}</p>
              <p className="mt-1.5 font-mono text-[0.75rem] leading-snug text-accent sm:hidden">{person.focus}</p>
              <div>
                {person.links.map((link) => (
                  <TextLink key={link.href} href={link.href} className="text-caption sm:text-small">
                    <span className="sr-only">{person.name}, </span>
                    {link.label}
                  </TextLink>
                ))}
              </div>
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
