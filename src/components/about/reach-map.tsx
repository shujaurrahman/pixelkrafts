import type { CSSProperties } from "react";
import { PlayGate } from "@/components/motion/play-gate";
import type { MapCity, Reach } from "@/content/about";
import { cx } from "@/lib/cx";
import styles from "./reach-map.module.css";
import { countryDots, landDots, toGrid, world } from "./world-dots";

type Point = { x: number; y: number };

type ReachMapProps = Reach & {
  /** panel: boxed, with a legend (About, Locations). open: on the page itself, beside text that says what it shows. */
  variant?: "panel" | "open";
  className?: string;
};

// The play order, in seconds: lines leave the office 0.22s apart and look
// arrived about 0.75s later, when the city's pin, label and country light up.
// Sparks start once every line is drawn, one every 1.1s.
const FIRST_LINE = 0.3;
const LINE_GAP = 0.22;
const ARRIVES = 0.75;
const arrival = (index: number) => FIRST_LINE + index * LINE_GAP + ARRIVES;

const round = (value: number) => Math.round(value * 100) / 100;

/** A line from the office that bows north, more for farther cities. */
function arc(from: Point, to: Point) {
  const lift = Math.max(Math.hypot(to.x - from.x, to.y - from.y) * 0.24, 4);
  const bendX = (from.x + to.x) / 2;
  const bendY = (from.y + to.y) / 2 - lift;
  return `M${round(from.x)} ${round(from.y)}Q${round(bendX)} ${round(bendY)} ${round(to.x)} ${round(to.y)}`;
}

/** A grid point as a position over the map, in percent. */
function at({ x, y }: Point, vars: Record<string, string | number> = {}) {
  return {
    left: `${round(((x + 0.5) / world.columns) * 100)}%`,
    top: `${round(((y + 0.5) / world.rows) * 100)}%`,
    ...vars,
  } as CSSProperties;
}

/**
 * On phones the map shows only the band around the pins, so they spread out
 * and the dots grow: 14 columns either side of the outermost pins, and enough
 * rows that the band is no flatter than 2.45 to 1. In grid units, for the CSS.
 */
function phoneCrop(points: readonly Point[]) {
  const xs = points.map(({ x }) => x);
  const ys = points.map(({ y }) => y);
  const x = Math.max(Math.min(...xs) - 14, 0);
  const width = Math.min(Math.max(...xs) + 14, world.columns) - x;
  const height = Math.min(Math.round(width / 2.45), world.rows);
  const middle = (Math.min(...ys) + Math.max(...ys)) / 2;
  const y = Math.min(Math.max(Math.round(middle - height / 2), 0), world.rows - height);
  return { "--columns": world.columns, "--crop-x": round(x), "--crop-y": y, "--crop-w": round(width), "--crop-h": height } as CSSProperties;
}

/**
 * A dotted world map under the About hero: our office in India, a line out to
 * each city our case studies name, and the four countries our clients are in,
 * lit in violet. While on screen the lines draw out one by one, each country
 * lights as its line lands, and a spark runs along each line in turn.
 */
export function ReachMap({ office, cities, legend, variant = "panel", className }: ReachMapProps) {
  const hq = toGrid(office.at);
  const points = cities.map((city) => toGrid(city.at));
  // Each country lights when the first line to it lands; the office's country is lit from the start.
  const litAt = (region: MapCity["region"]) => {
    const first = cities.findIndex((city) => city.region === region);
    return region === office.region || first === -1 ? 0.1 : arrival(first);
  };
  const regions = Object.keys(countryDots) as MapCity["region"][];

  return (
    <PlayGate as="figure" threshold={0.3} className={cx(styles.figure, variant === "open" && styles.open, className)}>
      <div className={styles.canvas}>
        <div className={styles.window} style={phoneCrop([hq, ...points])}>
          <div className={styles.stage}>
            <span aria-hidden="true" className={styles.glow} style={at(hq)} />
            <svg
              viewBox={`-0.5 -0.5 ${world.columns} ${world.rows}`}
              aria-hidden="true"
              focusable="false"
              className={styles.map}
            >
              <path d={landDots} className={styles.land} />
              {regions.map((region) => (
                <path
                  key={region}
                  d={countryDots[region]}
                  className={styles.country}
                  style={{ "--at": `${litAt(region)}s` } as CSSProperties}
                />
              ))}
              {points.map((point, index) => {
                const line = arc(hq, point);
                return (
                  <g key={cities[index]?.city} style={{ "--i": index } as CSSProperties}>
                    <path d={line} pathLength={1} className={styles.arc} />
                    <path d={line} pathLength={1} className={styles.spark} />
                  </g>
                );
              })}
            </svg>
            {points.map((point, index) => (
              <span
                key={cities[index]?.city}
                aria-hidden="true"
                className={styles.pin}
                style={at(point, { "--i": index, "--at": `${arrival(index) - 0.1}s` })}
              />
            ))}
            <span aria-hidden="true" className={cx(styles.pin, styles.office)} style={at(hq)} />
          </div>
        </div>

        <ul className={styles.labels}>
          <li data-side={office.side} data-kind="office" className={styles.label} style={at(hq, { "--at": "0.2s" })}>
            <Label city={office} />
          </li>
          {cities.map((city, index) => (
            <li
              key={city.city}
              data-side={city.side}
              className={styles.label}
              style={at(points[index] ?? hq, { "--at": `${arrival(index) + 0.05}s` })}
            >
              <Label city={city} />
            </li>
          ))}
        </ul>
      </div>

      {variant === "panel" ? (
        <figcaption className={styles.legend}>
          <span className={cx(styles.key, styles.keyForOffice)}>
            <span aria-hidden="true" className={styles.keyOffice} />
            {legend.office}
            <span className="sr-only">, in {office.city}, {office.country}.</span>
          </span>
          <span className={styles.key}>
            <span aria-hidden="true" className={styles.keyCountry} />
            {legend.countries}
            <span className="sr-only">, lit in violet.</span>
          </span>
        </figcaption>
      ) : null}
    </PlayGate>
  );
}

function Label({ city }: { city: MapCity }) {
  return (
    <span className={styles.chip}>
      <span className={styles.city}>
        {city.city}, {city.country}
      </span>
      {city.note ? <span className={styles.note}>{city.note}</span> : null}
    </span>
  );
}
