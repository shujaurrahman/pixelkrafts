"use client";

import { Icon } from "@/components/ui/icon";
import { cx } from "@/lib/cx";
import { appear, Pill, ScreenFrame, Tick, Typing, useSteps } from "./kit";

function Bubble({ from, on, children }: { from: "customer" | "agent"; on: boolean; children: React.ReactNode }) {
  return (
    <div className={cx("flex", from === "agent" && "justify-end", appear(on))}>
      <div
        className={cx(
          "max-w-[82%] rounded-card px-3.5 py-2.5 text-small shadow-lift",
          from === "agent" ? "rounded-tr-xs bg-brand-soft text-ink" : "rounded-tl-xs bg-paper text-ink",
        )}
      >
        {children}
      </div>
    </div>
  );
}

export function WhatsappScreen() {
  const step = useSteps(6);
  return (
    <ScreenFrame
      title="WhatsApp Business"
      description="A customer asks on WhatsApp whether a product is in stock. The AI agent replies in seconds with the price and delivery time, then hands a bulk-order question to a named person on the team."
      bodyClassName="flex flex-col bg-panel-2"
    >
      <div className="flex items-center gap-3 border-b border-line bg-paper px-4 py-3">
        <span className="grid size-9 place-items-center rounded-full bg-ink text-paper">
          <Icon name="whatsapp" className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-small font-medium">Brightline Lighting</p>
          <p className="text-micro text-slate">AI agent · replies in seconds</p>
        </div>
        <Pill tone="ok">Online</Pill>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <Bubble from="customer" on={step >= 0}>
          Hi! Is the 2 m track in black in stock? What is the price?
        </Bubble>
        <div className={cx("flex justify-end", step === 1 ? "opacity-100" : "hidden")}>
          <span className="rounded-card bg-brand-soft px-3.5 py-3 text-slate">
            <Typing />
          </span>
        </div>
        <Bubble from="agent" on={step >= 2}>
          Yes, 14 in stock. ₹2,450 each, delivered to Pune in 2 days. Shall I reserve one for you?
          <span className="mt-1.5 flex items-center gap-1 text-micro text-slate">
            <Icon name="document" className="size-3" /> From your price list
          </span>
        </Bubble>
        <Bubble from="customer" on={step >= 3}>
          I need 40 for an office. Can someone call me?
        </Bubble>
        <Bubble from="agent" on={step >= 4}>
          Of course. I have passed this to Priya in sales. She will call you shortly.
        </Bubble>
        <div className={cx("mt-auto flex items-center justify-center gap-2 text-caption text-slate", appear(step >= 5))}>
          <Tick /> Handed to Priya, with the full chat attached
        </div>
      </div>
    </ScreenFrame>
  );
}
