"use client";

import { Icon } from "@/components/ui/icon";
import { cx } from "@/lib/cx";
import { dimUntil, Pill, ScreenFrame, Typing, useSteps } from "./kit";

const rows = [
  ["INV-1042", "Nova Interiors", "₹1,24,500"],
  ["INV-1057", "Urban Desk Co.", "₹96,200"],
  ["INV-1063", "Kaveri Offices", "₹65,300"],
] as const;

export function AssistantScreen() {
  const step = useSteps(3, { interval: 1900 });
  return (
    <ScreenFrame
      title="Team Brain"
      description="A staff member asks which orders from Pune are unpaid. The assistant searches the records that the sales role may see, answers in one sentence with a total, and links the three invoices it used."
      bodyClassName="flex flex-col bg-panel"
    >
      <div className="flex items-center justify-between border-b border-line bg-paper px-4 py-3 text-caption">
        <span className="flex items-center gap-2 font-medium">
          <Icon name="book" className="size-4" /> Ask your records
        </span>
        <Pill>
          <Icon name="lock" className="size-3" /> Sales role
        </Pill>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-4">
        <div className="ms-auto max-w-[80%] rounded-card rounded-tr-xs bg-ink px-3.5 py-2.5 text-small text-paper">
          Which orders from Pune are still unpaid?
        </div>
        <div className="flex flex-wrap items-center gap-2 text-caption text-slate">
          {step === 0 ? <Typing className="text-brand" /> : <Icon name="search" className="size-4" />}
          Searched
          <Pill>Orders</Pill>
          <Pill>Invoices</Pill>
          <Pill>Customers</Pill>
        </div>
        <div className={cx("max-w-[92%] rounded-card rounded-tl-xs border border-line bg-paper p-4 shadow-lift", dimUntil(step >= 1))}>
          <p className="text-small">
            <span className="font-medium">3 orders from Pune are unpaid</span>, worth ₹2,86,000 in total. The oldest is 21 days overdue.
          </p>
          <ul className="mt-3 divide-y divide-line-soft text-caption">
            {rows.map(([invoice, customer, amount]) => (
              <li key={invoice} className="flex items-center gap-3 py-1.5">
                <span className="font-mono text-micro text-slate">{invoice}</span>
                <span className="flex-1 truncate">{customer}</span>
                <span className="font-medium">{amount}</span>
              </li>
            ))}
          </ul>
          <div className={cx("mt-3 flex flex-wrap items-center gap-1.5 border-t border-line pt-3", dimUntil(step >= 2))}>
            <span className="text-micro text-faint uppercase">Sources</span>
            {rows.map(([invoice]) => (
              <Pill key={invoice} tone="brand">
                <Icon name="document" className="size-3" /> {invoice}
              </Pill>
            ))}
          </div>
        </div>
      </div>
    </ScreenFrame>
  );
}
