import type { CSSProperties } from "react";
import { PlayGate } from "@/components/motion/play-gate";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import type { Service } from "@/content/services";
import { serviceLabels } from "@/content/services/labels";
import { cx } from "@/lib/cx";
import styles from "./service.module.css";

type Flow = NonNullable<Service["flow"]>;
type Column = Flow["inputs"];

// On a phone each column's items sit two to a row, so the three boxes stack shorter.
function NodeList({ column }: { column: Column }) {
  return (
    <div className="ink-raised p-4 sm:p-5">
      <h3 className="font-mono text-micro text-on-ink-muted uppercase">{column.label}</h3>
      <ul className="mt-3 grid grid-cols-2 gap-2 sm:mt-4 sm:grid-cols-1">
        {column.items.map((item) => (
          <li key={item.label} className="flex items-center gap-2.5 rounded-sm border border-on-ink-line-soft bg-white/3 px-3 py-2.5 text-caption sm:gap-3 sm:text-small">
            <Icon name={item.icon} className="size-4 flex-none text-brand-bright" />
            {item.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Wire() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center">
      <span className={cx(styles.wireY, "h-6 sm:h-10 lg:hidden")} />
      <span className={cx(styles.wireX, "hidden w-full lg:block")} />
    </div>
  );
}

/** What comes in, what we build or review, and what comes out, drawn as one diagram on ink. */
export function FlowDiagram({ flow }: { flow: Flow }) {
  return (
    <Section id="how-it-fits" tone="ink" aria-labelledby="flow-heading" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="ink-grid absolute inset-0 -z-10 mask-radial-from-20% mask-radial-at-center" />
      <div aria-hidden="true" className="brand-glow absolute top-1/2 left-1/2 -z-10 h-96 w-[40rem] -translate-1/2" />
      <Container>
        <SectionHeader id="flow-heading" eyebrow={serviceLabels.flow} title={flow.heading} lede={flow.lede} />
        <PlayGate
          threshold={0.25}
          className="grid lg:grid-cols-[minmax(0,1fr)_3rem_minmax(0,1.25fr)_3rem_minmax(0,1fr)] lg:items-center"
        >
          <NodeList column={flow.inputs} />
          <Wire />
          <div className={cx(styles.core, "rounded-panel bg-white/5 p-5 sm:p-7")}>
            <p className="flex items-center gap-2 font-mono text-micro text-brand-bright uppercase">
              <span aria-hidden="true" className="signal-dot" />
              {flow.core.label}
            </p>
            <h3 className="mt-3 font-display text-heading">{flow.core.title}</h3>
            <ul className="mt-4 grid grid-cols-2 gap-2 sm:mt-5">
              {flow.core.tiles.map((tile, index) => (
                <li
                  key={tile.label}
                  style={{ "--i": index } as CSSProperties}
                  className={cx(styles.tile, "flex flex-col gap-2 rounded-sm border border-on-ink-line bg-white/3 p-3 text-caption sm:gap-3 sm:text-small")}
                >
                  <Icon name={tile.icon} className="size-5 text-brand-bright" />
                  {tile.label}
                </li>
              ))}
            </ul>
          </div>
          <Wire />
          <NodeList column={flow.outputs} />
        </PlayGate>
      </Container>
    </Section>
  );
}
