"use client";

import { Icon } from "@/components/ui/icon";
import type { IconName } from "@/content/types";
import { cx } from "@/lib/cx";
import { barUntil, dimUntil, Pill, ScreenFrame, useSteps } from "./kit";

const sources: { icon: IconName; channel: string; text: string }[] = [
  { icon: "mail", channel: "Email", text: "Need 40 track lights for a new office in Dubai" },
  { icon: "whatsapp", channel: "WhatsApp", text: "Price for the 2 m track?" },
  { icon: "phone", channel: "Voice note · 0:42", text: "Call me about a showroom project" },
];

const fields = [
  ["Name", "Ahmed Khan"],
  ["Company", "Nova Interiors"],
  ["Needs", "40 track lights"],
  ["City", "Dubai"],
  ["Source", "Email"],
] as const;

const leads = [
  { name: "Ahmed Khan", need: "40 track lights", initials: "AK", stage: "New" },
  { name: "Riya Mehta", need: "2 m track", initials: "RM", stage: "Contacted" },
  { name: "Karan Shah", need: "Showroom project", initials: "KS", stage: "Quote sent" },
] as const;

export function LeadsScreen() {
  const step = useSteps(4);
  return (
    <ScreenFrame
      title="Lead OS"
      description="Enquiries arrive by email, WhatsApp and voice note. AI reads the email and fills in the lead's name, company, needs and city, adds it to one shared list, and reminds the owner to follow up today."
      bodyClassName="grid grid-cols-1 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
    >
      <div className="hidden flex-col gap-2 border-e border-line bg-panel p-4 sm:flex">
        <p className="mb-1 font-mono text-micro text-faint uppercase">Incoming</p>
        {sources.map((source, index) => (
          <div
            key={source.channel}
            className={cx(
              "rounded-card border bg-paper p-3 transition-[border-color,box-shadow] duration-(--duration-base)",
              index === 0 && step === 0 ? "border-brand shadow-lift" : "border-line",
            )}
          >
            <p className="flex items-center gap-1.5 text-micro text-slate">
              <Icon name={source.icon} className="size-3.5" /> {source.channel}
            </p>
            <p className="mt-1 text-caption leading-snug">{source.text}</p>
          </div>
        ))}
        <p className={cx("mt-auto flex items-center gap-1.5 text-caption text-brand", step === 0 ? "opacity-100" : "opacity-0")}>
          <Icon name="spark" className="size-4" /> AI is reading the email…
        </p>
      </div>
      <div className="flex flex-col gap-4 p-4">
        <div className="rounded-card border border-line p-3">
          <p className="mb-2 flex items-center justify-between text-micro text-faint uppercase">
            <span className="font-mono">New lead</span>
            <Pill tone="brand">
              <Icon name="spark" className="size-3" /> {step === 0 ? "AI is reading" : "Filled by AI"}
            </Pill>
          </p>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-caption">
            {fields.map(([label, value], index) => (
              <div key={label} className="contents">
                <dt className="text-slate">{label}</dt>
                <dd className="font-medium">
                  <span className={barUntil(step >= 1)} style={{ transitionDelay: `${index * 90}ms` }}>
                    {value}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="flex-1">
          <p className="mb-2 font-mono text-micro text-faint uppercase">All leads</p>
          <ul className="divide-y divide-line rounded-card border border-line">
            {/* The new lead joins the two already on the list. */}
            {leads.map((lead, index) => (
              <li
                key={lead.name}
                className={cx("flex items-center gap-3 px-3 py-2 text-caption", index === 0 && cx("bg-brand/5", dimUntil(step >= 2)))}
              >
                <span className="grid size-6 place-items-center rounded-full bg-panel-2 text-micro font-medium">{lead.initials}</span>
                <span className="min-w-0 flex-1 truncate">
                  <span className="font-medium">{lead.name}</span> <span className="text-slate">· {lead.need}</span>
                </span>
                <Pill tone={index === 0 ? "brand" : "line"}>{lead.stage}</Pill>
              </li>
            ))}
          </ul>
        </div>
        <div className={cx("flex items-center gap-2 rounded-card bg-ink px-3 py-2.5 text-caption text-paper", dimUntil(step >= 3))}>
          <Icon name="clock" className="size-4 text-brand-bright" /> Sana, follow up with Ahmed today
        </div>
      </div>
    </ScreenFrame>
  );
}
