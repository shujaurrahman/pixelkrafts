"use client";

import type { CSSProperties, ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { cx } from "@/lib/cx";
import { appear, dimUntil, Pill, ScreenFrame, Tick, Typing, useSteps } from "./kit";
import styles from "./voice-screen.module.css";

// Bar heights in pixels, and a delay for each, so the line looks like speech.
const bars = [
  8, 14, 22, 12, 18, 26, 16, 9, 20, 27, 12, 24, 17, 7, 21, 28, 15, 25, 11, 19, 26, 13, 23, 9, 18, 27, 14, 20, 10, 16, 24, 12,
  19, 8, 15, 22, 11, 17, 9, 6,
];

type Speaker = "caller" | "agent" | "thinking" | "ended";

// Who is speaking at each step of the call.
const speakers: readonly Speaker[] = ["agent", "caller", "thinking", "agent", "ended"];

const status: Record<Speaker, string> = {
  caller: "Caller speaking",
  agent: "Agent speaking",
  thinking: "Booking the slot",
  ended: "Call ended · 1:12",
};

type LineProps = { from: "caller" | "agent"; on?: boolean; said: string; meaning: string; className?: string };

function Line({ from, on = true, said, meaning, className = "flex" }: LineProps) {
  return (
    <div className={cx(className, from === "agent" && "justify-end", appear(on))}>
      <div
        className={cx(
          "max-w-[86%] rounded-card px-3 py-2 shadow-lift",
          from === "agent" ? "rounded-tr-xs bg-brand-soft" : "rounded-tl-xs bg-paper",
        )}
      >
        <p className="text-caption leading-snug text-ink">{said}</p>
        {/* The English meaning shows from tablet width up; on a phone the screen has no room. */}
        <p className="mt-0.5 hidden text-micro leading-snug text-slate sm:block">{meaning}</p>
      </div>
    </div>
  );
}

function Wave({ speaker }: { speaker: Speaker }) {
  const talking = speaker === "caller" || speaker === "agent";
  // While the agent books the slot the line goes quiet. Once the call ends
  // it holds still, as a recording of the call.
  return (
    <div
      className={cx(
        styles.wave,
        talking && styles.talking,
        speaker === "thinking" && styles.quiet,
        speaker === "agent" ? "text-brand" : speaker === "caller" ? "text-ink" : speaker === "ended" ? "text-brand-bright" : "text-line-strong",
      )}
    >
      {bars.map((height, index) => (
        <span
          key={index}
          className={styles.bar}
          style={{ "--h": `${height}px`, "--d": `${(index % 7) * -110}ms` } as CSSProperties}
        />
      ))}
    </div>
  );
}

function Note({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("rounded-card px-3 py-2.5 text-caption", className)}>{children}</div>;
}

// The same call for two kinds of business, in Hindi with its English meaning.
const calls = {
  clinic: {
    description:
      "A caller rings a dental clinic after closing time and asks in Hindi for a Friday evening appointment. The AI voice agent checks the diary, books 6 p.m., and sends the clinic a short note of the call on WhatsApp.",
    business: "Sunrise Dental",
    line: "front desk line",
    time: "9:40 p.m., after closing",
    ask: ["Namaste. Kya Friday shaam ko appointment mil sakta hai?", "Hello. Can I get an appointment on Friday evening?"],
    offer: ["Ji haan, Friday shaam 6 baje ka slot khaali hai. Book kar doon?", "Yes, Friday at 6 p.m. is free. Shall I book it?"],
    slot: "Cleaning, Friday 6 p.m.",
    note: "Neha Sharma booked a cleaning for Friday, 6 p.m. She spoke Hindi. No call back needed.",
  },
  restaurant: {
    description:
      "A guest rings a restaurant in the evening rush and asks in Hindi for a table for four. The AI voice agent checks the tables, books 8:30 p.m., and sends the restaurant a short note of the call on WhatsApp.",
    business: "Copper Bowl Kitchen",
    line: "table bookings",
    time: "6:40 p.m., evening rush",
    ask: ["Namaste. Aaj raat chaar logon ke liye table milegi?", "Hello. Can I get a table for four tonight?"],
    offer: ["Ji haan, 8:30 baje ek table khaali hai. Book kar doon?", "Yes, a table is free at 8:30. Shall I book it?"],
    slot: "Table for 4, tonight 8:30",
    note: "Neha Sharma booked a table for 4, tonight at 8:30. She spoke Hindi. No call back needed.",
  },
} as const;

export function VoiceScreen({ call = "clinic" }: { call?: keyof typeof calls }) {
  const { description, business, line, time, ask, offer, slot, note } = calls[call];
  const step = useSteps(speakers.length, { interval: 1700 });
  const speaker = speakers[step] ?? "ended";
  const booked = step >= 3;
  const ended = speaker === "ended";

  return (
    <ScreenFrame
      title="Voice OS"
      description={description}
      bodyClassName="flex flex-col bg-panel-2"
    >
      <div className="border-b border-line bg-paper px-4 pt-3 pb-3.5">
        <div className="flex items-center gap-3">
          <span className="relative grid size-9 flex-none place-items-center rounded-full bg-ink text-paper">
            {ended ? null : <span className="absolute inset-0 rounded-full border border-brand-vivid opacity-0 play-running:animate-ring" />}
            <Icon name="call" className="size-[1.125rem]" />
          </span>
          <div className="w-0 min-w-0 flex-1">
            <p className="truncate text-small font-medium">{business}<span className="hidden sm:inline"> · {line}</span></p>
            <p className="truncate text-micro text-slate"><span className="hidden sm:inline">Caller +91 98··· ··210 · </span>{time}</p>
          </div>
          <Pill tone="brand">
            <Icon name="globe" className="size-3" /> Hindi
          </Pill>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <div className="w-0 min-w-0 flex-1">
            <Wave speaker={speaker} />
          </div>
          <span
            className={cx(
              "flex w-[8.5rem] flex-none items-center justify-end gap-1.5 text-micro font-medium",
              speaker === "agent" ? "text-brand" : ended ? "text-slate" : "text-ink",
            )}
          >
            {speaker === "thinking" ? <Typing className="text-brand" /> : <Icon name={ended ? "check" : "mic"} className="size-3.5" />}
            {status[speaker]}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <Line from="caller" said={ask[0]} meaning={ask[1]} />
        <Line from="agent" said={offer[0]} meaning={offer[1]} />
        {/* On a phone the screen is narrower, so the short reply is left out to fit. */}
        <Line
          from="caller"
          on={step >= 1}
          said="Haan, kar dijiye. Naam Neha Sharma."
          meaning="Yes, please. My name is Neha Sharma."
          className="hidden sm:flex"
        />

        <div className="mt-auto grid gap-2">
          <Note className="flex items-center gap-2 border border-line bg-paper">
            <Tick done={booked} />
            <span className="w-0 min-w-0 flex-1 truncate">
              <span className="font-medium">{booked ? "Booked" : "Open slot"}</span> · {slot}<span className="hidden sm:inline"> · Neha Sharma</span>
            </span>
            <span className={cx("hidden sm:block", appear(booked))}>
              <Pill>
                <Icon name="mail" className="size-3" /> Confirmed
              </Pill>
            </span>
          </Note>
          <Note className={cx("bg-ink text-paper", dimUntil(ended))}>
            <p className="flex items-center gap-1.5 text-micro text-on-ink-muted">
              <Icon name="whatsapp" className="size-3.5 text-brand-bright" /> Call note sent to your WhatsApp
            </p>
            <p className="mt-1 leading-snug">{note}</p>
          </Note>
        </div>
      </div>
    </ScreenFrame>
  );
}
