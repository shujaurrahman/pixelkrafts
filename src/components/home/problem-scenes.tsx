import type { CSSProperties, ReactNode } from "react";
import { AiEngineMark } from "@/components/brand/ai-engines";
import { Icon } from "@/components/ui/icon";
import type { ProblemScene as SceneName } from "@/content/home";
import { cx } from "@/lib/cx";
import styles from "./problems.module.css";

// Words inside the pictures. They are decoration, hidden from screen readers;
// the card's title says the same thing in words.
const night = ["Is the blue one in stock?", "Can it come by Friday?", "Hello? Anyone there?"] as const;
const enquiries = [
  { icon: "mail", text: "Price for 200 pieces?", at: "left-[7%] top-[16%]", dx: "-14px", r: "-8deg" },
  { icon: "whatsapp", text: "Need it by Monday", at: "right-[6%] top-[38%]", dx: "16px", r: "7deg" },
  { icon: "call", text: "Missed call · 11:02", at: "left-[12%] top-[60%]", dx: "-10px", r: "-5deg" },
] as const;
const rivals = ["Bagwise", "Trailpack", "Kidcarry"] as const;

const order = (index: number, extra?: Record<string, string>) => ({ "--i": index, ...extra }) as CSSProperties;

/** The picture above one problem card. */
export function ProblemScene({ scene }: { scene: SceneName }) {
  return (
    <div
      aria-hidden="true"
      className={cx(styles.scene, "wash-panel relative h-48 overflow-hidden rounded-xs select-none")}
    >
      {scenes[scene]}
    </div>
  );
}

