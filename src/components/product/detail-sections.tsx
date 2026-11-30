import { AiEngineMark, aiEngines } from "@/components/brand/ai-engines";
import { PlayGate } from "@/components/motion/play-gate";
import { Reveal } from "@/components/motion/reveal";
import { HandoverTree } from "@/components/sections/handover-tree";
import { ArrowSwap } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Illustrative } from "@/components/ui/illustrative";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { SmartLink } from "@/components/ui/smart-link";
import { TextLink } from "@/components/ui/text-link";
import { offeringHref } from "@/content/offerings";
import { products } from "@/content/products";
import type { Mark, ProductPage } from "@/content/products/detail-types";
import { productStory } from "@/content/products/story-shared";
import { industries } from "@/content/industries";
import { allSolutions } from "@/content/solutions";
import type { Href } from "@/content/types";
import { cx } from "@/lib/cx";
import { BlockArt } from "./block-art";
import { HowSteps } from "./how-steps";
import { Rail } from "./rail";
import { railItem, railList } from "./rail-classes";
import { ToneText } from "./tone-heading";
import styles from "./view.module.css";

// Industries with a page of their own; teams open their card on /industries.
const industryPages = new Set<string>(industries.map(({ slug }) => slug));

type Props = { product: ProductPage };

/** The three problems, each over a mark of the state it leaves you in. */
export function ProblemSection({ product }: Props) {
  const { problem, detail } = product;
  return (
    <Section id="problem" tone="tint" aria-labelledby="problem-heading">
      <Container>
        <SectionHeader id="problem-heading" eyebrow={productStory.problem.eyebrow} title={problem.heading} lede={problem.lede} />
        {/* On a phone the problems sit side by side in a row that scrolls, so
            all three take the height of one. */}
        <PlayGate>
          <Rail label={productStory.problem.eyebrow}>
            <ol className={cx("grid gap-4 md:grid-cols-3", railList)}>
              {problem.items.map((item, index) => {
                const mark = detail.problem[index];
                return (
                  <Reveal as="li" key={item.title} delay={index * 80} className={cx("overflow-hidden rounded-panel border border-line bg-paper", railItem)}>
                    <div aria-hidden="true" className="dot-grid relative grid h-32 place-items-center border-b border-line sm:h-36">
                      <span className="absolute top-4 left-5 font-mono text-micro text-brand tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {mark ? <ProblemMark mark={mark} /> : null}
                    </div>
                    <div className="p-5 sm:p-7">
                      <h3 className="font-display text-title text-balance">{item.title}</h3>
                      <p className="mt-2 text-small text-pretty text-copy">{item.body}</p>
                    </div>
                  </Reveal>
                );
              })}
            </ol>
          </Rail>
        </PlayGate>
      </Container>
    </Section>
  );
}

function ProblemMark({ mark }: { mark: Mark }) {
  return (
    <span className="flex flex-col items-center gap-3">
      <span className="relative grid size-14 place-items-center rounded-full bg-paper text-ink shadow-card ring-1 ring-line">
        <span className="absolute -inset-2 rounded-full border border-dashed border-line-strong animate-spin-slow" />
        <Icon name={mark.icon} className="size-6" />
        <span className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-ink text-paper ring-2 ring-paper">
          <Icon name="close" className="size-3" stroke={2.5} />
        </span>
      </span>
      <span className="rounded-pill border border-line bg-paper px-3 py-1 text-micro text-slate shadow-card">{mark.label}</span>
    </span>
  );
}

/** How it works: the steps that light up in turn. */
export function HowSection({ product }: Props) {
  return (
    <Section id="how" aria-labelledby="how-it-works-heading">
      <Container>
        <SectionHeader id="how-it-works-heading" eyebrow={productStory.how.eyebrow} title={<ToneText runs={productStory.how.heading} />} />
        <PlayGate threshold={0.3}>
          <HowSteps steps={product.detail.how} />
        </PlayGate>
      </Container>
    </Section>
  );
}

