import { Icon } from "@/components/ui/icon";
import { Chip } from "@/components/ui/chip";
import { groupStack } from "@/content/work/case-page";

/** The stack in its layers: an icon and a name for each group, then its tools as chips. */
export function CaseStack({ stack }: { stack: readonly string[] }) {
  return (
    <ul className="divide-y divide-divider border-y border-divider">
      {groupStack(stack).map((group) => (
        <li key={group.label} className="grid gap-3 py-5 sm:grid-cols-[12rem_minmax(0,1fr)] sm:items-start sm:gap-6">
          <p className="flex items-center gap-3 font-mono text-micro text-muted uppercase sm:min-h-7.5">
            <span aria-hidden="true" className="grid size-8 place-items-center rounded-card bg-brand-soft text-brand">
              <Icon name={group.icon} className="size-4" />
            </span>
            {group.label}
          </p>
          <ul className="flex flex-wrap gap-2">
            {group.tools.map((tool) => (
              <li key={tool}>
                <Chip mono>{tool}</Chip>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
