"use client";

import { Icon } from "@/components/ui/icon";
import { cx } from "@/lib/cx";
import { appear, dimUntil, Pill, ScreenFrame, Tick, Typing, useSteps } from "./kit";

function Bubble({ from, on = true, children }: { from: "customer" | "agent"; on?: boolean; children: React.ReactNode }) {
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

// The same chat for two kinds of business. The customer asks, gets an answer from
// the business's own list, then asks for something only a person should settle.
const chats = {
  shop: {
    description:
      "A customer asks on WhatsApp whether a product is in stock. The AI agent replies in seconds with the price and delivery time, then hands a bulk-order question to a named person on the team.",
    business: "Brightline Lighting",
    ask: "Hi! Is the 2 m track in black in stock? What is the price?",
    answer: "Yes, 14 in stock. ₹2,450 each, delivered to Pune in 2 days. Shall I reserve one for you?",
    source: "From your price list",
    bigAsk: "I need 40 for an office. Can someone call me?",
    handOver: "Of course. I have passed this to Priya in sales. She will call you shortly.",
    done: "Handed to Priya, with the full chat attached",
  },
  restaurant: {
    description:
      "A guest orders dinner on WhatsApp. The AI agent adds it up from the menu and sends a payment link, then hands a catering question for 40 people to a named person on the team.",
    business: "Copper Bowl Kitchen",
    ask: "Hi! 2 veg biryani and 1 raita, please.",
    answer: "Got it. Your total is ₹640, with you by 7:45. Here is the link to pay by UPI.",
    source: "From today's menu",
    bigAsk: "Paid! Can you also cater for 40 on Sunday?",
    handOver: "Thank you, the kitchen has your order. Priya will call you about Sunday.",
    done: "Sunday's party handed to Priya, with the full chat",
  },
};

export function WhatsappScreen({ chat = "shop" }: { chat?: keyof typeof chats }) {
  const step = useSteps(4);
  const { description, business, ask, answer, source, bigAsk, handOver, done } = chats[chat];
  return (
    <ScreenFrame
      title="WhatsApp Business"
      description={description}
      bodyClassName="flex flex-col bg-panel-2"
    >
      <div className="flex items-center gap-3 border-b border-line bg-paper px-4 py-3">
        <span className="grid size-9 place-items-center rounded-full bg-ink text-paper">
          <Icon name="whatsapp" className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-small font-medium">{business}</p>
          <p className="text-micro text-slate">Replies in seconds</p>
        </div>
        <Pill tone="ok">Online</Pill>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <Bubble from="customer">{ask}</Bubble>
        <Bubble from="agent">
          {answer}
          <span className="mt-1.5 flex items-center gap-1 text-micro text-slate">
            <Icon name="document" className="size-3" /> {source}
          </span>
        </Bubble>
        <Bubble from="customer">{bigAsk}</Bubble>
        <div className={cx("justify-end", step === 1 ? "flex" : "hidden")}>
          <span className="rounded-card bg-brand-soft px-3.5 py-3 text-slate">
            <Typing />
          </span>
        </div>
        <Bubble from="agent" on={step >= 2}>
          {handOver}
        </Bubble>
        <div className={cx("mt-auto flex items-center justify-center gap-2 text-caption text-slate", dimUntil(step >= 3))}>
          <Tick done={step >= 3} /> {done}
        </div>
      </div>
    </ScreenFrame>
  );
}