/** The six building blocks, each over its own small moving picture. */
export function BlocksSection({ product }: Props) {
  const { ships, story } = product;
  return (
    <Section id="blocks" tone="tint" aria-labelledby="blocks-heading">
      <Container>
        <SectionHeader
          id="blocks-heading"
          eyebrow={productStory.blocks.eyebrow}
          title={<ToneText runs={story.blocks.heading} />}
          lede={story.blocks.lede}
        />
        {/* On a phone the six blocks run in a row that scrolls, each with its
            icon beside its title, so the row is one card tall. */}
        <PlayGate threshold={0.15}>
          <Rail label={productStory.blocks.eyebrow}>
            <ul className={cx("grid gap-4 sm:grid-cols-2 lg:grid-cols-3", railList)}>
              {ships.items.map((item, index) => {
                const visual = story.blocks.visuals[index];
                return (
                  <Reveal as="li" key={item.title} delay={(index % 3) * 80} className={cx("overflow-hidden rounded-panel border border-line bg-paper", railItem)}>
                    {visual ? <BlockArt visual={visual} /> : null}
                    <div className="p-5 sm:p-7">
                      <div className="max-sm:flex max-sm:items-center max-sm:gap-3">
                        <span className="grid size-10 flex-none place-items-center rounded-card bg-brand-soft text-brand">
                          <Icon name={item.icon} className="size-5" />
                        </span>
                        <h3 className="mt-5 font-display text-title text-balance max-sm:mt-0">{item.title}</h3>
                      </div>
                      <p className="mt-2 text-small text-pretty text-copy max-sm:mt-3">{item.body}</p>
                    </div>
                  </Reveal>
                );
              })}
            </ul>
          </Rail>
        </PlayGate>
      </Container>
    </Section>
  );
}

// Five columns from lg: what comes in, the wires, the product, the wires, what goes out.
const flowGrid = "lg:grid-cols-[minmax(0,1fr)_4.5rem_minmax(0,1.15fr)_4.5rem_minmax(0,1fr)]";

/** Where work comes in, what the product does with it and where it goes, as one diagram. */
export function ConnectSection({ product }: Props) {
  const { flow } = product.detail;
  const labels = productStory.connect;
  return (
    <Section id="connect" aria-labelledby="connect-heading">
      <Container>
        <SectionHeader id="connect-heading" eyebrow={labels.eyebrow} title={<ToneText runs={labels.heading} />} lede={flow.lede} />
        <PlayGate threshold={0.25}>
          <div className={cx(styles.screen, "rounded-panel")}>
            <div className="rounded-panel border border-line bg-paper p-4 sm:p-6 lg:p-8">
              <div aria-hidden="true" className={cx("mb-4 hidden font-mono text-micro text-slate uppercase lg:grid", flowGrid)}>
                <span>{labels.in}</span>
                <span />
                <span />
                <span />
                <span>{labels.out}</span>
              </div>
              <div className={cx("grid gap-3 lg:gap-0", flowGrid)}>
                <MarkColumn label={labels.in} marks={flow.inputs} />
                <Wires count={flow.inputs.length} />
                <Core product={product} />
                <Wires count={flow.outputs.length} out />
                <MarkColumn label={labels.out} marks={flow.outputs} lit />
              </div>
            </div>
          </div>
        </PlayGate>
        {product.worksWith?.length ? (
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="me-2 font-mono text-micro text-muted uppercase">{productStory.watch.worksWith}</span>
            {product.worksWith.map((tool) => (
              <span key={tool} className="rounded-pill border border-line bg-paper px-3 py-1 text-caption text-ink">
                {tool}
              </span>
            ))}
          </div>
        ) : null}
      </Container>
    </Section>
  );
}

