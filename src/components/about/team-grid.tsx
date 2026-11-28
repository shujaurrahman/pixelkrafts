import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { cropClass, cropStyle } from "@/components/ui/photo-crop";
import { TextLink } from "@/components/ui/text-link";
import type { TeamMember } from "@/content/team";
import { cx } from "@/lib/cx";

type TeamGridProps = { items: readonly TeamMember[] };

type TiledMember = TeamMember & Required<Pick<TeamMember, "photo" | "title">>;

/** Leaders with a photo and a title get a full tile; anyone else a compact entry. */
function hasTile(person: TeamMember): person is TiledMember {
  return Boolean(person.photo && person.title);
}

/**
 * Tile widths: half the page on phones, then half of the team column beside the
 * heading from 760px, 343px at most. A zoomed crop shows the photo larger than
 * its tile, so it asks for more pixels.
 */
function tileSizes(zoom = 1) {
  return [
    `(min-width: 80rem) ${Math.ceil(343 * zoom)}px`,
    `(min-width: 47.5rem) ${Math.ceil(25 * zoom)}vw`,
    `${Math.ceil(47 * zoom)}vw`,
  ].join(", ");
}

const nameClass = "text-lede leading-snug xl:text-title";

/**
 * Leaders with a photo and a title get a 4:5 tile with their bio and links, two
 * to a row. Anyone still missing either is listed under the tiles as a compact
 * entry, their name beside a small monogram tile, so no tile reads as a missing
 * photo. From 24rem wide, enough for a full name in each column, the entries sit
 * two to a row in line with the tiles; narrower, they stack, so a name never
 * breaks. Adding a photo and a title in team.ts turns an entry into a full tile.
 * The photos were taken in different light, so one black-and-white grade makes
 * them read as a set.
 */
export function TeamGrid({ items }: TeamGridProps) {
  const tiles = items.filter(hasTile);
  const entries = items.filter((person) => !hasTile(person));

  return (
    <div className="@container">
      <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6">
        {tiles.map((person, index) => (
          <Reveal as="li" key={person.name} delay={index * 70} className="zoom-host flex flex-col">
            <div
              className="relative aspect-[4/5] overflow-hidden rounded-card bg-tint"
              style={person.crop ? cropStyle(person.crop) : undefined}
            >
              {/* The crop zooms the photo itself, so the hover zoom sits on a layer around it. */}
              <div className="zoom-media absolute inset-0">
                <Image
                  src={person.photo.image}
                  alt={person.photo.alt}
                  fill
                  placeholder="blur"
                  sizes={tileSizes(person.crop?.zoom)}
                  className={cx("object-cover contrast-[1.05] grayscale", person.crop && cropClass)}
                />
              </div>
            </div>
            <h3 className={cx("mt-4", nameClass)}>{person.name}</h3>
            <p className="mt-1 text-small text-muted">{person.title}</p>
            {person.bio ? <p className="mt-3 text-small text-pretty text-copy">{person.bio}</p> : null}
            {person.links?.map((link) => (
              <TextLink key={link.href} href={link.href} arrow className="mt-1 self-start text-small">
                <span className="sr-only">{person.name}, </span>
                {link.label}
              </TextLink>
            ))}
          </Reveal>
        ))}
      </ul>
      {entries.length > 0 ? (
        <ul className="mt-10 grid gap-x-4 gap-y-4 sm:gap-x-6 @min-[24rem]:grid-cols-2">
          {entries.map((person, index) => (
            <Reveal
              as="li"
              key={person.name}
              delay={(tiles.length + index) * 70}
              className="flex items-center gap-3"
            >
              <span
                aria-hidden="true"
                className="tone-tint grid size-12 flex-none place-items-center rounded-card font-mono text-caption uppercase ring-1 ring-line ring-inset"
              >
                {person.monogram}
              </span>
              <div>
                <h3 className={nameClass}>{person.name}</h3>
                {person.title ? <p className="text-small text-muted">{person.title}</p> : null}
              </div>
            </Reveal>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
