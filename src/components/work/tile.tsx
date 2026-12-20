import { Icon } from "@/components/ui/icon";
import { SmartLink } from "@/components/ui/smart-link";
import type { ShownCase } from "@/content/work";
import { cx } from "@/lib/cx";
import { WorkStage, type StageShape } from "./stage";

type WorkTileProps = {
  item: ShownCase;
  shape?: StageShape;
  as?: "h2" | "h3" | "h4";
  preload?: boolean;
};

const names = { half: "text-heading", wide: "text-display", mini: "text-title" } as const;

/** A project as a card: its name, one line and the work itself. The whole card is the link. */
export function WorkTile({ item, shape = "half", as: Heading = "h3", preload }: WorkTileProps) {
  return (
    <article className="group h-full rounded-[1rem] outline-offset-4 outline-(--tone-focus) has-[a:focus-visible]:outline-2 md:rounded-[1.25rem]">
      <WorkStage item={item} shape={shape} preload={preload}>
        <Heading className={cx(names[shape], "pr-12 text-balance")}>
          <SmartLink href={`/work/${item.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {item.name}
          </SmartLink>
        </Heading>
        <p className={cx("text-pretty text-current/80", shape === "mini" ? "mt-1 text-small" : "mt-1.5 max-w-[32em] sm:mt-2", shape === "wide" && "sm:text-lede")}>
          {shape === "mini" ? item.type : item.line}
        </p>
        <span
          aria-hidden="true"
          className="absolute top-3.5 right-3.5 grid size-10 place-items-center rounded-full bg-(--tone-on-fill)/85 ring-1 ring-current/10 transition-colors duration-(--duration-fast) group-hover:bg-(--tone-fill) group-hover:text-(--tone-on-fill) md:top-6 md:right-6 md:size-11"
        >
          <Icon name="arrow-up-right" className="size-[1.1rem]" />
        </span>
      </WorkStage>
    </article>
  );
}