function MarkColumn({ label, marks, lit = false }: { label: string; marks: readonly Mark[]; lit?: boolean }) {
  return (
    <div>
      <p className="mb-3 font-mono text-micro text-slate uppercase lg:hidden">{label}</p>
      <ul className="grid grid-cols-2 gap-2 lg:h-full lg:grid-cols-1 lg:gap-0">
        {marks.map((mark) => (
          <li key={mark.label} className="flex lg:items-center lg:py-1.5">
            <span className="flex w-full items-center gap-3 rounded-card border border-line bg-paper px-3 py-2.5 text-caption font-medium text-ink shadow-card sm:text-small">
              <span className={cx("grid size-8 flex-none place-items-center rounded-sm", lit ? "bg-brand text-paper" : "bg-brand-soft text-brand")}>
                <Icon name={mark.icon} className="size-4" />
              </span>
              <span className="min-w-0 text-pretty">{mark.label}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Dashed wires from each item to the product, flowing while the diagram plays. */
function Wires({ count, out = false }: { count: number; out?: boolean }) {
  return (
    <div aria-hidden="true" className="relative flex justify-center lg:block">
      <svg viewBox="0 0 12 36" className="h-9 w-3 text-brand lg:hidden">
        <path d="M6 2 V28" fill="none" stroke="currentColor" strokeWidth={1.6} strokeDasharray="3 4" className="animate-dash" />
        <path d="M2 26 L6 32 L10 26" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 hidden size-full text-brand lg:block">
        {Array.from({ length: count }, (_, index) => {
          const y = ((index + 0.5) / count) * 100;
          const d = out ? `M0 50 C50 50, 50 ${y}, 100 ${y}` : `M0 ${y} C50 ${y}, 50 50, 100 50`;
          return (
            <path
              key={index}
              d={d}
              fill="none"
              stroke="currentColor"
              strokeOpacity={0.55}
              strokeWidth={1.4}
              strokeDasharray="3 4"
              vectorEffect="non-scaling-stroke"
              className="animate-dash"
            />
          );
        })}
      </svg>
    </div>
  );
}

function Core({ product }: Props) {
  const { engines } = product.detail.flow;
  return (
    <div className="flex items-center lg:px-1">
      <div className="tone-ink relative w-full overflow-hidden rounded-panel bg-ink px-5 py-6 text-center text-paper shadow-float">
        <div aria-hidden="true" className="absolute -top-16 left-1/2 size-40 -translate-x-1/2 rounded-full bg-brand/35 blur-3xl" />
        <span className="relative mx-auto grid size-14 place-items-center rounded-panel bg-brand text-paper">
          <span aria-hidden="true" className="absolute inset-0 rounded-panel border border-brand-vivid opacity-0 animate-ring" />
          <Icon name={product.icon} className="size-6" />
        </span>
        <p className="relative mt-4 font-display text-title">{product.name}</p>
        <p className="relative mt-1 text-caption text-muted">{product.descriptor}</p>
        {engines?.length ? (
          <div className="relative mt-5 border-t border-on-ink-line-soft pt-4">
            <p className="font-mono text-micro text-muted uppercase">{productStory.connect.asks}</p>
            <ul className="mt-3 flex flex-wrap justify-center gap-1.5">
              {engines.map((id) => {
                const name = aiEngines.find((engine) => engine.id === id)?.name ?? id;
                return (
                  <li key={id} title={name} className="grid size-9 place-items-center rounded-sm bg-white/8 ring-1 ring-on-ink-line-soft">
                    <AiEngineMark id={id} className="size-4 text-paper" title={name} />
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </div>
    </div>
  );
}

/** The kind of report it gives, filled with sample data and marked as such. */
export function ReportSection({ product }: Props) {
  const { report } = product.detail;
  const percent = report.bars.items.every((item) => item.text.endsWith("%"));
  const top = Math.max(...report.bars.items.map((item) => item.value));
  return (
    <Section id="report" aria-labelledby="report-heading">
      <Container>
        <SectionHeader id="report-heading" eyebrow={productStory.report.eyebrow} title={<ToneText runs={report.heading} />} lede={report.lede} />
        <PlayGate threshold={0.25}>
          <figure className={styles.screen}>
            <div className="overflow-hidden rounded-panel border border-line bg-paper shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-panel px-4 py-3 sm:px-6">
                <p className="flex min-w-0 items-center gap-3">
                  <span className="grid size-8 flex-none place-items-center rounded-card bg-brand text-paper">
                    <Icon name={product.icon} className="size-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-small font-medium text-ink">{report.title}</span>
                    <span className="block truncate text-micro text-slate">{report.period}</span>
                  </span>
                </p>
                <Illustrative />
              </div>
              <div className="grid gap-4 p-4 sm:p-6">
                <dl className="grid grid-cols-3 gap-2 sm:gap-3">
                  {report.stats.map((stat, index) => (
                    <div key={stat.label} className="flex flex-col rounded-card border border-line px-2.5 py-2.5 sm:px-4 sm:py-3.5">
                      <dt className="font-mono text-[0.625rem] leading-tight text-slate uppercase sm:text-micro">{stat.label}</dt>
                      <dd className={cx("mt-auto pt-2 font-display text-[1.375rem] leading-none tabular-nums sm:text-heading", index === 0 ? "text-brand" : "text-ink")}>
                        {stat.value}
                      </dd>
                      <dd className="mt-1.5 hidden text-caption text-copy sm:block">{stat.note}</dd>
                    </div>
                  ))}
                </dl>
                <div className="grid gap-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
                  <div className="rounded-card border border-line p-4 sm:p-5">
                    <p className="font-mono text-micro text-slate uppercase">{report.bars.label}</p>
                    <ul className="mt-4 grid gap-3">
                      {report.bars.items.map((item, index) => (
                        <li key={item.label} className="grid grid-cols-[minmax(0,7.5rem)_1fr_2.75rem] items-center gap-3 text-caption sm:grid-cols-[minmax(0,10rem)_1fr_3rem]">
                          <span className={cx("truncate", item.you ? "font-medium text-ink" : "text-copy")}>{item.label}</span>
                          <span className="h-2.5 overflow-hidden rounded-pill bg-panel-2">
                            <span
                              className={cx(styles.grow, "block h-full origin-left rounded-pill", item.you || (!report.bars.items.some((b) => b.you) && index === 0) ? "bg-brand" : "bg-line-strong")}
                              style={{ width: `${percent ? item.value : (item.value / top) * 100}%`, animationDelay: `${index * 120}ms` }}
                            />
                          </span>
                          <span className="text-right font-mono text-micro text-slate tabular-nums">{item.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-card border border-line p-4 sm:p-5">
                    <p className="font-mono text-micro text-slate uppercase">{report.next.label}</p>
                    <ul className="mt-3 divide-y divide-line">
                      {report.next.items.map((item, index) => (
                        <li key={item} className="flex items-center gap-3 py-2.5 text-caption text-ink">
                          <span className={cx("grid size-5 flex-none place-items-center rounded-full", index === 0 ? "bg-brand text-paper" : "border border-line-strong")}>
                            {index === 0 ? <Icon name="arrow" className="size-3" stroke={2.5} /> : null}
                          </span>
                          <span className="min-w-0 flex-1">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <figcaption className="mt-3 font-mono text-micro text-muted uppercase">{productStory.report.sample} · {productStory.watch.note}</figcaption>
          </figure>
        </PlayGate>
      </Container>
    </Section>
  );
}

/** The industries and teams it suits, each linking to that solution. */
export function IndustriesSection({ product }: Props) {
  const items = product.detail.industries
    .map((item) => ({ ...item, solution: allSolutions.find((solution) => solution.id === item.id) }))
    .filter((item) => item.solution !== undefined);
  const labels = productStory.industries;
  return (
    <Section id="industries" tone="tint" aria-labelledby="industries-heading">
      <Container>
        <SectionHeader id="industries-heading" eyebrow={labels.eyebrow} title={<ToneText runs={labels.heading} />} />
        {/* A row that scrolls on a phone; each card is a link, so the keyboard reaches every one. */}
        <Rail label={labels.eyebrow}>
          <Reveal as="ul" stagger={80} className={cx("grid gap-4 sm:grid-cols-2", items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3", railList)}>
            {items.map(({ id, body, solution }) => (
              <li key={id} className={railItem}>
                <SmartLink
                  href={(industryPages.has(id) ? `/industries/${id}` : `/industries#${id}`) as Href}
                  className="group group/link flex h-full flex-col rounded-panel border border-line bg-paper p-5 transition-[border-color,translate,box-shadow] duration-(--duration-base) hover:-translate-y-1 hover:border-brand/40 hover:shadow-card focus-visible:border-brand motion-reduce:transition-none sm:p-6"
                >
                  <span className="grid size-11 place-items-center rounded-card bg-brand-soft text-brand transition-colors duration-(--duration-base) group-hover:bg-brand group-hover:text-paper">
                    <Icon name={solution?.icon ?? "building"} className="size-5" />
                  </span>
                  <span className="mt-4 font-display text-title text-balance sm:mt-6">{solution?.label}</span>
                  <span className="mt-2 flex-1 text-small text-pretty text-copy">{body}</span>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-small font-medium text-ink group-hover:text-brand">
                    {labels.link}
                    <ArrowSwap external={false} group="link" />
                  </span>
                </SmartLink>
              </li>
            ))}
          </Reveal>
        </Rail>
      </Container>
    </Section>
  );
}

/** Before and after, for three kinds of people. */
export function ChangesSection({ product }: Props) {
  const { changes } = product.story;
  const labels = productStory.changes;
  return (
    <Section id="changes" aria-labelledby="changes-heading">
      <Container>
        <SectionHeader id="changes-heading" eyebrow={labels.eyebrow} title={<ToneText runs={changes.heading} />} />
        {/* The three before-and-afters sit side by side on a phone too, in a row that scrolls. */}
        <Rail label={labels.eyebrow}>
          <Reveal as="ul" stagger={90} className={cx("grid gap-4 md:grid-cols-3", railList)}>
            {changes.items.map((item) => (
              <li key={item.title} className={cx("flex flex-col rounded-panel border border-line bg-paper p-5 sm:p-7", railItem)}>
                <p className="font-mono text-micro text-brand uppercase">
                  {labels.for} {item.who}
                </p>
                <h3 className="mt-4 font-display text-title text-balance">{item.title}</h3>
                <div className="mt-5 grid gap-2.5">
                  <p className="flex gap-3 rounded-card bg-panel px-3.5 py-3 text-small text-slate">
                    <Icon name="close" className="mt-0.5 size-4 flex-none text-faint" />
                    <span>
                      <span className="sr-only">{labels.before}: </span>
                      {item.before}
                    </span>
                  </p>
                  <p className="flex gap-3 rounded-card bg-brand-soft px-3.5 py-3 text-small text-ink">
                    <Icon name="check" className="mt-0.5 size-4 flex-none text-brand" stroke={2.25} />
                    <span>
                      <span className="sr-only">{labels.after}: </span>
                      {item.after}
                    </span>
                  </p>
                </div>
              </li>
            ))}
          </Reveal>
        </Rail>
      </Container>
    </Section>
  );
}

/** What the client holds at handover, and how they can run it after launch. */
export function HandoverSection({ product }: Props) {
  const { handover } = product.detail;
  const labels = productStory.handover;
  return (
    <Section id="handover" tone="tint" aria-labelledby="handover-heading">
      <Container>
        <SectionHeader id="handover-heading" eyebrow={labels.eyebrow} title={<ToneText runs={labels.heading} />} lede={labels.lede} />
        <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <HandoverTree tree={handover.tree} folder={`${product.slug}/`} id={`${product.slug}-handover`} />
          <div className="grid content-start gap-4">
            <div className="rounded-panel border border-line bg-paper p-5 sm:p-6">
              <p className="font-mono text-micro text-brand uppercase">{labels.accounts}</p>
              <ul className="mt-4 grid gap-3">
                {handover.accounts.map((account) => (
                  <li key={account} className="flex items-center gap-3 text-small text-ink">
                    <span className="grid size-8 flex-none place-items-center rounded-full bg-brand-soft text-brand">
                      <Icon name="key" className="size-4" />
                    </span>
                    {account}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-panel bg-panel p-5 sm:p-6">
              <p className="font-mono text-micro text-slate uppercase">{labels.after}</p>
              <ul className="mt-4 grid gap-4">
                {productStory.runs.items.map((item) => (
                  <li key={item.title} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3">
                    <span className="grid size-8 place-items-center rounded-full bg-paper text-brand ring-1 ring-line">
                      <Icon name={productStory.runIcons[item.art]} className="size-4" />
                    </span>
                    <span>
                      <span className="block text-small font-medium text-ink">{item.title}</span>
                      <span className="block text-caption text-pretty text-copy">{item.body}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/** The rest of the product family, after the "explore" band at the foot of Antino's OS pages. */
export function ExploreSection({ product }: Props) {
  const others = products.filter((item) => item.slug !== product.slug);
  const labels = productStory.explore;
  return (
    <Section id="explore" tone="tint" aria-labelledby="explore-heading">
      <Container>
        <SectionHeader
          id="explore-heading"
          eyebrow={labels.eyebrow}
          title={labels.heading}
          action={<TextLink href={labels.all.href}>{labels.all.label}</TextLink>}
        />
        {/* The other products in a row that scrolls on a phone, rather than six cards down the page. */}
        <Rail label={labels.eyebrow}>
          <Reveal as="ul" stagger={70} className={cx("grid gap-3 sm:grid-cols-2 lg:grid-cols-3", railList)}>
            {others.map((item) => (
              <li key={item.slug} className={railItem}>
                <SmartLink
                  href={offeringHref(item)}
                  className="group flex h-full items-start gap-4 rounded-panel border border-line bg-paper p-5 transition-[border-color,translate,box-shadow] duration-(--duration-base) hover:-translate-y-1 hover:border-brand/40 hover:shadow-card focus-visible:border-brand motion-reduce:transition-none"
                >
                  <span className="grid size-11 flex-none place-items-center rounded-card bg-brand-soft text-brand transition-colors duration-(--duration-base) group-hover:bg-brand group-hover:text-paper">
                    <Icon name={item.icon} className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="font-display text-title">{item.name}</span>
                      <Icon name="arrow" className="size-4 flex-none text-faint transition-[translate,color] duration-(--duration-base) group-hover:translate-x-1 group-hover:text-brand motion-reduce:transition-none" />
                    </span>
                    <span className="mt-0.5 block font-mono text-micro text-brand uppercase">{item.descriptor}</span>
                    <span className="mt-2 block text-small text-pretty text-copy">{item.short}</span>
                  </span>
                </SmartLink>
              </li>
            ))}
          </Reveal>
        </Rail>
      </Container>
    </Section>
  );
}
