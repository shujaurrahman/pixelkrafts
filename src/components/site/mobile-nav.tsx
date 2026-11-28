"use client";

import Link from "next/link";
import { useRef, type MouseEvent } from "react";
import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button-link";
import { Icon } from "@/components/ui/icon";
import { SmartLink } from "@/components/ui/smart-link";
import { navigation, type NavMenu } from "@/content/navigation";

/**
 * The menu below desktop widths: a button that opens a full-screen dialog
 * with each menu as an accordion. The dialog is native, so it traps focus,
 * closes on Escape and returns focus to the button.
 */
export function MobileNav() {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  const onClick = (event: MouseEvent) => {
    if ((event.target as HTMLElement).closest("a")) close();
  };

  return (
    <div className="nav:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="-me-2 grid size-11 place-items-center rounded-sm text-[1.5rem] text-ink hover:bg-panel"
      >
        <Icon name="menu" title={navigation.mobile.open} />
      </button>

      <dialog
        ref={dialog}
        aria-label={navigation.label}
        onClick={onClick}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-paper p-0 text-ink backdrop:bg-ink/30 open:flex open:flex-col"
      >
        <div className="flex h-(--header-h) shrink-0 items-center justify-between border-b border-line px-gutter">
          <Link href="/" aria-label={navigation.homeLabel} className="-m-1 p-1 text-[2rem]">
            <Logo />
          </Link>
          <button
            type="button"
            onClick={close}
            className="-me-2 grid size-11 place-items-center rounded-sm text-[1.5rem] hover:bg-panel"
          >
            <Icon name="close" title={navigation.mobile.close} />
          </button>
        </div>

        <nav aria-label={navigation.label} className="flex-1 overflow-y-auto px-gutter pb-10">
          <ul className="divide-y divide-line border-b border-line">
            {navigation.menus.map((menu) => (
              <MenuAccordion key={menu.label} menu={menu} />
            ))}
            <li>
              <Link href={navigation.work.href} className="flex min-h-15 items-center font-display text-title">
                {navigation.work.label}
              </Link>
            </li>
            <MenuAccordion menu={navigation.company} />
          </ul>

          <ButtonLink href={navigation.cta.href} fullWidth className="mt-8">
            {navigation.cta.label}
          </ButtonLink>

          <div className="mt-8">
            <p className="font-mono text-micro text-slate uppercase">{navigation.mobile.contact}</p>
            <ul className="mt-2 grid gap-1">
              <li>
                <SmartLink href={navigation.mobile.email.href} className="inline-flex min-h-11 items-center gap-2.5">
                  <Icon name="mail" className="text-slate" />
                  {navigation.mobile.email.label}
                </SmartLink>
              </li>
              <li>
                <SmartLink href={navigation.mobile.phone.href} className="inline-flex min-h-11 items-center gap-2.5">
                  <Icon name="phone" className="text-slate" />
                  {navigation.mobile.phone.label}
                </SmartLink>
              </li>
            </ul>
          </div>
        </nav>
      </dialog>
    </div>
  );
}

/** One menu as an accordion: its groups of links, then the link to its hub. */
function MenuAccordion({ menu }: { menu: NavMenu }) {
  return (
    <li>
      <details className="group">
        <summary className="flex min-h-15 cursor-pointer list-none items-center justify-between font-display text-title [&::-webkit-details-marker]:hidden">
          {menu.label}
          <Icon name="plus" className="text-[1.25rem] transition-transform group-open:rotate-45" />
        </summary>
        <div className="pb-5">
          {menu.groups.map((group) => (
            <div key={group.heading} className="mt-2 first:mt-0">
              {menu.groups.length > 1 ? (
                <p className="pt-2 pb-1 font-mono text-micro text-slate uppercase">{group.heading}</p>
              ) : null}
              <ul>
                {group.items.map((item) => (
                  <li key={item.href}>
                    <SmartLink href={item.href} className="flex min-h-11 items-center gap-3 py-1.5">
                      {item.icon ? (
                        <span
                          aria-hidden="true"
                          className="grid size-8 shrink-0 place-items-center rounded-sm border border-line text-[1.0625rem]"
                        >
                          <Icon name={item.icon} />
                        </span>
                      ) : null}
                      <span className="font-medium">{item.label}</span>
                      {item.badge ? (
                        <span className="rounded-pill bg-brand px-1.5 py-0.5 font-mono text-[0.625rem] leading-none text-paper uppercase">
                          {item.badge}
                        </span>
                      ) : null}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <SmartLink
            href={menu.intro.link.href}
            className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-small font-medium text-brand"
          >
            {menu.intro.link.label} <span aria-hidden="true">→</span>
          </SmartLink>
        </div>
      </details>
    </li>
  );
}
