import Image from "next/image";
import { navigation, type NavGroup, type NavMenu } from "@/content/navigation";
import { SmartLink } from "@/components/ui/smart-link";
import { cx } from "@/lib/cx";

// Groups marked "stack" sit under the group before them, in the same column.
function columns(groups: readonly NavGroup[]) {
  const result: NavGroup[][] = [];
  for (const group of groups) {
    const last = result.at(-1);
    if (group.stack && last) last.push(group);
    else result.push([group]);
  }
  return result;
}

/**
 * A mega menu's content, after Antino's: a picture card for what the menu is
 * about, the menu's links in columns with a plain line under each, and a help
 * line along the bottom.
 */
export function NavPanel({ menu }: { menu: NavMenu }) {
  const { feature } = menu;
  return (
    <div className="mx-auto box-content max-w-site px-gutter">
      <div className="grid gap-10 py-8 lg:grid-cols-[18rem_minmax(0,1fr)] xl:grid-cols-[20rem_minmax(0,1fr)]">
        <SmartLink
          href={feature.href}
          className="group/feature relative flex flex-col overflow-hidden rounded-panel border border-line bg-panel"
        >
          <span className="relative block aspect-[4/3] overflow-hidden">
            <Image
              src={feature.image}
              alt={feature.alt}
              sizes="20rem"
              className="size-full object-cover transition-transform duration-(--duration-slow) ease-out group-hover/feature:scale-[1.03] motion-reduce:transition-none"
            />
            {feature.illustrative ? (
              <span className="absolute top-3 left-3 rounded-pill bg-paper/90 px-2 py-1 font-mono text-[0.625rem] leading-none text-slate uppercase">
                {navigation.illustrative}
              </span>
            ) : null}
          </span>
          <span className="flex flex-1 flex-col gap-2 p-5">
            <span className="flex items-center gap-2 font-mono text-micro text-brand uppercase">
              <span aria-hidden="true" className="signal-dot" />
              {feature.eyebrow}
            </span>
            <span className="font-display text-[1.125rem] leading-snug text-balance">
              {feature.title}{" "}
              <span aria-hidden="true" className="inline-block text-brand transition-transform group-hover/feature:translate-x-1">
                →
              </span>
            </span>
          </span>
        </SmartLink>

        <div className="grid auto-cols-fr gap-x-10 gap-y-8 md:grid-flow-col">
          {columns(menu.groups).map((column) => (
            <div key={column[0].heading} className="flex flex-col gap-8">
              {column.map((group) => (
                <div key={group.heading}>
                  <p className="mb-2 border-b border-line pb-2 font-mono text-micro text-slate uppercase">{group.heading}</p>
                  <ul
                    className={cx("grid gap-x-8", Boolean(group.rows) && "md:grid-flow-col")}
                    style={group.rows ? { gridTemplateRows: `repeat(${group.rows}, auto)` } : undefined}
                  >
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <SmartLink
                          href={item.href}
                          className="group/item -mx-3 flex flex-col rounded-sm px-3 py-2.5 transition-colors hover:bg-panel"
                        >
                          <span className="flex items-center gap-2 font-medium transition-colors group-hover/item:text-brand">
                            {item.label}
                            {item.badge ? (
                              <span className="rounded-pill bg-brand px-1.5 py-0.5 font-mono text-[0.625rem] leading-none text-paper uppercase">
                                {item.badge}
                              </span>
                            ) : null}
                          </span>
                          {item.description ? (
                            <span className="mt-0.5 text-caption text-slate">{item.description}</span>
                          ) : null}
                        </SmartLink>
                      </li>
                    ))}
                  </ul>
                  {group.all ? (
                    <SmartLink
                      href={group.all.href}
                      className="group/all mt-2 inline-flex min-h-hit items-center gap-1.5 text-small font-medium text-brand"
                    >
                      {group.all.label}
                      <span aria-hidden="true" className="transition-transform group-hover/all:translate-x-1">
                        →
                      </span>
                    </SmartLink>
                  ) : null}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line py-4 text-small text-copy">
        {navigation.help.text}
        <SmartLink href={navigation.help.link.href} className="font-medium text-brand hover:underline">
          {navigation.help.link.label}
        </SmartLink>
      </p>
    </div>
  );
}
