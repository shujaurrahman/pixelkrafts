import type { CSSProperties, ReactNode } from "react";
import { LogoMark } from "@/components/brand/logo";
import { PlayGate } from "@/components/motion/play-gate";
import { Chip } from "@/components/ui/chip";
import { Icon } from "@/components/ui/icon";
import { productStory } from "@/content/products/story-shared";
import type { ProductStory } from "@/content/types";
import { cx } from "@/lib/cx";
import styles from "./demos.module.css";
import { Rail } from "./rail";
import { railList } from "./rail-classes";

type Watch = ProductStory["watch"];

const order = (index: number) => ({ "--d": index }) as CSSProperties;
const labels = productStory.watch;

/**
 * The five demos of what a product does, two by two with the tools across the
 * bottom. On a phone they run in a row that scrolls, so the five take the
 * height of one instead of five screens.
 */
export function Demos({ watch }: { watch: Watch }) {
  return (
    <Rail label={labels.eyebrow}>
      <div className={cx("grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-2", railList)}>
        <ChartDemo chart={watch.chart} />
        <FlowDemo flow={watch.flow} />
        <BoardDemo board={watch.board} />
        <RingDemo ring={watch.ring} />
        <ToolsDemo tools={watch.tools} className="lg:col-span-2" />
      </div>
    </Rail>
  );
}

/** A demo in the phone's row: a little wider than other cards, as each holds a picture, and only as tall as its own picture. */
const demoItem = "max-sm:w-[calc((100vw_-_2*var(--spacing-gutter))*0.88)] max-sm:flex-none max-sm:snap-start max-sm:self-start";

type DemoProps = { head: { label: string; heading: string }; className?: string; children: ReactNode };

/** One demo: a mono label and a heading over its moving picture. */
function Demo({ head, className, children }: DemoProps) {
  return (
    <PlayGate as="figure" className={cx("flex flex-col rounded-panel border border-line bg-paper p-5 sm:p-7", demoItem, className)}>
      <figcaption>
        <p className="font-mono text-eyebrow text-brand uppercase">{head.label}</p>
        <h3 className="mt-2.5 max-w-[26em] font-display text-title text-balance">{head.heading}</h3>
      </figcaption>
      <div className="mt-5 flex flex-1 flex-col sm:mt-7">{children}</div>
    </PlayGate>
  );
}

/** A smooth line through the points, in a 700 by 100 box with 0 at the bottom. */
function smoothLine(points: readonly number[]) {
  const step = 700 / Math.max(points.length - 1, 1);
  const xy = points.map((value, index) => [index * step, 100 - value] as const);
  const at = (index: number) => xy[Math.min(Math.max(index, 0), xy.length - 1)] ?? [0, 100];
  const round = (value: number) => Math.round(value * 10) / 10;

  return xy
    .map(([x, y], index) => {
      if (index === 0) return `M${x} ${y}`;
      const [x0, y0] = at(index - 2);
      const [x1, y1] = at(index - 1);
      const [x3, y3] = at(index + 1);
      const c1 = [x1 + (x - x0) / 6, y1 + (y - y0) / 6].map(round);
      const c2 = [x - (x3 - x1) / 6, y - (y3 - y1) / 6].map(round);
      return `C${c1.join(" ")} ${c2.join(" ")} ${round(x)} ${round(y)}`;
    })
    .join(" ");
}

