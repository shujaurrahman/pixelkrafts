"use client";

import { Icon } from "@/components/ui/icon";
import { cx } from "@/lib/cx";
import { appear, Pill, ScreenFrame, Tick, useSteps } from "./kit";

const log = [
  { title: "Read the new email", detail: "40 track lights · Dubai · needed by 12 Dec" },
  { title: "Added the lead to the CRM", detail: "Owner: Sana · Stage: New" },
  { title: "Drafted a quote reply", detail: "From your price list and terms" },
] as const;

export function AgentsScreen() {
  const step = useSteps(6);
  const approved = step >= 5;
  return (
    <ScreenFrame
      title="Agent run log"
      description="An AI agent reads a new email, adds the lead to the CRM and drafts a quote reply. It then waits for a person to approve before sending. After approval, the reply goes out and every step is logged."
      bodyClassName="flex flex-col bg-panel"
    >
      <div className="flex items-center justify-between border-b border-line bg-paper px-4 py-3">
        <span className="flex items-center gap-2 text-small font-medium">
          <Icon name="spark" className="size-4 text-brand" /> Enquiry agent
        </span>
        <Pill tone={approved ? "ok" : "brand"}>{approved ? "Done" : "Working"}</Pill>
      </div>
      <ol className="flex flex-1 flex-col gap-2.5 p-4">
        <li className={cx("flex items-start gap-3 rounded-card border border-line bg-paper p-3", appear(step >= 0))}>
          <Icon name="mail" className="mt-0.5 size-5 text-slate" />
          <div className="text-caption">
            <p className="font-medium">New email from Ahmed, Nova Interiors</p>
            <p className="text-slate">&ldquo;Can you quote for 40 track lights?&rdquo;</p>
          </div>
        </li>
        {log.map((item, index) => (
          <li key={item.title} className={cx("flex items-start gap-3 px-3", appear(step >= index + 1))}>
            <Tick className="mt-0.5" />
            <div className="text-caption">
              <p className="font-medium">{item.title}</p>
              <p className="text-slate">{item.detail}</p>
            </div>
          </li>
        ))}
        <li
          className={cx(
            "mt-auto flex flex-wrap items-center gap-3 rounded-card border p-3 transition-colors duration-(--duration-base)",
            approved ? "border-ok/40 bg-ok/5" : "border-brand/40 bg-paper",
            appear(step >= 4),
          )}
        >
          {approved ? <Tick /> : <Icon name="shield" className="size-5 text-brand" />}
          <p className="flex-1 text-caption">
            <span className="font-medium">{approved ? "Approved by Sana. Reply sent." : "Needs a person: send this quote?"}</span>
            <span className="block text-slate">{approved ? "Every step is saved in the log" : "Risky actions always wait for you"}</span>
          </p>
          {approved ? null : (
            <span className="inline-flex h-8 items-center rounded-sm bg-ink px-3 text-caption font-medium text-paper play-running:animate-pulse-dot">
              Approve
            </span>
          )}
        </li>
      </ol>
    </ScreenFrame>
  );
}
