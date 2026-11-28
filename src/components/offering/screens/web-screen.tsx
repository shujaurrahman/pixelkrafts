"use client";

import { Icon } from "@/components/ui/icon";
import { cx } from "@/lib/cx";
import { appear, Pill, ScreenFrame, Tick, useSteps } from "./kit";

export function WebScreen() {
  const step = useSteps(5);
  return (
    <ScreenFrame
      title="yourbusiness.in"
      description="A business website loads on a phone in about a second, says what the business does in one line, shows three reasons to choose it, and a visitor sends an enquiry through the contact form."
      bodyClassName="bg-paper"
    >
      <div className="flex items-center gap-2 border-b border-line bg-panel px-3 py-2">
        <Icon name="lock" className="size-3.5 text-slate" />
        <span className="flex-1 rounded-sm bg-paper px-2 py-1 text-micro text-slate">yourbusiness.in</span>
        <Pill tone="ok" className={appear(step >= 1)}>
          <Icon name="bolt" className="size-3" /> Loads in 1.1 s
        </Pill>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between">
          <span className="font-display text-small font-medium uppercase">Aster Clinics</span>
          <span className="hidden gap-4 text-caption text-slate sm:flex">
            <span>Services</span>
            <span>Doctors</span>
            <span>Contact</span>
          </span>
        </div>
        <div className={cx("mt-6 max-w-md", appear(step >= 0))}>
          <p className="font-display text-heading text-balance">
            Skin and hair care in Lucknow. <span className="text-brand-vivid">Book in 30 seconds.</span>
          </p>
          <p className="mt-2 text-caption text-slate">Same-week appointments with certified doctors.</p>
          <span className="mt-4 inline-flex h-9 items-center rounded-sm bg-brand px-4 text-caption font-medium text-paper">
            Book a visit
          </span>
        </div>
        <ul className="mt-6 grid grid-cols-3 gap-2">
          {["Certified doctors", "Open 7 days", "Clear prices"].map((item, index) => (
            <li
              key={item}
              className={cx("rounded-card border border-line p-3 text-caption", appear(step >= 2))}
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              <Icon name={(["shield", "clock", "rupee"] as const)[index]} className="mb-2 size-4 text-brand" />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className={cx("absolute right-4 bottom-4 w-[min(18rem,calc(100%-2rem))] rounded-card border border-line bg-paper p-3 shadow-float", appear(step >= 3))}>
        <p className="flex items-center gap-2 text-caption font-medium">
          <Icon name="inbox" className="size-4 text-brand" /> New enquiry from the website
        </p>
        <p className="mt-1 text-caption text-slate">Meera · hair fall consultation · Saturday</p>
        <p className={cx("mt-2 flex items-center gap-2 text-micro text-ok", appear(step >= 4))}>
          <Tick className="size-4" /> Sent to the front desk on WhatsApp
        </p>
      </div>
    </ScreenFrame>
  );
}