function ChartDemo({ chart }: { chart: Watch["chart"] }) {
  const line = smoothLine(chart.points);
  const last = chart.points.length - 1;
  const x = (index: number) => `${(index / Math.max(last, 1)) * 100}%`;

  return (
    <Demo head={chart}>
      <p className="mb-5 font-mono text-micro text-muted uppercase">{chart.axis}</p>
      <div aria-hidden="true">
        <div className={styles.plot}>
          {chart.scale.map((label, index) => (
            <span key={label} className={styles.rule} style={{ bottom: `${index * 50}%` }}>
              <span className={styles.scale}>{label}</span>
            </span>
          ))}
          <div className={styles.draw}>
            <svg viewBox="0 0 700 100" preserveAspectRatio="none" className={styles.area}>
              <path d={`${line} L700 100 L0 100 Z`} />
            </svg>
            <svg viewBox="0 0 700 100" preserveAspectRatio="none" className={styles.line}>
              <path d={line} vectorEffect="non-scaling-stroke" />
            </svg>
            {chart.points.map((value, index) => (
              <span
                key={`${index}-${value}`}
                className={cx(styles.dot, index === last && styles.last)}
                style={{ left: x(index), bottom: `${value}%` }}
              />
            ))}
          </div>
        </div>
        <div className={styles.ticks}>
          {chart.points.map((value, index) => (
            <span key={`${index}-${value}`} className={styles.tick} style={{ left: x(index) }}>
              {chart.step} {index + 1}
            </span>
          ))}
        </div>
      </div>
      <ul className="mt-7 grid gap-2.5 sm:grid-cols-3">
        {chart.notes.map((note, index) => (
          <li key={note.tag} className={cx(styles.note, "rounded-card bg-panel p-3.5")} style={order(index)}>
            <span className="font-mono text-micro text-brand uppercase">{note.tag}</span>
            <span className="mt-1.5 block text-caption leading-snug text-pretty text-copy">{note.text}</span>
          </li>
        ))}
      </ul>
    </Demo>
  );
}

// The wire through the five steps, in a 100 by 100 box over a four by two grid.
const wire = "M12.5 25 H62.5 V75 H87.5";

