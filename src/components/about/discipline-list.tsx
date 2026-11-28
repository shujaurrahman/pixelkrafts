import { Reveal } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";
import type { Discipline } from "@/content/about";

type DisciplineListProps = { items: readonly Discipline[] };

/**
 * The disciplines the team works in, as white cards on the tint band: one
 * column on phones, two from 600px, four from 1080px.
 */
export function DisciplineList({ items }: DisciplineListProps) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, index) => (
        <Reveal
          as="li"
          key={item.title}
          delay={index * 70}
          className="flex flex-col rounded-panel border border-line bg-paper p-6"
        >
          <div className="flex items-start justify-between gap-4">
            <span
              aria-hidden="true"
              className="grid size-10 place-items-center rounded-sm border border-line text-accent"
            >
              <Icon name={item.icon} className="size-5" />
            </span>
            <span aria-hidden="true" className="font-mono text-micro text-muted tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <h3 className="mt-8 text-title">{item.title}</h3>
          {item.body ? <p className="mt-2 text-small text-pretty text-copy">{item.body}</p> : null}
        </Reveal>
      ))}
    </ul>
  );
}
