import type { NavMenu } from "@/content/navigation";
import { Icon } from "@/components/ui/icon";
import { SmartLink } from "@/components/ui/smart-link";
import { cx } from "@/lib/cx";

/** A mega menu's content: an intro column, then each group of links. */
export function NavPanel({ menu }: { menu: NavMenu }) {
  const wide = menu.groups.some((group) => group.items.length > 4);
  return (
    <div className="mx-auto box-content grid max-w-site gap-10 px-gutter py-10 lg:grid-cols-[17rem_1fr]">
      <div className="flex flex-col border-line lg:border-e lg:pe-10">
        <p className="font-display text-title">{menu.intro.heading}</p>
        <p className="mt-3 text-small text-copy">{menu.intro.body}</p>
        <SmartLink
          href={menu.intro.link.href}
          className="group/link mt-6 inline-flex min-h-hit items-center gap-1.5 text-small font-medium text-brand"
        >
          {menu.intro.link.label}
          <span aria-hidden="true" className="transition-transform group-hover/link:translate-x-1">
            →
          </span>
        </SmartLink>
      </div>
      <div className={cx("grid gap-x-10 gap-y-8", menu.groups.length > 1 && "xl:grid-flow-col")}>
        {menu.groups.map((group) => (
          <div key={group.heading}>
            <p className="mb-3 font-mono text-micro text-slate uppercase">{group.heading}</p>
            <ul className={cx("grid gap-1", (wide || group.items.length > 3) && "md:grid-cols-2")}>
              {group.items.map((item) => (
                <li key={item.href}>
                  <SmartLink
                    href={item.href}
                    className="group/item -mx-3 flex items-start gap-3.5 rounded-sm p-3 transition-colors hover:bg-panel"
                  >
                    {item.icon ? (
                      <span
                        aria-hidden="true"
                        className="grid size-10 shrink-0 place-items-center rounded-sm border border-line bg-paper text-[1.25rem] text-ink transition-colors group-hover/item:border-brand-vivid/40 group-hover/item:text-brand"
                      >
                        <Icon name={item.icon} />
                      </span>
                    ) : null}
                    <span className="flex min-w-0 flex-col">
                      <span className="flex items-center gap-2 font-medium">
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
                    </span>
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
