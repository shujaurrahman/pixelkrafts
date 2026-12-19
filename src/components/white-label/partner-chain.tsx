import { PlayGate } from "@/components/motion/play-gate";
import { Icon } from "@/components/ui/icon";
import type { IconName } from "@/content/types";
import { cx } from "@/lib/cx";
import styles from "./partner-chain.module.css";

type Party = { title: string; note: string };

export type PartnerChain = {
  client: Party;
  agency: Party;
  us: Party;
  /** The word on the wall between the client's side and ours. */
  wall: string;
};

/**
 * Who talks to whom: the client and the agency on the lit side, PixelKrafts
 * behind a dashed wall. Work passes through the agency, never around it.
 */
export function PartnerChain({ client, agency, us, wall }: PartnerChain) {
  return (
    <PlayGate className="relative isolate overflow-hidden rounded-[12px] bg-panel-2 p-5 sm:p-10 lg:px-16 lg:py-20">
      <span aria-hidden="true" className="dot-grid absolute inset-0 -z-10 mask-[radial-gradient(60%_80%_at_50%_50%,#000,transparent)]" />
      <ol className="grid items-center md:grid-cols-[1fr_minmax(3rem,7rem)_1fr_minmax(5rem,10rem)_1fr]">
        <PartyCard {...client} icon="users" />
        <Wire />
        <PartyCard {...agency} icon="building" lead />
        <Wire wall={wall} />
        <PartyCard {...us} icon="code" behind />
      </ol>
    </PlayGate>
  );
}

type PartyCardProps = Party & { icon: IconName; lead?: boolean; behind?: boolean };

function PartyCard({ title, note, icon, lead, behind }: PartyCardProps) {
  return (
    <li
      className={cx(
        "flex items-center gap-4 rounded-[12px] p-5 text-start md:flex-col md:gap-5 md:px-4 md:py-10 md:text-center",
        lead ? "tone-ink shadow-float" : "bg-paper",
        behind ? "border border-dashed border-line-strong bg-transparent" : "shadow-card",
      )}
    >
      <span
        className={cx(
          "grid size-12 flex-none place-items-center rounded-full lg:size-14",
          lead ? "bg-brand text-paper" : "bg-brand-soft text-brand",
        )}
      >
        <Icon name={icon} className="size-5 lg:size-6" />
      </span>
      <span>
        <span className="block font-display text-title">{title}</span>
        <span className="mt-0.5 block text-small text-copy">{note}</span>
      </span>
    </li>
  );
}

/** The line between two parties, with work passing both ways along it. The wall stands across it. */
function Wire({ wall }: { wall?: string }) {
  return (
    <li aria-hidden={wall ? undefined : true} className={cx(styles.wire, "relative h-14 md:h-full md:min-h-40")}>
      <span aria-hidden="true" className={styles.line} />
      <span aria-hidden="true" className={styles.pulse} />
      {wall ? (
        <>
          <span aria-hidden="true" className={styles.wall} />
          <span className="absolute top-1/2 left-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-pill border border-line bg-paper px-3 py-1 text-small font-medium text-ink">
            <Icon name="lock" className="size-3.5 text-brand" />
            {wall}
          </span>
        </>
      ) : null}
    </li>
  );
}
