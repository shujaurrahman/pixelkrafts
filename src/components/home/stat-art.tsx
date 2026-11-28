import type { CSSProperties } from "react";
import type { StatArtName } from "@/content/home";
import { cx } from "@/lib/cx";
import styles from "./stat-art.module.css";

// A 13 by 9 grid of plus marks, brightest at the centre and fading out in an
// oval, so each drawing sits on a soft field rather than in a box.
const plusMarks = Array.from({ length: 9 }, (_, row) =>
  Array.from({ length: 13 }, (_, col) => {
    const x = 17 + col * 13;
    const y = 8 + row * 13;
    const reach = Math.hypot(x - 95, (y - 60) * 1.46);
    return { d: `M${x - 2.5} ${y}h5M${x} ${y - 2.5}v5`, opacity: Math.max(0.12, 1 - reach / 100).toFixed(2) };
  }),
).flat();

function PlusGrid() {
  return (
    <g opacity={0.45}>
      {plusMarks.map((mark) => (
        <path key={mark.d} className={styles.plus} d={mark.d} opacity={mark.opacity} />
      ))}
    </g>
  );
}

/** A dot that travels along the given path, again and again; round and round when the path is closed. */
function Rider({ path, r = 2.6, loop, style }: { path: string; r?: number; loop?: boolean; style?: CSSProperties }) {
  return (
    <circle
      className={cx(styles.rider, loop && styles.loop)}
      r={r}
      style={{ offsetPath: `path("${path}")`, ...style }}
    />
  );
}

// Delivered: a run of work arrives at a stack of cards, and the front one ticks.
function Delivered() {
  return (
    <>
      <rect className={cx(styles.card, styles.stack)} x="100" y="18" width="62" height="44" rx="6" opacity="0.34" />
      <rect className={cx(styles.card, styles.stack)} x="88" y="30" width="62" height="44" rx="6" opacity="0.56" />
      <rect className={cx(styles.card, styles.stack)} x="76" y="42" width="62" height="44" rx="6" opacity="0.78" />
      <rect className={styles.card} x="64" y="54" width="62" height="44" rx="6" strokeWidth="1.4" />
      <path className={styles.tick} d="M84.8 77.7L92 84L106.4 69.6" />
      <path className={styles.dash} d="M12 76L28 76" />
      <path className={styles.route} d="M28 76L60 76" />
      <circle className={styles.fill} cx="28" cy="76" r="3" />
      <Rider path="M12 76L62 76" r={2.2} style={{ "--ride": "3.2s", "--ride-ease": "var(--ease-in-out)" } as CSSProperties} />
    </>
  );
}

const branchEnds = [12, 28, 44, 60, 76, 92, 108] as const;

// Industries: one line fans out to many, and a signal reaches each in turn.
function Industries() {
  return (
    <>
      <path className={styles.route} d="M16 60L58 60" />
      {branchEnds.map((y, index) => {
        const d = `M58 60C100 60 108 ${y} 150 ${y}L168 ${y}`;
        const delay = { "--delay": `${index * 0.42}s` } as CSSProperties;
        return (
          <g key={y}>
            <path className={index === 1 ? styles.route : styles.flow} d={d} />
            <path className={styles.pulse} d={d} pathLength={120} style={delay} />
            <circle className={cx(styles.node, styles.end)} cx="174" cy={y} r="2.8" style={delay} />
          </g>
        );
      })}
      <circle className={styles.fill} cx="16" cy="60" r="3.4" />
    </>
  );
}

const clientRoute = "M30 88C50 88 48 40 72 40C100 40 100 84 128 84C152 84 150 44 166 44L172 44";

// Clients: a path through two stops, with a dashed loop back: they come back.
function Clients() {
  return (
    <>
      <path className={styles.dash} d="M10 88L30 88" />
      <path className={styles.route} d={clientRoute} />
      <path className={styles.route} d="M166.03 47.66L172 44L166.03 40.34" />
      <path className={styles.dash} d="M120 94C108 116 80 112 74 54" />
      <path className={styles.flow} d="M78.12 59.66L74 54L70.83 60.24" />
      {[
        { cx: 72, cy: 40, delay: "0s" },
        { cx: 128, cy: 84, delay: "1.4s" },
      ].map((stop) => (
        <g key={stop.cx}>
          <circle className={styles.ring} cx={stop.cx} cy={stop.cy} r="6" style={{ "--delay": stop.delay } as CSSProperties} />
          <circle className={styles.node} cx={stop.cx} cy={stop.cy} r="6" />
          <circle className={styles.fill} cx={stop.cx} cy={stop.cy} r="2.2" />
        </g>
      ))}
      <circle className={styles.fill} cx="181" cy="44" r="3.6" />
      <Rider path={clientRoute} r={2.4} style={{ "--ride": "3.6s", "--ride-ease": "var(--ease-in-out)" } as CSSProperties} />
    </>
  );
}

// An orbit of 62 by 18 round the centre, as a path a dot can ride.
const orbitPath = "M33 60A62 18 0 1 1 157 60A62 18 0 1 1 33 60";
const orbits = [
  { angle: 0, ride: "5.2s", delay: "0s" },
  { angle: 60, ride: "6.4s", delay: "-2.1s" },
  { angle: -60, ride: "7.6s", delay: "-4.3s" },
] as const;

// Offerings: many orbits round one centre: every offering, one team.
function Offerings() {
  return (
    <g className={styles.orbit} style={{ "--spin": "60s" } as CSSProperties}>
      {orbits.map((orbit, index) => (
        <g key={orbit.angle} transform={`rotate(${orbit.angle} 95 60)`}>
          <path className={index === 0 ? styles.route : styles.flow} d={orbitPath} />
          <Rider path={orbitPath} r={3} loop style={{ "--ride": orbit.ride, "--ride-delay": orbit.delay } as CSSProperties} />
        </g>
      ))}
      <circle className={cx(styles.fill, styles.core)} cx="95" cy="60" r="3.6" />
    </g>
  );
}

const drawings = {
  delivered: Delivered,
  industries: Industries,
  clients: Clients,
  offerings: Offerings,
} satisfies Record<StatArtName, () => React.JSX.Element>;

/** A small animated line drawing for one company figure. Decorative. */
export function StatArt({ name, className }: { name: StatArtName; className?: string }) {
  const Drawing = drawings[name];
  return (
    <svg viewBox="0 0 190 120" fill="none" aria-hidden="true" className={cx(styles.art, className)}>
      <PlusGrid />
      <Drawing />
    </svg>
  );
}