const scenes: Record<SceneName, ReactNode> = {
  // A chat in night mode: three questions, two grey ticks each, nobody replying.
  night: (
    <div className="absolute inset-x-[9%] top-5 bottom-0 rounded-t-[10px] bg-ink p-3.5 text-paper shadow-float">
      <div className="flex items-center gap-2 border-b border-white/10 pb-2.5">
        <span className="size-5 rounded-full bg-white/15" />
        <span className="text-caption font-medium">Your shop</span>
        <span className="ms-auto flex items-center gap-1.5 font-mono text-micro text-paper/55">
          <span className="size-2.5 rounded-full shadow-[inset_-2px_-1px_0_0_var(--color-brand-bright)]" />
          2:14 am
        </span>
      </div>
      <ul className="mt-3 flex flex-col items-start gap-1.5">
        {night.map((text, index) => (
          <li
            key={text}
            style={order(index)}
            className={cx(styles.arrive, "flex items-end gap-1.5 rounded-[8px] rounded-tl-xs bg-white/10 px-2.5 py-1.5 text-caption")}
          >
            {text}
            <span className="flex text-paper/35">
              <Icon name="check" stroke={2.2} className="size-3" />
              <Icon name="check" stroke={2.2} className="-ms-2 size-3" />
            </span>
          </li>
        ))}
      </ul>
      <span
        className={cx(styles.badge, "absolute right-3.5 bottom-4 grid size-6 place-items-center rounded-full bg-brand font-mono text-micro text-paper")}
      >
        3
      </span>
    </div>
  ),

  // Enquiries arriving by mail, WhatsApp and phone, each slipping away with nowhere to land.
  scatter: (
    <>
      {enquiries.map((item, index) => (
        <span
          key={item.text}
          style={order(index, { "--dx": item.dx, "--r": item.r })}
          className={cx(
            styles.drift,
            item.at,
            "absolute flex items-center gap-2 rounded-pill bg-paper py-1.5 ps-1.5 pe-3 text-caption text-ink shadow-lift",
          )}
        >
          <span className="grid size-6 place-items-center rounded-full bg-brand-soft text-brand">
            <Icon name={item.icon} className="size-3.5" />
          </span>
          {item.text}
        </span>
      ))}
      <span className="absolute right-[7%] bottom-4 flex items-center gap-2 rounded-xs border border-dashed border-line-strong bg-paper/70 px-2.5 py-1 font-mono text-micro text-slate">
        Followed up <span className="text-ink">0</span>
      </span>
    </>
  ),

  // Two copies of the same sheet that disagree on one number.
  sheets: (
    <>
      <Sheet name="sales.xlsx" value="128" className="absolute top-5 left-[5%] w-[42%] -rotate-2" />
      <Sheet name="stock-final-v2.xlsx" value="112" className="absolute top-9 right-[5%] w-[42%] rotate-2" />
      <span
        className={cx(styles.throb, "absolute top-[56%] left-1/2 grid size-9 -translate-x-1/2 place-items-center rounded-full bg-brand font-display text-title leading-none text-paper shadow-float")}
      >
        ≠
      </span>
    </>
  ),

  // A slow page: the bar stalls, the call button waits, and the visitor leaves.
  bounce: (
    <div className="absolute inset-x-[9%] top-5 bottom-0 overflow-hidden rounded-t-[8px] bg-paper shadow-float ring-1 ring-line">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span className="size-1.5 rounded-full bg-line-strong" />
        <span className="size-1.5 rounded-full bg-line-strong" />
        <span className="size-1.5 rounded-full bg-line-strong" />
        <span className="ms-2 flex-1 rounded-pill bg-panel-2 px-2 py-0.5 font-mono text-micro text-slate">yourshop.in</span>
      </div>
      <span className={cx(styles.loader, "block h-0.5 bg-brand")} />
      <div className="flex flex-col gap-2 p-3.5">
        <span className="h-2.5 w-2/3 rounded-pill bg-panel-2" />
        <span className="h-2 w-5/6 rounded-pill bg-panel-2" />
        <span className="h-2 w-1/2 rounded-pill bg-panel-2" />
        <span className="mt-2 inline-flex w-max items-center gap-1.5 rounded-xs bg-line px-2.5 py-1 text-micro font-medium text-faint">
          <Icon name="call" className="size-3" /> Call us
        </span>
      </div>
      <svg viewBox="0 0 20 20" className={cx(styles.pointer, "absolute top-[46%] left-[46%] size-5 drop-shadow-md")}>
        <path d="M3.5 2.5 16 9l-5.6 1.6L8 16.2 3.5 2.5Z" fill="var(--color-ink)" stroke="var(--color-paper)" strokeWidth="1.3" strokeLinejoin="round" />
      </svg>
      <span className="absolute right-3 bottom-3 rounded-pill bg-ink px-2.5 py-1 font-mono text-micro text-paper">Calls today 0</span>
    </div>
  ),

  // An AI answer that lists three rivals and leaves an empty place for you.
  rivals: (
    <div className="absolute inset-x-[9%] top-5 bottom-0 rounded-t-[8px] bg-paper p-3.5 shadow-float ring-1 ring-line">
      <div className="flex items-center gap-2">
        <span className="grid size-6 place-items-center rounded-full bg-brand-soft text-brand">
          <Icon name="spark" className="size-3.5" />
        </span>
        <span className="text-caption text-slate">Best school bags near me</span>
        <span className="ms-auto flex gap-1.5 text-graphite">
          <AiEngineMark id="chatgpt" className="size-3.5" />
          <AiEngineMark id="gemini" className="size-3.5" />
          <AiEngineMark id="perplexity" className="size-3.5" />
        </span>
      </div>
      <ol className="mt-2.5 flex flex-col gap-1">
        {rivals.map((name, index) => (
          <li
            key={name}
            style={order(index)}
            className={cx(styles.arrive, "flex items-center gap-2.5 rounded-xs border border-line px-2.5 py-1 text-caption")}
          >
            <span className="font-mono text-micro text-slate">{index + 1}</span>
            <span className="font-medium">{name}</span>
          </li>
        ))}
        <li className={cx(styles.missing, "flex items-center gap-2.5 rounded-xs border border-dashed border-brand/60 bg-brand-soft/60 px-2.5 py-1 text-caption text-brand")}>
          <span className="font-mono text-micro">?</span>
          Your shop
        </li>
      </ol>
    </div>
  ),

  // The same row typed from an invoice into a sheet, by hand, over and over.
  copy: (
    <>
      <div className="absolute top-5 left-[6%] w-[40%] rounded-xs bg-paper p-2.5 shadow-lift ring-1 ring-line">
        <p className="flex items-center gap-1.5 font-mono text-micro text-slate">
          <Icon name="document" className="size-3" /> invoice.pdf
        </p>
        <div className="mt-2 flex flex-col gap-1.5">
          <span className="h-1.5 w-full rounded-pill bg-panel-2" />
          <span className="h-4 w-full rounded-xs bg-brand-soft ring-1 ring-brand/30" />
          <span className="h-1.5 w-4/5 rounded-pill bg-panel-2" />
          <span className="h-1.5 w-3/5 rounded-pill bg-panel-2" />
        </div>
      </div>
      <div className="absolute top-5 right-[6%] w-[40%] rounded-xs bg-paper p-2.5 shadow-lift ring-1 ring-line">
        <p className="flex items-center gap-1.5 font-mono text-micro text-slate">
          <Icon name="layers" className="size-3" /> sheet
        </p>
        <div className="mt-2 grid grid-cols-3 gap-1">
          {Array.from({ length: 9 }, (_, cell) => (
            <span key={cell} className="h-2.5 rounded-[1px] bg-panel-2" />
          ))}
        </div>
      </div>
      <span
        className={cx(styles.carry, "absolute top-[3.55rem] left-[9%] h-4 w-[34%] rounded-xs bg-brand/80 shadow-lift")}
      />
      <span className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 font-mono text-micro text-slate">
        <Key at="0.35s">Ctrl C</Key>
        <Icon name="arrow" className="size-3" />
        <Key at="2.1s">Ctrl V</Key>
      </span>
    </>
  ),
};

function Sheet({ name, value, className }: { name: string; value: string; className: string }) {
  return (
    <div className={cx("rounded-xs bg-paper p-2.5 shadow-lift ring-1 ring-line", className)}>
      <p className="truncate font-mono text-micro text-slate">{name}</p>
      <div className="mt-2 grid grid-cols-[1.2fr_1fr] gap-px overflow-hidden rounded-[2px] bg-line text-micro">
        {["Bags", "Belts", "Wallets"].map((item) => (
          <span key={item} className="contents">
            <span className="bg-paper px-1.5 py-1 text-slate">{item}</span>
            <span
              className={cx(
                "px-1.5 py-1 text-end font-mono",
                item === "Bags" ? cx(styles.mismatch, "font-medium text-brand") : "bg-paper text-graphite",
              )}
            >
              {item === "Bags" ? value : item === "Belts" ? "46" : "73"}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Key({ at, children }: { at: string; children: ReactNode }) {
  return (
    <span
      style={{ "--at": at } as CSSProperties}
      className={cx(styles.key, "rounded-xs bg-paper px-2 py-1 text-graphite shadow-[0_2px_0_var(--color-line-strong)] ring-1 ring-line")}
    >
      {children}
    </span>
  );
}
