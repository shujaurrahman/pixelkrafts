"use client";

import { Icon } from "@/components/ui/icon";
import type { IconName } from "@/content/types";
import { cx } from "@/lib/cx";
import { appear, Pill, ScreenFrame, useSteps } from "./kit";

const modules: readonly { week: string; name: string; icon: IconName }[] = [
  { week: "Week 1", name: "Orders", icon: "cart" },
  { week: "Week 2", name: "Stock", icon: "layers" },
  { week: "Week 3", name: "Invoices", icon: "document" },
  { week: "Week 4", name: "Reports", icon: "chart" },
];

const tiles = [
  { label: "Orders today", value: "48" },
  { label: "Ready to dispatch", value: "17" },
  { label: "Unpaid invoices", value: "₹1.9L" },
] as const;

// Orders per day over two weeks, as a share of the tallest day.
const bars = [38, 52, 45, 60, 58, 72, 41, 64, 70, 66, 81, 77, 90, 86] as const;

export function SoftwareScreen() {
  const step = useSteps(4, { interval: 1700 });
  return (
    <ScreenFrame
      title="Riverstone Fabrics"
      description="A custom business dashboard goes live one part at a time: orders in week one, stock in week two, invoices in week three and reports in week four. It shows orders today, what is ready to dispatch, unpaid invoices and a chart of daily orders."
      bodyClassName="grid grid-cols-[7.25rem_minmax(0,1fr)] bg-panel sm:grid-cols-[10rem_minmax(0,1fr)]"
    >
      <aside className="border-e border-line bg-paper p-3">
        <p className="mb-3 font-display text-caption font-medium uppercase">Riverstone</p>
        <ul className="space-y-1.5">
          {modules.map((module, index) => {
            const live = step >= index;
            return (
              <li
                key={module.name}
                className={cx(
                  "rounded-sm px-2 py-2 text-caption transition-colors duration-(--duration-base)",
                  live ? "bg-panel text-ink" : "text-faint",
                )}
              >
                <span className="flex items-center gap-2">
                  <Icon name={module.icon} className={cx("size-4", live ? "text-brand" : "")} />
                  {module.name}
                </span>
                <span className="mt-1 block text-micro text-slate">{live ? "Live" : module.week}</span>
              </li>
            );
          })}
        </ul>
      </aside>
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        <div className="flex items-center justify-between">
          <p className="text-small font-medium">Today</p>
          <Pill tone="ok">{step + 1} of 4 parts live</Pill>
        </div>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {tiles.map((tile, index) => (
            <li key={tile.label} className={cx("rounded-card border border-line bg-paper p-3 max-sm:last:hidden", appear(step >= Math.min(index, 2)))}>
              <p className="text-micro text-slate">{tile.label}</p>
              <p className="mt-1 font-display text-title">{tile.value}</p>
            </li>
          ))}
        </ul>
        <div className="flex flex-1 flex-col rounded-card border border-line bg-paper p-3">
          <p className="text-micro text-slate">Orders, last 14 days</p>
          <div className="mt-3 flex flex-1 items-end gap-1.5">
            {bars.map((height, index) => (
              <span
                key={index}
                className={cx(
                  "flex-1 origin-bottom rounded-t-xs transition-transform duration-(--duration-reveal) ease-out motion-reduce:transition-none",
                  index === bars.length - 1 ? "bg-brand" : "bg-line-strong",
                )}
                style={{
                  height: `${height}%`,
                  transform: `scaleY(${step >= 3 ? 1 : 0.25 + step * 0.2})`,
                  transitionDelay: `${index * 30}ms`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </ScreenFrame>
  );
}
