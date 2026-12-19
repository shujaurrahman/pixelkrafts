import { SmartLink } from "@/components/ui/smart-link";
import type { CaseFigure, ShownCase } from "@/content/work";
import { casePage } from "@/content/work";
import { cx } from "@/lib/cx";
import { WorkStage } from "./stage";

type WorkTileProps = {
  item: ShownCase;
  shape?: "half" | "wide";
  as?: "h2" | "h3";
  preload?: boolean;
};

/** A project in a row of work: its stage, its name and one line, and the figure that says most. */
export function WorkTile({ item, shape = "half", as: Heading = "h3", preload }: WorkTileProps) {
  const figures = shape === "wide" ? item.figures : item.figures.slice(0, 1);
  return (
    <article className="group relative">
      <WorkStage item={item} shape={shape} preload={preload} />
      <div className={cx("mt-4 flex items-start justify-between gap-6 sm:mt-5", shape === "wide" && "max-lg:flex-col max-lg:gap-4")}>
        <div className="min-w-0">
          <Heading className="text-title sm:text-heading">
            <SmartLink href={`/work/${item.slug}`} className="after:absolute after:inset-0 after:rounded-[12px]">
              <span className="sweep">{item.name}</span>
            </SmartLink>
          </Heading>
          <p className="mt-1 max-w-[34em] text-copy text-pretty">{item.line}</p>
        </div>
        {figures.length ? (
          <ul className={cx("flex shrink-0 gap-x-10", shape === "half" && "max-sm:hidden")}>
            {figures.map((figure) => (
              <TileFigure key={figure.label} figure={figure} wide={shape === "wide"} />
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}

function TileFigure({ figure, wide }: { figure: CaseFigure; wide: boolean }) {
  return (
    <li className={cx(wide ? "max-w-[11em]" : "max-w-[9.5em] text-right")}>
      <p className="font-display text-title leading-none sm:text-heading sm:leading-none">{figure.value}</p>
      <p className="mt-1.5 text-caption text-muted">
        {figure.label}
        {figure.ours ? `, ${casePage.ours}` : null}
      </p>
    </li>
  );
}
