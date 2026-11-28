"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { navigation } from "@/content/navigation";
import { cx } from "@/lib/cx";
import { NavPanel } from "./nav-panel";

const menus = [...navigation.menus, navigation.company];
// Company sits after Work, so Work is drawn before the last menu.
const workIndex = navigation.menus.length;

const triggerClass =
  "inline-flex h-10 items-center gap-1.5 rounded-sm px-3 text-[0.9375rem] font-medium text-ink transition-colors hover:bg-panel aria-expanded:bg-panel";

/**
 * The header's menus at desktop widths. Each opens a full-width panel under
 * the header: on click, on hover with a mouse, and from the keyboard. Escape,
 * a click outside or a followed link closes it. Panels stay in the page while
 * closed, so their links are there without JavaScript.
 */
export function DesktopNav() {
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();
  const navRef = useRef<HTMLElement>(null);
  const timer = useRef<number | undefined>(undefined);

  const close = useCallback(() => setOpen(null), []);

  const hoverTo = (next: number | null, delay: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(next), delay);
  };

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const trigger = document.getElementById(`${id}-trigger-${open}`);
      setOpen(null);
      trigger?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, id]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onPanelClick = (event: MouseEvent) => {
    if ((event.target as HTMLElement).closest("a")) close();
  };

  const trigger = (index: number) => (
    <li key={menus[index].label}>
      <button
        type="button"
        id={`${id}-trigger-${index}`}
        aria-expanded={open === index}
        aria-controls={`${id}-panel-${index}`}
        className={triggerClass}
        onClick={() => {
          window.clearTimeout(timer.current);
          setOpen(open === index ? null : index);
        }}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") hoverTo(index, open === null ? 90 : 0);
        }}
      >
        {menus[index].label}
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          className={cx("size-3 transition-transform duration-(--duration-fast)", open === index && "rotate-180")}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="m3 4.5 3 3 3-3" />
        </svg>
      </button>
    </li>
  );

  return (
    <nav
      ref={navRef}
      aria-label={navigation.label}
      className="max-nav:hidden"
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse" && open !== null) hoverTo(null, 160);
      }}
      onPointerEnter={() => window.clearTimeout(timer.current)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) close();
      }}
    >
      <ul className="flex items-center gap-0.5">
        {menus.slice(0, workIndex).map((_, index) => trigger(index))}
        <li>
          <Link
            href={navigation.work.href}
            className={triggerClass}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") hoverTo(null, 0);
            }}
          >
            {navigation.work.label}
          </Link>
        </li>
        {trigger(workIndex)}
      </ul>

      {menus.map((menu, index) => (
        <div
          key={menu.label}
          id={`${id}-panel-${index}`}
          role="region"
          aria-labelledby={`${id}-trigger-${index}`}
          hidden={open !== index}
          onClick={onPanelClick}
          className="absolute inset-x-0 top-full border-b border-line bg-paper shadow-panel motion-safe:animate-[menu-in_220ms_var(--ease-out)]"
        >
          <NavPanel menu={menu} />
        </div>
      ))}

      <div
        aria-hidden="true"
        hidden={open === null}
        className="fixed inset-x-0 top-(--header-h) bottom-0 -z-10 bg-ink/15 motion-safe:animate-[fade-in_220ms_ease-out]"
      />
    </nav>
  );
}