function FlowDemo({ flow }: { flow: Watch["flow"] }) {
  const roles = [undefined, styles.ai, undefined, styles.gate, styles.end];

  return (
    <Demo head={flow}>
      <div className={cx(styles.flow, "dot-grid -mx-2 my-auto rounded-card px-2")}>
        <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className={styles.wire}>
          <path d={wire} className={styles.track} vectorEffect="non-scaling-stroke" />
          <path d={wire} pathLength={100} className={styles.comet} vectorEffect="non-scaling-stroke" />
        </svg>
        <p className="sr-only">{labels.flowNote}</p>
        <ol className={styles.nodes}>
          {flow.nodes.map((node, index) => (
            <li key={node.title} className={cx(styles.node, roles[index])}>
              <div className={styles.box}>
                <span className={cx(styles.nodeIcon, index === 1 && "animate-pulse-dot")}>
                  <Icon name={node.icon} className="size-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-small leading-tight font-medium">{node.title}</span>
                  <span className="mt-1 block text-micro leading-snug text-muted">{node.note}</span>
                </span>
                {index === 3 ? (
                  <span aria-hidden="true" className={styles.checked}>
                    <Icon name="check" className="size-3" stroke={2.5} />
                    {labels.gateDone}
                  </span>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
        <ul className={styles.status}>
          {flow.status.map((item) => (
            <li key={item} className="flex items-center gap-2 text-caption text-copy">
              <span aria-hidden="true" className="size-1.5 flex-none rounded-full bg-brand" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Demo>
  );
}

function BoardDemo({ board }: { board: Watch["board"] }) {
  const walker = (
    <>
      <p className="text-[12.5px] leading-snug font-medium">{board.moving.title}</p>
      <p className="mt-1 text-[11px] leading-snug text-muted">{board.moving.note}</p>
      <p className={styles.ok}>
        <Icon name="check" className="size-3 flex-none" stroke={2.5} />
        <span className="min-w-0">
          {board.approve.title} · {board.approve.who}
        </span>
      </p>
    </>
  );

  return (
    <Demo head={board}>
      <div className={cx(styles.scroller, "my-auto")}>
        <div className={styles.board}>
          <p className="sr-only">{labels.boardNote}</p>
          {board.columns.map((column) => (
            <section key={column.title} aria-label={column.title} className={styles.column}>
              <h4 className="truncate font-mono text-[10px] tracking-[0.08em] text-muted uppercase">{column.title}</h4>
              {column.cards.map((card) => (
                <div key={card.title} className={styles.item}>
                  <p className="text-[12.5px] leading-snug font-medium">{card.title}</p>
                  <p className="mt-1 text-[11px] leading-snug text-muted">{card.note}</p>
                </div>
              ))}
              <div aria-hidden="true" className={cx(styles.walkerCard, styles.ghost)}>
                {walker}
              </div>
            </section>
          ))}
          <div aria-hidden="true" className={styles.lane}>
            <div className={styles.walker}>
              <div className={styles.walkerCard}>{walker}</div>
            </div>
          </div>
        </div>
      </div>
    </Demo>
  );
}

function RingDemo({ ring }: { ring: Watch["ring"] }) {
  const spots = ring.sources.map((_, index) => {
    const angle = ((-90 + (index * 360) / ring.sources.length) * Math.PI) / 180;
    return { x: 50 + 38 * Math.cos(angle), y: 50 + 38 * Math.sin(angle) };
  });

  return (
    <Demo head={ring}>
      <div className="grid flex-1 items-center gap-7 sm:grid-cols-[minmax(0,1fr)_minmax(0,13rem)] lg:grid-cols-1 xl:grid-cols-[minmax(0,1fr)_minmax(0,13rem)]">
        <div className={styles.ring}>
          <svg aria-hidden="true" viewBox="0 0 100 100" className={styles.spokes}>
            {spots.map((spot, index) => (
              <line
                key={ring.sources[index]?.label}
                x1={spot.x}
                y1={spot.y}
                x2={50}
                y2={50}
                vectorEffect="non-scaling-stroke"
                className={cx(styles.spoke, index === 0 && styles.spokeOn)}
                style={order(index)}
              />
            ))}
          </svg>
          <ul>
            {ring.sources.map((source, index) => (
              <li
                key={source.label}
                className={cx(styles.source, index === 0 && styles.sourceOn)}
                style={{ ...order(index), left: `${spots[index]?.x}%`, top: `${spots[index]?.y}%` }}
              >
                <Icon name={source.icon} className="size-4" />
                <span className={styles.sourceLabel}>{source.label}</span>
              </li>
            ))}
          </ul>
          <span aria-hidden="true" className={styles.hub}>
            <LogoMark surface="dark" className="size-7" />
          </span>
        </div>

        <div>
          <div className="rounded-card border border-line bg-panel p-4">
            <p className="flex items-center gap-2 font-mono text-micro text-brand uppercase">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-brand animate-pulse-dot" />
              {labels.reading}
            </p>
            <p className="mt-2.5 truncate font-mono text-small font-medium">{ring.now.title}</p>
            <p className="mt-1 text-caption text-muted">{ring.now.detail}</p>
            <ul className="mt-3.5 flex flex-wrap gap-1.5">
              {ring.now.chips.map((chip) => (
                <li key={chip}>
                  <Chip mono className="min-h-6 bg-paper px-2.5 text-micro">
                    {chip}
                  </Chip>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-5 font-mono text-micro text-muted uppercase">{labels.worksWith}</p>
          <ul className="mt-2.5 flex flex-wrap gap-1.5">
            {ring.kinds.map((kind) => (
              <li key={kind}>
                <Chip className="min-h-7 px-2.5 text-caption">{kind}</Chip>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Demo>
  );
}

function ToolsDemo({ tools, className }: { tools: Watch["tools"]; className?: string }) {
  return (
    <Demo head={tools} className={className}>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-6">
        <ul className={styles.tiles}>
          {tools.items.map((tool, index) => (
            <li key={tool.label} className={styles.tile} style={order(index)}>
              <span className={styles.tileIcon}>
                <Icon name={tool.icon} className="size-4" />
              </span>
              {tool.label}
            </li>
          ))}
        </ul>

        <div className={styles.terminal}>
          <div aria-hidden="true" className="mb-3 flex gap-1.5">
            <span className="size-2 rounded-full bg-on-ink-line" />
            <span className="size-2 rounded-full bg-on-ink-line" />
            <span className="size-2 rounded-full bg-on-ink-line" />
          </div>
          <ol>
            {tools.calls.map((call, index) => {
              const open = call.indexOf("(");
              const name = open > 0 ? call.slice(0, open) : call;
              const rest = open > 0 ? call.slice(open) : "";
              return (
                <li key={call} className={styles.call} style={order(index)}>
                  <span aria-hidden="true" className="me-2 text-on-ink-line">
                    ›
                  </span>
                  <span className="text-brand-bright">{name}</span>
                  {rest}
                </li>
              );
            })}
          </ol>
          <span aria-hidden="true" className="mt-1 inline-block h-4 w-2 translate-y-0.5 bg-brand-bright animate-blink" />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-5">
        <span className="me-1 font-mono text-micro text-muted uppercase">{labels.runsOn}</span>
        {tools.models.map((model) => (
          <Chip key={model} mono className="min-h-7 px-2.5">
            {model}
          </Chip>
        ))}
      </div>
    </Demo>
  );
}
