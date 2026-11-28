import type { CSSProperties } from "react";
import { PlayGate } from "@/components/motion/play-gate";
import { Pill, Typing } from "@/components/offering/screens/kit";
import { Icon } from "@/components/ui/icon";
import { productStory } from "@/content/products/story-shared";
import type { IconName, Workspace as WorkspaceData, WorkspacePanel } from "@/content/types";
import { cx } from "@/lib/cx";
import styles from "./workspace.module.css";

const labels = productStory.workspace;
const order = (index: number) => ({ "--i": index }) as CSSProperties;

type WorkspaceProps = { name: string; icon: IconName; workspace: WorkspaceData };

/**
 * The product's own screen, after the app windows on Antino's OS pages: a
 * side menu, three counts, the list a person works through and two side
 * cards. While it plays, a new row lights up, a pointer presses its button
 * and a note confirms it. At rest it is the same screen, still. On a phone
 * it keeps the counts and the list. Everything on it is sample data.
 */
export function Workspace({ name, icon, workspace }: WorkspaceProps) {
  const { nav, title, sub, stats, list, panels, toast } = workspace;

  return (
    <PlayGate threshold={0.25}>
      <div role="img" aria-label={`${name}: ${title}. ${sub}`} className="grid grid-cols-[minmax(0,1fr)] text-left md:grid-cols-[12.5rem_minmax(0,1fr)]">
        <div className="hidden flex-col border-e border-line bg-panel px-3 py-4 md:flex">
          <p className="flex items-center gap-2.5 px-2">
            <span className="grid size-7 flex-none place-items-center rounded-card bg-brand text-paper">
              <Icon name={icon} className="size-4" />
            </span>
            <span className="truncate text-caption font-semibold text-ink">{name}</span>
          </p>
          <ul className="mt-6 grid gap-0.5">
            {nav.map((item, index) => (
              <li
                key={item.label}
                className={cx(
                  "flex h-8 items-center gap-2.5 rounded-card px-2 text-caption",
                  index === 0 ? "bg-paper font-medium text-ink shadow-card ring-1 ring-line" : "text-slate",
                )}
              >
                <Icon name={item.icon} className={cx("size-4 flex-none", index === 0 ? "text-brand" : "text-faint")} />
                <span className="truncate">{item.label}</span>
              </li>
            ))}
          </ul>
          <p className="mt-auto flex items-center gap-2 border-t border-line px-2 pt-3 text-micro text-slate">
            <span className="grid size-6 flex-none place-items-center rounded-full bg-ink font-mono text-[0.5625rem] text-paper">
              {labels.badge}
            </span>
            {labels.name}
          </p>
        </div>

        <div className="relative min-w-0 p-4 sm:p-5 lg:p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="flex items-center gap-2.5 font-display text-[1.0625rem] font-medium text-ink sm:text-[1.25rem]">
                {title}
                <span className="size-1.5 flex-none rounded-full bg-brand-vivid animate-pulse-dot" />
              </p>
              <p className="mt-1 text-caption text-pretty text-slate">{sub}</p>
            </div>
            <span className="hidden h-8 w-44 flex-none items-center gap-2 rounded-card border border-line px-2.5 text-caption text-faint sm:flex">
              <Icon name="search" className="size-3.5" />
              {labels.search}
            </span>
          </div>

          <dl className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
            {stats.map((stat, index) => (
              <div key={stat.label} className="flex flex-col rounded-card border border-line px-2.5 py-2.5 sm:px-4 sm:py-3">
                <dt className="font-mono text-[0.625rem] leading-tight text-slate uppercase sm:text-micro">{stat.label}</dt>
                <dd
                  className={cx(
                    "mt-auto pt-2 font-display text-[1.375rem] leading-none tabular-nums sm:text-[1.75rem]",
                    index === 2 ? "text-brand" : "text-ink",
                  )}
                >
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,1fr)_17.5rem]">
            <List list={list} />
            <div className="hidden content-start gap-4 lg:grid">
              {panels.map((panel) => (
                <Panel key={panel.label} panel={panel} />
              ))}
            </div>
          </div>

          <p className={cx(styles.toast, "flex items-center gap-2 rounded-pill bg-ink py-1.5 ps-1.5 pe-3.5 text-micro text-paper shadow-float")}>
            <span className="grid size-5 place-items-center rounded-full bg-brand">
              <Icon name="check" className="size-3" stroke={2.5} />
            </span>
            {toast}
          </p>
        </div>
      </div>
    </PlayGate>
  );
}

function List({ list }: { list: WorkspaceData["list"] }) {
  return (
    <div className="rounded-card border border-line">
      <p className="flex items-center justify-between gap-3 rounded-t-card border-b border-line bg-panel px-3.5 py-2 font-mono text-micro text-slate uppercase">
        <span>{list.label}</span>
        <span className="text-faint">{list.meta}</span>
      </p>
      <ul className="divide-y divide-line">
        {list.rows.map((row, index) => {
          const first = index === 0;
          return (
            <li
              key={row.title}
              className={cx("relative flex items-center gap-3 px-3.5 py-2.5", first && styles.fresh, index > 3 && "max-sm:hidden")}
            >
              {first ? <span className="absolute inset-y-0 left-0 w-0.5 bg-brand" /> : null}
              <span
                className={cx(
                  "grid size-8 flex-none place-items-center rounded-full font-mono text-[0.625rem] font-medium",
                  first ? "bg-brand text-paper" : "bg-panel-2 text-slate",
                )}
              >
                {row.who}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-caption font-medium text-ink">{row.title}</span>
                <span className="block truncate text-micro text-slate">{row.note}</span>
              </span>
              <Pill tone={row.tag.tone} className="max-sm:hidden">
                {row.tag.label}
              </Pill>
              <span
                className={cx(
                  "relative inline-flex h-7 flex-none items-center rounded-card px-2.5 text-micro font-medium whitespace-nowrap",
                  first ? cx(styles.press, "bg-brand text-paper") : "border border-line bg-paper text-ink",
                )}
              >
                {row.action}
                {first ? (
                  <>
                    <span className="absolute inset-0 rounded-card border border-brand-vivid opacity-0 animate-ring" />
                    <Pointer />
                  </>
                ) : null}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** The pointer that glides to the first button and presses it. */
function Pointer() {
  return (
    <svg viewBox="0 0 20 20" className={styles.pointer}>
      <path
        d="M4 2.5 L4 16 L7.6 12.6 L10 18 L12.4 17 L10.1 11.7 L15 11.4 Z"
        fill="var(--color-ink)"
        stroke="var(--color-paper)"
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Panel({ panel }: { panel: WorkspacePanel }) {
  return (
    <div className="rounded-card border border-line p-3.5">
      <p className="font-mono text-micro text-slate uppercase">{panel.label}</p>
      {panel.kind === "chat" ? <ChatPanel panel={panel} /> : null}
      {panel.kind === "bars" ? <BarsPanel panel={panel} /> : null}
      {panel.kind === "status" ? <StatusPanel panel={panel} /> : null}
    </div>
  );
}

function ChatPanel({ panel }: { panel: Extract<WorkspacePanel, { kind: "chat" }> }) {
  return (
    <>
      <ul className="mt-3 grid gap-2">
        {panel.messages.map((message) => (
          <li
            key={`${message.from}-${message.text}`}
            className={cx(
              "max-w-[88%] rounded-panel px-3 py-2 text-micro leading-snug text-ink",
              message.from === "us" ? "justify-self-end rounded-br-sm bg-brand-soft" : "justify-self-start rounded-bl-sm bg-panel-2",
            )}
          >
            {message.text}
          </li>
        ))}
        {panel.sources ? null : (
          <li className="justify-self-start rounded-panel rounded-bl-sm bg-panel-2 px-3 py-2.5 text-slate">
            <Typing />
          </li>
        )}
      </ul>
      {panel.sources ? (
        <p className="mt-3 flex flex-wrap items-center gap-1.5 text-micro text-slate">
          {labels.sources}
          {panel.sources.map((source) => (
            <span key={source} className="inline-flex items-center gap-1 rounded-pill border border-line px-2 py-0.5 text-ink">
              <Icon name="document" className="size-3 text-brand" />
              {source}
            </span>
          ))}
        </p>
      ) : null}
    </>
  );
}

function BarsPanel({ panel }: { panel: Extract<WorkspacePanel, { kind: "bars" }> }) {
  return (
    <ul className="mt-3 grid gap-2.5">
      {panel.items.map((item, index) => (
        <li key={item.label}>
          <p className="flex justify-between gap-3 text-micro">
            <span className="text-ink">{item.label}</span>
            <span className="font-mono text-slate tabular-nums">{item.text}</span>
          </p>
          <span className="mt-1 block h-1.5 overflow-hidden rounded-pill bg-panel-2">
            <span className={cx(styles.bar, "block h-full rounded-pill bg-brand")} style={{ ...order(index), width: `${item.value}%` }} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function StatusPanel({ panel }: { panel: Extract<WorkspacePanel, { kind: "status" }> }) {
  return (
    <ul className="mt-1 divide-y divide-line">
      {panel.items.map((item) => (
        <li key={item.title} className="flex items-center gap-3 py-2">
          <span className="min-w-0 flex-1">
            <span className="block truncate text-caption font-medium text-ink">{item.title}</span>
            <span className="block truncate text-micro text-slate">{item.note}</span>
          </span>
          <Pill tone={item.tone}>{item.status}</Pill>
        </li>
      ))}
    </ul>
  );
}
