import type { CSSProperties } from "react";
import { Icon } from "@/components/ui/icon";
import type { BlockVisual } from "@/content/types";
import { cx } from "@/lib/cx";
import styles from "./block-art.module.css";

// Staggers each piece of a drawing while it plays.
const order = (index: number) => ({ "--i": index }) as CSSProperties;

const chip = "inline-flex items-center gap-1.5 rounded-pill border border-line bg-paper px-2.5 py-1 text-micro text-ink shadow-card";

/**
 * A small moving picture of one idea. At rest it is the finished picture; while its
 * PlayGate runs, the pieces arrive in turn and loop. Decorative: the words under it
 * say the same thing.
 */
export function BlockArt({ visual }: { visual: BlockVisual }) {
  return (
    <div aria-hidden="true" className="relative grid h-52 grid-cols-1 place-items-center overflow-hidden rounded-[12px] bg-panel-2 px-5 sm:h-60">
      <Art visual={visual} />
    </div>
  );
}

function Art({ visual }: { visual: BlockVisual }) {
  switch (visual.kind) {
    case "chat":
      return (
        <div className="grid w-full max-w-[16rem] gap-2">
          <p className="max-w-[85%] justify-self-start rounded-panel rounded-bl-sm bg-paper px-3 py-2 text-micro leading-snug text-ink shadow-card">
            {visual.ask}
          </p>
          <div className="relative justify-self-end">
            <span className={cx(styles.typing, "absolute right-0 bottom-0 flex gap-1 rounded-panel rounded-br-sm bg-brand-soft px-3 py-2.5")}>
              {[0, 1, 2].map((dot) => (
                <i key={dot} className="size-1.5 rounded-full bg-brand" style={order(dot)} />
              ))}
            </span>
            <p className={cx(styles.reply, "max-w-[15rem] rounded-panel rounded-br-sm bg-brand px-3 py-2 text-micro leading-snug text-paper")}>
              {visual.reply}
            </p>
          </div>
        </div>
      );

    case "scan":
      return (
        <div className="flex w-full max-w-[17rem] items-center gap-3">
          <div className="relative h-28 w-24 flex-none overflow-hidden rounded-card border border-line bg-paper p-2.5 shadow-card">
            <Icon name="document" className="size-4 text-brand" />
            {[80, 60, 72, 50, 66].map((width, index) => (
              <span key={index} className="mt-1.5 block h-1 rounded-pill bg-line" style={{ width: `${width}%` }} />
            ))}
            <span className={cx(styles.scan, "absolute inset-x-0 top-0 h-6 bg-linear-to-b from-transparent to-brand/25")} />
          </div>
          <ul className="grid min-w-0 flex-1 gap-1.5">
            <li className="truncate font-mono text-[0.625rem] text-slate uppercase">{visual.source}</li>
            {visual.fields.map((field, index) => (
              <li key={field} className={cx(styles.pop, chip, "w-fit max-w-full")} style={order(index)}>
                <Icon name="check" className="size-3 flex-none text-brand" stroke={2.5} />
                <span className="truncate">{field}</span>
              </li>
            ))}
          </ul>
        </div>
      );

    case "track":
      return (
        <ol className="relative grid w-full max-w-[18rem] grid-cols-3">
          <span className="absolute top-3.5 right-[16.6%] left-[16.6%] h-0.5 bg-line-strong" />
          <span className={cx(styles.fill, "absolute top-3.5 right-[16.6%] left-[16.6%] h-0.5 origin-left bg-brand")} />
          {visual.stages.map((stage, index) => (
            <li key={stage} className="relative flex flex-col items-center gap-2 text-center">
              <span
                className={cx(styles.node, "grid size-7 place-items-center rounded-full bg-brand text-paper ring-4 ring-panel-2")}
                style={order(index)}
              >
                <Icon name="check" className="size-3.5" stroke={2.5} />
              </span>
              <span className="px-1 text-micro leading-tight text-ink">{stage}</span>
            </li>
          ))}
        </ol>
      );

    case "flow": {
      const many = visual.from.length > 1;
      return (
        <div className="flex w-full max-w-[18rem] items-center justify-between gap-2">
          <ul className="grid min-w-0 grid-cols-1 gap-1.5">
            {visual.from.map((item, index) => (
              <li key={item} className={cx(chip, !many && "border-brand/40 bg-brand-soft", styles.pop)} style={order(index)}>
                <span className="truncate">{item}</span>
              </li>
            ))}
          </ul>
          <svg viewBox="0 0 48 12" className="w-12 flex-none text-brand">
            <path d="M2 6 H38" fill="none" stroke="currentColor" strokeWidth={1.6} strokeDasharray="3 4" className="animate-dash" />
            <path d="M37 2 L43 6 L37 10" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <ul className="grid min-w-0 grid-cols-1 gap-1.5">
            {visual.to.map((item, index) => (
              <li
                key={item}
                className={cx(chip, many && "border-brand/40 bg-brand-soft", styles.pop)}
                style={order(index + visual.from.length)}
              >
                <span className="truncate">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    }

    case "guard":
      return (
        <ul className="grid w-full max-w-[16rem] gap-1.5">
          {visual.allow.map((item, index) => (
            <li key={item} className={cx(styles.pop, "flex items-center gap-2 rounded-card border border-line bg-paper px-3 py-2 text-micro text-ink shadow-card")} style={order(index)}>
              <span className="grid size-4 flex-none place-items-center rounded-full bg-brand text-paper">
                <Icon name="check" className="size-2.5" stroke={3} />
              </span>
              {item}
            </li>
          ))}
          <li className={cx(styles.block, "flex items-center gap-2 rounded-card border border-dashed border-line-strong px-3 py-2 text-micro text-slate")} style={order(visual.allow.length)}>
            <span className="grid size-4 flex-none place-items-center rounded-full bg-ink text-paper">
              <Icon name="close" className="size-2.5" stroke={3} />
            </span>
            <span className="line-through decoration-slate/60">{visual.block}</span>
          </li>
        </ul>
      );

    case "notice":
      return (
        <div className={cx(styles.notice, "relative flex w-full max-w-[17rem] items-center gap-3 rounded-panel border border-line bg-paper p-3 shadow-float")}>
          <span className="relative grid size-9 flex-none place-items-center rounded-card bg-brand text-paper">
            <span className="absolute inset-0 rounded-card border border-brand-vivid opacity-0 animate-ring" />
            <Icon name={visual.icon} className="size-4" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-caption font-medium text-ink">{visual.title}</span>
            <span className="block truncate text-micro text-slate">{visual.note}</span>
          </span>
          <span className="flex-none rounded-pill bg-brand-soft px-2 py-0.5 text-[0.625rem] font-medium text-brand">{visual.status}</span>
        </div>
      );

    case "failover":
      return (
        <div className="grid w-full max-w-[16rem] gap-1.5">
          <p className={cx(chip, "w-fit")}>
            <Icon name="mail" className="size-3 text-brand" />
            {visual.ask}
          </p>
          <p className={cx(styles.down, "flex items-center gap-2 rounded-card border border-dashed border-line-strong px-3 py-2 text-micro text-slate")}>
            <span className="size-2 flex-none rounded-full bg-line-strong" />
            <span className="flex-1">{visual.first}</span>
            <span className="font-mono text-[0.625rem] uppercase">Busy</span>
          </p>
          <p className={cx(styles.pop, "flex items-center gap-2 rounded-card border border-brand/40 bg-brand-soft px-3 py-2 text-micro text-ink")} style={order(2)}>
            <span className="size-2 flex-none rounded-full bg-brand animate-pulse-dot" />
            <span className="flex-1">{visual.second}</span>
            <Icon name="check" className="size-3.5 text-brand" stroke={2.5} />
          </p>
        </div>
      );

    case "bars": {
      const top = Math.max(...visual.items.map((item) => item.value));
      return (
        <div className="w-full max-w-[16rem]">
          <p className="font-mono text-[0.625rem] text-slate uppercase">{visual.label}</p>
          <ul className="mt-2 grid gap-2">
            {visual.items.map((item, index) => (
              <li key={item.label} className="grid grid-cols-[5.5rem_1fr] items-center gap-2 text-micro">
                <span className="truncate text-ink">{item.label}</span>
                <span className="h-2 overflow-hidden rounded-pill bg-paper">
                  <span
                    className={cx(styles.bar, "block h-full origin-left rounded-pill", index === 0 ? "bg-brand" : "bg-brand/45")}
                    style={{ ...order(index), width: `${(item.value / top) * 100}%` }}
                  />
                </span>
              </li>
            ))}
          </ul>
        </div>
      );
    }

    case "grid":
      return (
        <div className="w-full max-w-[16rem]">
          <p className="font-mono text-[0.625rem] text-slate uppercase">{visual.label}</p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {visual.items.map((item, index) => (
              <li
                key={item}
                className={cx(
                  chip,
                  styles.pop,
                  index === visual.picked && "border-brand bg-brand text-paper",
                )}
                style={order(index)}
              >
                {index === visual.picked ? <Icon name="check" className="size-3" stroke={2.5} /> : null}
                {item}
              </li>
            ))}
          </ul>
        </div>
      );
  }
}
