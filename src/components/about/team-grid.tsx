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
 * Photo widths: two fifths of the page on phones, a third of it from 600px,
 * then a third of the team column beside the heading from 1080px, 265px at
 * most. A zoomed crop shows the photo larger than its tile, so it asks for
 * more pixels.
 */
function tileSizes(zoom = 1) {
  return [
    `(min-width: 90rem) ${Math.ceil(265 * zoom)}px`,
    `(min-width: 67.5rem) ${Math.ceil(19 * zoom)}vw`,
    `(min-width: 37.5rem) ${Math.ceil(31 * zoom)}vw`,
    `${Math.ceil(38 * zoom)}vw`,
  ].join(", ");
}

const nameClass = "text-lede leading-snug text-balance xl:text-title";

/**
 * Leaders with a photo and a title get a 4:5 photo with their bio and links:
 * on phones one leader to a row, the photo beside the words; from 600px three
 * tiles to a row, each tile's photo, name, title and bio on rows shared across
 * the grid, so a name that wraps keeps the titles beside it level.
 *
 * Anyone still missing either is listed under the tiles as a compact entry,
 * their name beside a small monogram tile, so no tile reads as a missing photo.
 * From 24rem wide, enough for a full name in each column, the entries sit two
 * to a row in line with the tiles; narrower, they stack, so a name never
 * breaks. Adding a photo and a title in team.ts turns an entry into a full tile.
 * The photos were taken in different light, so one black-and-white grade makes
 * them read as a set.
 */
export function TeamGrid({ items }: TeamGridProps) {
  const tiles = items.filter(hasTile);
  const entries = items.filter((person) => !hasTile(person));

  return (
    <div className="@container">
      <ul className="grid gap-y-8 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-10">
        {tiles.map((person, index) => (
          <Reveal
            as="li"
            key={person.name}
            delay={index * 70}
            className="zoom-host flex items-start gap-4 sm:row-span-4 sm:grid sm:grid-rows-subgrid sm:gap-0"
          >
            <div
              className="relative aspect-[4/5] w-2/5 flex-none overflow-hidden rounded-card bg-tint sm:w-auto"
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
            {/* On phones the words stack beside the photo; from 600px they join the tile's shared rows. */}
            <div className="min-w-0 flex-1 sm:contents">
              <h3 className={cx("sm:mt-4", nameClass)}>{person.name}</h3>
              <p className="mt-1 text-small text-muted">{person.title}</p>
              <div className="flex flex-col items-start">
                {person.bio ? <p className="mt-3 text-small text-pretty text-copy">{person.bio}</p> : null}
                {person.links?.map((link) => (
                  <TextLink key={link.href} href={link.href} arrow className="mt-1 text-small">
                    <span className="sr-only">{person.name}, </span>
                    {link.label}
                  </TextLink>
                ))}
              </div>
            </div>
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
