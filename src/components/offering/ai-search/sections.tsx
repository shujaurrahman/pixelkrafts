import type { CSSProperties } from "react";
import { AiEngineMark } from "@/components/brand/ai-engines";
import { PlayGate } from "@/components/motion/play-gate";
import { Reveal } from "@/components/motion/reveal";
import { Tick } from "@/components/offering/screens/kit";
import { ProblemCards } from "@/components/offering/service/parts";
import { Checklist } from "@/components/sections/checklist";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { Illustrative } from "@/components/ui/illustrative";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { snapCardSm, snapRowSm } from "@/components/ui/snap-row";
import { TextLink } from "@/components/ui/text-link";
import { ctas } from "@/content/global";
import { offeringHref, offerings } from "@/content/offerings";
import { aiSearchStory, type Service } from "@/content/services";
import { cx } from "@/lib/cx";
import styles from "./ai-search.module.css";

const story = aiSearchStory;
const engines = story.hero.engines;
const vars = (values: Record<string, string | number>) => values as CSSProperties;

/* ---------- What changed: a page of links, then one answer ---------- */

export function Shift({ problem }: { problem: Service["problem"] }) {
  const { shift } = story;
  return (
    <Section id="shift" tone="tint" aria-labelledby="shift-heading">
      <Container>
        <SectionHeader id="shift-heading" eyebrow={shift.eyebrow} title={shift.heading} accent={shift.accent} lede={shift.lede} />
        <PlayGate className="grid items-stretch gap-4 lg:grid-cols-[minmax(0,1fr)_5rem_minmax(0,1fr)] lg:gap-0">
          <figure className="flex flex-col rounded-panel border border-line bg-paper p-4 sm:p-6">
            <figcaption className="font-mono text-micro text-slate uppercase">{shift.then.label}</figcaption>
            <div aria-hidden="true" className="mt-3 flex items-center gap-2.5 rounded-pill border border-line px-4 py-2.5 text-small sm:mt-4">
              <Icon name="search" className="size-4 text-slate" />
              {shift.then.query}
            </div>
            {/* On phones the page of links shows five rows, not six: "you" in fourth place still reads. */}
            <ol className="mt-3 grid gap-1.5 sm:mt-4 sm:gap-2.5">
              {[0, 1, 2, 3, 4, 5].map((index) => {
                const you = index === shift.then.you - 1;
                return (
                  <li
                    key={index}
                    className={cx(
                      "flex items-center gap-3 rounded-card px-3 py-1.5 sm:py-2",
                      you ? "bg-brand-soft ring-1 ring-brand/25" : "bg-panel",
                      index === 5 && "max-sm:hidden",
                    )}
                  >
                    <span aria-hidden="true" className="w-4 font-mono text-micro text-faint tabular-nums">
                      {index + 1}
                    </span>
                    <span aria-hidden="true" className={cx("size-5 flex-none rounded-sm", you ? "bg-brand/30" : "bg-line")} />
                    <span className="grid flex-1 gap-1.5">
                      {you ? (
                        <span className="text-small font-medium text-brand">{shift.then.youLabel}</span>
                      ) : (
                        <span aria-hidden="true" className="h-2 rounded-xs bg-line" style={{ width: `${[72, 58, 66, 0, 52, 61][index]}%` }} />
                      )}
                      <span aria-hidden="true" className="h-1.5 w-1/3 rounded-xs bg-line-soft" />
                    </span>
                  </li>
                );
              })}
            </ol>
            <p className="mt-auto pt-4 text-small text-copy sm:pt-5">{shift.then.note}</p>
          </figure>

          <div aria-hidden="true" className="flex items-center justify-center py-1 lg:py-0">
            <span className={cx(styles.flowArrowY, "h-6 sm:h-10 lg:hidden")} />
            <span className={cx(styles.flowArrow, "hidden h-0.5 w-12 lg:block")} />
            <Icon name="arrow" className="hidden size-4 -translate-x-1 text-brand lg:block" />
          </div>

          <figure className="flex flex-col rounded-panel border border-line bg-paper p-4 sm:p-6">
            <figcaption className="font-mono text-micro text-slate uppercase">{shift.now.label}</figcaption>
            <p className="mt-4 ml-auto max-w-[85%] rounded-panel rounded-br-xs bg-ink px-4 py-2.5 text-small text-paper">
              {shift.now.question}
            </p>
            <div className="mt-4 flex gap-3">
              <span aria-hidden="true" className="grid size-8 flex-none place-items-center rounded-full bg-brand-soft text-brand">
                <Icon name="spark" className="size-4" />
              </span>
              <div className="min-w-0 flex-1 rounded-panel rounded-tl-xs border border-line p-4">
                <p className="text-small text-copy">{shift.now.answer.lead}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {shift.now.answer.names.map((name) => (
                    <li key={name} className="rounded-sm bg-panel-2 px-2.5 py-1 text-caption font-medium">
                      {name}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 inline-flex rounded-sm border border-dashed border-line-strong px-2.5 py-1 text-caption text-faint">
                  <span className={styles.strike}>{shift.now.missing}</span>
                </p>
              </div>
            </div>
            <p className="mt-auto pt-4 text-small font-medium text-ink sm:pt-5">{shift.now.note}</p>
          </figure>
        </PlayGate>
        <Illustrative className="mt-4 block" />

        <h3 id="shift-problem-heading" className="mt-12 mb-6 text-heading text-balance sm:mt-20 sm:mb-8">
          {problem.heading}
        </h3>
        <ProblemCards items={problem.items} labelledBy="shift-problem-heading" />
      </Container>
    </Section>
  );
}

/* ---------- SEO, AEO and GEO in plain words ---------- */

function TermArt({ term }: { term: string }) {
  if (term === "SEO") {
    return (
      <div className="grid gap-1.5">
        {[64, 78, 52].map((width, index) => (
          <span key={width} className={cx("flex items-center gap-2 rounded-xs px-2 py-1.5", index === 0 ? "bg-paper ring-1 ring-brand/30" : "bg-paper/60")}>
            <span className="font-mono text-micro text-faint">{index + 1}</span>
            <span className={cx("h-1.5 rounded-xs", index === 0 ? "bg-brand" : "bg-line-strong")} style={{ width: `${width}%` }} />
          </span>
        ))}
      </div>
    );
  }
  if (term === "AEO") {
    return (
      <div className="grid gap-2">
        <span className="ml-auto h-5 w-2/3 rounded-sm rounded-br-xs bg-ink" />
        <span className="flex items-center gap-2 rounded-sm rounded-tl-xs bg-paper px-2 py-1.5 ring-1 ring-brand/30">
          <Icon name="spark" className="size-3.5 flex-none text-brand" />
          <span className="h-1.5 w-3/4 rounded-xs bg-brand" />
        </span>
      </div>
    );
  }
  return (
    <div className="rounded-sm bg-paper p-2.5">
      <span className="block h-1.5 w-full rounded-xs bg-line-strong" />
      <span className="mt-1.5 flex items-center gap-1.5">
        <span className="h-1.5 w-1/4 rounded-xs bg-line-strong" />
        <span className="h-2.5 w-1/3 rounded-xs bg-brand-soft ring-1 ring-brand/40" />
        <span className="h-1.5 w-1/5 rounded-xs bg-line-strong" />
      </span>
      <span className="mt-2 flex gap-1">
        {[1, 2, 3].map((n) => (
          <span key={n} className="grid size-3.5 place-items-center rounded-xs bg-panel-2 font-mono text-[8px] text-slate">
            {n}
          </span>
        ))}
      </span>
    </div>
  );
}

export function Terms({ plain }: { plain: Service["plain"] }) {
  const { terms } = story;
  return (
    <Section id="aeo-geo" aria-labelledby="terms-heading">
      <Container>
        <SectionHeader id="terms-heading" eyebrow={terms.eyebrow} title={terms.heading} accent={terms.accent} lede={plain.body} />
        {/* On phones the three terms sit in one row that scrolls sideways, so they read side by side as on desktop. */}
        <Reveal as="ul" stagger={90} rail="sm" className={cx("grid gap-4 md:grid-cols-3", snapRowSm)}>
          {terms.items.map((item) => (
            <li key={item.key} className={cx("flex flex-col rounded-card bg-paper ring-1 ring-line", snapCardSm)}>
              <div aria-hidden="true" className="wash-panel m-2 grid h-24 content-center rounded-sm px-6 sm:h-32">
                <TermArt term={item.key} />
              </div>
              <div className="flex flex-1 flex-col p-5 pt-3 sm:p-7 sm:pt-5">
                <p className="flex items-baseline justify-between gap-3">
                  <span className={cx("font-display text-display", item.key !== "SEO" && "text-brand-vivid")}>{item.key}</span>
                  <span className="text-right font-mono text-micro text-slate uppercase">{item.name}</span>
                </p>
                <h3 className="mt-3 text-title text-balance">{item.goal}</h3>
                <Checklist items={item.needs} className="mt-3 border-b-0 sm:mt-5" />
              </div>
            </li>
          ))}
        </Reveal>
        <p className="mt-6 flex items-center gap-3 text-small text-copy sm:mt-8">
          <Icon name="layers" className="size-5 flex-none text-brand" />
          {terms.note}
        </p>
      </Container>
    </Section>
  );
}

/* ---------- How AI decides whom to name ---------- */

export function Factors() {
  const { factors } = story;
  const { core } = factors;
  return (
    <Section id="how-ai-chooses" tone="ink" aria-labelledby="factors-heading" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="ink-grid absolute inset-0 -z-10 mask-radial-from-20% mask-radial-at-top" />
      <div aria-hidden="true" className="brand-glow absolute bottom-0 left-1/2 -z-10 h-96 w-[48rem] -translate-x-1/2" />
      <Container>
        <SectionHeader id="factors-heading" eyebrow={factors.eyebrow} title={factors.heading} accent={factors.accent} lede={factors.lede} />
        <PlayGate threshold={0.2}>
          {/* On phones the five factors scroll sideways in one row, like the five columns on desktop. */}
          <Reveal as="ul" stagger={80} rail="sm" className={cx("grid gap-3 sm:grid-cols-2 lg:grid-cols-5", snapRowSm)}>
            {factors.items.map((item, index) => (
              <li key={item.title} className={cx("ink-raised flex flex-col p-5", snapCardSm)}>
                <div className="flex items-center justify-between">
                  <Icon name={item.icon} className="size-6 text-brand-bright" />
                  <span aria-hidden="true" className="font-mono text-micro text-on-ink-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 text-title">{item.title}</h3>
                <p className="mt-4 font-mono text-micro text-on-ink-muted uppercase">{factors.lookLabel}</p>
                <p className="mt-1 text-small text-pretty text-copy">{item.looks}</p>
                <p className="mt-auto flex gap-2 border-t border-on-ink-line pt-3 text-small text-paper">
                  <span className="mt-0.5 font-mono text-micro text-brand-bright uppercase">{factors.weLabel}</span>
                  {item.we}
                </p>
              </li>
            ))}
          </Reveal>

          {/* Wires from each card into the one answer: five drops and a bus from 1024px, one stem below. */}
          <div aria-hidden="true" className="hidden lg:block">
            <div className="grid grid-cols-5 gap-3">
              {factors.items.map((item) => (
                <span key={item.title} className={cx(styles.drop, "mx-auto h-8")} />
              ))}
            </div>
            <div className={cx(styles.busWide, "flex")}>
              <span className={cx(styles.bus, styles.busLeft, "flex-1")} />
              <span className={cx(styles.bus, styles.busRight, "flex-1")} />
            </div>
          </div>
          <span aria-hidden="true" className={cx(styles.stem, "mx-auto block h-6 sm:h-10")} />

          <figure className="tone-paper mx-auto max-w-2xl rounded-panel p-5 shadow-float sm:p-7">
            <figcaption className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2 font-mono text-micro text-slate uppercase">
                <Icon name="spark" className="size-4 text-brand" />
                {core.label}
              </span>
              <Illustrative />
            </figcaption>
            <p className="mt-5 text-small text-slate">{core.question}</p>
            <p className="mt-2 text-lede text-pretty">
              {core.lead} <mark className={styles.mark}>{core.name}</mark> {core.rest}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
              <span className="mr-1 font-mono text-micro text-slate uppercase">{core.sourcesLabel}</span>
              {core.sources.map((source, index) => (
                <span key={source} className="inline-flex items-center gap-1.5 rounded-sm bg-panel-2 px-2 py-1 text-caption">
                  <span className="font-mono text-micro text-brand">{index + 1}</span>
                  {source}
                </span>
              ))}
            </div>
          </figure>
        </PlayGate>
      </Container>
    </Section>
  );
}

/* ---------- The monthly loop ---------- */

// The four step badges around the ring: top, right, bottom, left.
const nodes = [
  { left: "50%", top: "9.4%" },
  { left: "90.6%", top: "50%" },
  { left: "50%", top: "90.6%" },
  { left: "9.4%", top: "50%" },
] as const;
// Each step lights while the dot passes it, a quarter of the 12-second turn apart.
const delays = ["0s", "-9s", "-6s", "-3s"] as const;

export function Loop({ steps }: { steps: Service["steps"] }) {
  const { loop } = story;
  return (
    <Section id="monthly" aria-labelledby="loop-heading">
      <Container>
        <SectionHeader id="loop-heading" eyebrow={loop.eyebrow} title={steps.heading} lede={steps.lede} />
        <PlayGate className="grid items-center gap-8 sm:gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          {/* The ring is smaller on phones; the four steps beside it carry the words. */}
          <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[15rem] sm:max-w-[24rem]">
            <svg viewBox="0 0 100 100" className="absolute inset-0 size-full">
              <circle cx="50" cy="50" r="40.6" fill="none" stroke="var(--color-line-strong)" strokeWidth="0.4" strokeDasharray="1 1.6" />
              <g className={styles.orbit}>
                <path d="M50 9.4 A40.6 40.6 0 0 1 78.7 21.3" fill="none" stroke="var(--color-brand)" strokeWidth="0.9" strokeLinecap="round" opacity="0.5" />
                <circle cx="78.7" cy="21.3" r="1.7" fill="var(--color-brand)" />
              </g>
            </svg>
            {nodes.map((node, index) => (
              <span
                key={node.top + node.left}
                style={vars({ left: node.left, top: node.top, "--delay": delays[index] })}
                className={cx(
                  styles.loopNode,
                  "absolute grid size-12 -translate-1/2 place-items-center rounded-full border border-brand/30 bg-paper font-mono text-small text-brand shadow-card",
                )}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
            ))}
            <div className="absolute inset-0 grid place-content-center text-center">
              <Icon name="repeat" className="mx-auto size-6 text-brand" />
              <p className="mt-2 font-display max-sm:text-title sm:text-heading">{loop.centre}</p>
            </div>
          </div>

          <div>
            <div className="mb-3 flex gap-4 rounded-card border border-dashed border-line-strong p-4 sm:mb-4 sm:p-5">
              <Icon name="compass" className="size-5 flex-none text-graphite" />
              <p className="text-small text-copy">
                <span className="font-mono text-micro text-ink uppercase">{loop.start.label}</span>
                <span className="mt-1 block">{loop.start.body}</span>
              </p>
            </div>
            {/* Two by two at every width, so the month reads as one square, not a long list. */}
            <ol className="grid grid-cols-2 gap-3">
              {steps.items.map((step, index) => (
                <li
                  key={step.title}
                  style={vars({ "--delay": delays[index] })}
                  className={cx(styles.loopStep, "rounded-card border border-line bg-paper p-4 sm:p-6")}
                >
                  <p className="font-mono text-micro text-brand uppercase">{step.when}</p>
                  <h3 className="mt-2 text-balance max-sm:text-[1.0625rem] max-sm:leading-snug sm:mt-3 sm:text-title">{step.title}</h3>
                  <p className="mt-1.5 text-pretty text-copy max-sm:text-caption sm:text-small">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </PlayGate>
      </Container>
    </Section>
  );
}

/* ---------- The monthly report ---------- */

function Badge({ n }: { n: number }) {
  return (
    <span aria-hidden="true" className="grid size-5 flex-none place-items-center rounded-full bg-ink font-mono text-[10px] text-paper">
      {n}
    </span>
  );
}

export function Report() {
  const { report, tracker } = story;
  const label = (id: string) => engines.find((engine) => engine.id === id)?.label ?? id;
  const product = offerings.find((offering) => offering.slug === "ai-visibility");
  const most = Math.max(...report.instead.map((item) => item.count));

  return (
    <Section id="report" tone="tint" aria-labelledby="report-heading">
      <Container>
        <SectionHeader id="report-heading" eyebrow={report.eyebrow} title={report.heading} accent={report.accent} lede={report.lede} />
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-start lg:gap-12">
          <PlayGate threshold={0.25}>
            <figure>
              <div className="overflow-hidden rounded-panel border border-line bg-paper shadow-card">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-panel px-4 py-3 sm:px-5">
                  <p className="text-small font-medium">{report.title}</p>
                  <span className="rounded-pill border border-line bg-paper px-2.5 py-0.5 font-mono text-micro text-slate uppercase">
                    {report.period}
                  </span>
                </div>
                <div className="grid gap-px bg-line sm:grid-cols-2">
                  <div className="bg-paper p-4 sm:p-5">
                    <p className="flex items-center gap-2 font-mono text-micro text-slate uppercase">
                      <Badge n={1} />
                      {report.namedLabel}
                    </p>
                    <ul className="mt-4 grid gap-2.5">
                      {report.engines.map((engine, index) => (
                        <li key={engine.id} className="flex items-center gap-3 text-small">
                          <span className="flex w-28 flex-none items-center gap-2">
                            <AiEngineMark id={engine.id} className="text-base" />
                            {label(engine.id)}
                          </span>
                          <span className="h-2 flex-1 overflow-hidden rounded-xs bg-panel-2">
                            <span
                              className={cx(styles.bar, "block h-full rounded-xs bg-brand")}
                              style={vars({ width: `${(engine.named / report.total) * 100}%`, "--i": index })}
                            />
                          </span>
                          <span className="w-10 text-right font-mono text-caption tabular-nums">
                            {engine.named}/{report.total}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-paper p-4 sm:p-5">
                    <p className="flex items-center gap-2 font-mono text-micro text-slate uppercase">
                      <Badge n={3} />
                      {report.insteadLabel}
                    </p>
                    <ul className="mt-4 grid gap-2.5">
                      {report.instead.map((item, index) => (
                        <li key={item.name} className="grid gap-1 text-small">
                          <span className="flex justify-between">
                            {item.name}
                            <span className="font-mono text-caption text-slate tabular-nums">{item.count}</span>
                          </span>
                          <span className="h-1.5 overflow-hidden rounded-xs bg-panel-2">
                            <span
                              className={cx(styles.bar, "block h-full rounded-xs bg-line-strong")}
                              style={vars({ width: `${(item.count / most) * 100}%`, "--i": index + 5 })}
                            />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="overflow-x-auto bg-paper p-4 sm:col-span-2 sm:p-5">
                    <table className="w-full min-w-[20rem] text-small">
                      <caption className="mb-3 flex items-center gap-2 text-left font-mono text-micro text-slate uppercase">
                        <Badge n={2} />
                        {report.questionsLabel}
                      </caption>
                      <thead>
                        <tr className="border-b border-line">
                          <th scope="col" className="sr-only">
                            Question
                          </th>
                          {report.engines.map((engine) => (
                            <th key={engine.id} scope="col" className="w-9 pb-2 text-center sm:w-12">
                              <AiEngineMark id={engine.id} title={label(engine.id)} className="mx-auto text-base text-slate" />
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {report.questions.map((row) => (
                          <tr key={row.q} className="border-b border-line-soft last:border-b-0">
                            <th scope="row" className="py-2.5 pr-3 text-left font-normal text-pretty">
                              {row.q}
                            </th>
                            {row.named.map((yes, index) => (
                              <td key={report.engines[index]?.id ?? index} className="text-center">
                                {yes ? (
                                  <Icon name="check" stroke={2.5} className="mx-auto size-4 text-brand" />
                                ) : (
                                  <span aria-hidden="true" className="text-faint">
                                    –
                                  </span>
                                )}
                                <span className="sr-only">{yes ? "Named" : "Not named"}</span>
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="grid gap-5 bg-paper p-4 sm:col-span-2 sm:grid-cols-2 sm:p-5">
                    <div>
                      <p className="flex items-center gap-2 font-mono text-micro text-slate uppercase">
                        <Badge n={4} />
                        {report.doneLabel}
                      </p>
                      <ul className="mt-3 grid gap-2">
                        {report.done.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-small">
                            <Tick className="mt-px size-4" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-mono text-micro text-slate uppercase sm:mt-0.5">{report.nextLabel}</p>
                      <ul className="mt-3 grid gap-2">
                        {report.next.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-small text-copy">
                            <span aria-hidden="true" className="mt-0.5 size-4 flex-none rounded-full border border-dashed border-line-strong" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <figcaption className="mt-3 font-mono text-micro text-muted uppercase">{report.caption}</figcaption>
            </figure>
          </PlayGate>

          {/* On phones the four notes on the report scroll sideways in one row under it. */}
          <Reveal as="ol" stagger={90} rail="sm" className={cx("grid gap-6", snapRowSm)}>
            {report.callouts.map((callout, index) => (
              <li key={callout.title} className={cx("flex gap-4 border-t border-line pt-5", snapCardSm)}>
                <span className="grid size-7 flex-none place-items-center rounded-full bg-ink font-mono text-caption text-paper">{index + 1}</span>
                <div>
                  <h3 className="text-title">{callout.title}</h3>
                  <p className="mt-1 text-small text-pretty text-copy">{callout.body}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>

        {product ? (
          <div className="mt-10 rounded-panel border border-line bg-paper p-5 sm:mt-16 sm:p-8">
            <Eyebrow className="mb-4">{tracker.eyebrow}</Eyebrow>
            <h3 className="text-heading">{tracker.heading}</h3>
            <div className="mt-5 grid gap-3 sm:mt-6 sm:gap-4 md:grid-cols-2">
              <div className="rounded-card bg-brand-soft/60 p-4 ring-1 ring-brand/20 sm:p-5">
                <p className="font-mono text-micro text-brand uppercase">{tracker.service.label}</p>
                <p className="mt-2 text-small text-pretty">{tracker.service.body}</p>
              </div>
              <div className="flex flex-col rounded-card bg-panel p-4 ring-1 ring-line sm:p-5">
                <p className="font-mono text-micro text-slate uppercase">{tracker.product.label}</p>
                <p className="mt-2 text-small text-pretty">
                  <span className="font-medium">{product.name}.</span> {product.short}
                </p>
                <TextLink href={offeringHref(product)} className="mt-auto self-start pt-2 text-small">
                  {`See ${product.name}`}
                </TextLink>
              </div>
            </div>
          </div>
        ) : null}
      </Container>
    </Section>
  );
}

/* ---------- Honest limits ---------- */

export function Limits() {
  const { limits } = story;
  const words = limits.line.split(" ");
  return (
    <Section id="limits" aria-labelledby="limits-heading">
      <Container>
        <SectionHeader id="limits-heading" eyebrow={limits.eyebrow} title={limits.heading} accent={limits.accent} lede={limits.lede} />
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-card bg-paper p-5 ring-1 ring-brand/25 sm:p-8">
            <h3 className="font-mono text-micro text-brand uppercase">{limits.promise.label}</h3>
            <ul className="mt-4 grid gap-2.5 sm:mt-5 sm:gap-3.5">
              {limits.promise.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base">
                  <Tick className="mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-card bg-panel-2 p-5 sm:p-8">
            <h3 className="font-mono text-micro text-slate uppercase">{limits.cannot.label}</h3>
            <ul className="mt-4 grid gap-2.5 sm:mt-5 sm:gap-3.5">
              {limits.cannot.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-copy">
                  <span className="mt-0.5 grid size-5 flex-none place-items-center rounded-full border border-line-strong text-slate">
                    <Icon name="close" stroke={2.5} className="size-3" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="tone-ink relative isolate mt-4 overflow-hidden rounded-panel px-5 py-9 sm:px-12 sm:py-16">
          <div aria-hidden="true" className="brand-glow absolute -top-24 -right-24 -z-10 size-96" />
          <p className={cx(styles.line, "max-w-[30em] font-display text-heading text-balance")}>
            {words.map((word, index) => (
              <span key={`${word}-${index}`} className={styles.word} style={vars({ "--i": index, "--n": words.length })}>
                {word}{" "}
              </span>
            ))}
          </p>
        </div>
      </Container>
    </Section>
  );
}

/* ---------- On our own site first ---------- */

export function Ourselves() {
  const { ourselves } = story;
  return (
    <Section id="our-site" tone="tint" aria-labelledby="ourselves-heading">
      <Container className="grid gap-12 max-sm:gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <SectionHeader id="ourselves-heading" eyebrow={ourselves.eyebrow} title={ourselves.heading} lede={ourselves.lede} className="mb-8" />
          <Checklist items={ourselves.points} />
          {/* A plain link: llms.txt is a file, not a page route. */}
          <a
            href="/llms.txt"
            className="group/link mt-6 inline-flex min-h-hit items-center gap-1.5 font-medium transition-[color] duration-(--duration-fast) ease-out hover:text-accent"
          >
            <span className="sweep">{ourselves.link}</span>
            <Icon name="arrow-up-right" className="size-4" />
          </a>
        </div>
        <figure>
          <div className="tone-ink overflow-hidden rounded-panel shadow-float">
            <div className="flex h-10 items-center gap-1.5 border-b border-on-ink-line-soft bg-white/3 px-4">
              <i aria-hidden="true" className="size-2.5 rounded-full bg-white/12" />
              <i aria-hidden="true" className="size-2.5 rounded-full bg-white/12" />
              <i aria-hidden="true" className="size-2.5 rounded-full bg-white/12" />
              <span className="ml-3 font-mono text-caption text-on-ink-muted">{ourselves.file}</span>
            </div>
            <div className={cx(styles.file, "grid gap-1 px-5 py-5 font-mono text-caption leading-7 sm:px-6")}>
              {ourselves.lines.map((line, index) => {
                const heading = line.startsWith("#");
                return (
                  <p key={line} className={cx(heading ? "text-brand-bright" : "text-on-ink-muted", index === 0 && "text-small font-medium text-paper")}>
                    {line}
                    {index > 0 && index < ourselves.lines.length - 1 ? (
                      <span aria-hidden="true" className="block text-on-ink-muted opacity-50">
                        ⋯
                      </span>
                    ) : null}
                  </p>
                );
              })}
            </div>
          </div>
          <figcaption className="mt-3 font-mono text-micro text-muted uppercase">{ourselves.excerpt}</figcaption>
        </figure>
      </Container>
    </Section>
  );
}

/* ---------- Closing ---------- */

export function Closing() {
  const { cta, hero } = story;
  return (
    <section id="visibility-check" aria-labelledby="closing-heading" className="tone-ink relative isolate overflow-hidden py-section">
      <div aria-hidden="true" className="ink-grid absolute inset-0 -z-10 mask-radial-from-10% mask-radial-at-center" />
      <div aria-hidden="true" className="brand-glow absolute top-1/2 left-1/2 -z-10 h-[28rem] w-[44rem] -translate-1/2" />
      <Container className="text-center">
        <ul aria-label={hero.checks} className="flex flex-wrap justify-center gap-6 text-2xl text-on-ink-muted">
          {engines.map((engine) => (
            <li key={engine.id}>
              <AiEngineMark id={engine.id} title={engine.label} />
            </li>
          ))}
        </ul>
        <h2 id="closing-heading" className="mx-auto mt-10 max-w-[18em] text-display text-balance">
          {cta.heading}
        </h2>
        <p className="mx-auto mt-5 max-w-[34em] text-lede text-pretty text-copy">{cta.lede}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href={hero.cta.href}>{hero.cta.label}</ButtonLink>
          <ButtonLink href={ctas.call.href} variant="secondary">
            {ctas.call.label}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
