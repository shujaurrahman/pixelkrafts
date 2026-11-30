import { Reveal } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";
import type { Discipline } from "@/content/about";

type DisciplineListProps = { items: readonly Discipline[] };

/**
 * The disciplines the team works in, as white cards on the tint band: two
 * across on phones and tablets, four from 1080px. On phones the cards are
 * tighter so the pair fits.
 */
export function DisciplineList({ items }: DisciplineListProps) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {items.map((item, index) => (
        <Reveal
          as="li"
          key={item.title}
          delay={index * 70}
          className="flex flex-col rounded-panel border border-line bg-paper p-4 sm:p-6"
        >
          <div className="flex items-start justify-between gap-4">
            <span
              aria-hidden="true"
              className="grid size-9 place-items-center rounded-sm border border-line text-accent sm:size-10"
            >
              <Icon name={item.icon} className="size-5" />
            </span>
            <span aria-hidden="true" className="font-mono text-micro text-muted tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <h3 className="mt-4 max-sm:text-[1.0625rem] max-sm:leading-snug sm:mt-8 sm:text-title">{item.title}</h3>
          {item.body ? <p className="mt-1.5 text-pretty text-copy max-sm:text-caption sm:mt-2 sm:text-small">{item.body}</p> : null}
        </Reveal>
      ))}
    </ul>
  );
}
