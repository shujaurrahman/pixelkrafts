import { cx } from "@/lib/cx";

const size = 600;
const centre = size / 2;
const radius = 236;
const count = 420;
// The sphere is turned about its vertical axis, then tipped towards the viewer.
const turn = (28 * Math.PI) / 180;
const tilt = (-20 * Math.PI) / 180;

type Dot = { x: number; y: number; depth: number };

const round = (value: number) => Math.round(value * 10) / 10;

// Points spread evenly over a sphere (a Fibonacci lattice), seen straight on.
// depth runs from 0 at the back to 1 at the front.
const dots: readonly Dot[] = Array.from({ length: count }, (_, index) => {
  const y = 1 - (2 * (index + 0.5)) / count;
  const ring = Math.sqrt(1 - y * y);
  const angle = Math.PI * (3 - Math.sqrt(5)) * index;
  const x = Math.cos(angle) * ring;
  const z = Math.sin(angle) * ring;

  const x1 = x * Math.cos(turn) + z * Math.sin(turn);
  const z1 = -x * Math.sin(turn) + z * Math.cos(turn);
  const y2 = y * Math.cos(tilt) - z1 * Math.sin(tilt);
  const z2 = y * Math.sin(tilt) + z1 * Math.cos(tilt);

  return { x: round(centre + x1 * radius), y: round(centre - y2 * radius), depth: (z2 + 1) / 2 };
});

// A few dots on the front face light up in violet, spread from top to bottom.
const front = dots.filter((dot) => dot.depth > 0.78);
const nodes = [0.08, 0.27, 0.42, 0.58, 0.74, 0.93].map((share) => front[Math.round(share * (front.length - 1))]);

// Each lit dot is joined to the next by an arc that bows away from the centre.
const arcs = nodes.slice(1).map((to, index) => {
  const from = nodes[index];
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2;
  const bend = 1.32;
  const controlX = round(centre + (midX - centre) * bend);
  const controlY = round(centre + (midY - centre) * bend);
  return `M${from.x} ${from.y}Q${controlX} ${controlY} ${to.x} ${to.y}`;
});

/**
 * A sphere of dots with a few lit in violet and joined by flowing arcs: the
 * systems we connect. Drawn on the server; it drifts and pulses only while
 * the PlayGate around it runs.
 */
export function HeroSphere({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      aria-hidden="true"
      focusable="false"
      className={cx("overflow-visible", className)}
    >
      {/* Two tilted orbits that turn slowly. */}
      <g className="origin-[300px_300px] play-running:animate-spin-slow">
        <ellipse
          cx={centre}
          cy={centre}
          rx={radius * 1.2}
          ry={radius * 0.34}
          transform={`rotate(-16 ${centre} ${centre})`}
          className="fill-none stroke-line-strong"
          strokeDasharray="2 7"
          strokeLinecap="round"
        />
        <ellipse
          cx={centre}
          cy={centre}
          rx={radius * 1.08}
          ry={radius * 0.5}
          transform={`rotate(28 ${centre} ${centre})`}
          className="fill-none stroke-line"
        />
      </g>

      <g className="fill-ink">
        {dots.map((dot) => (
          <circle
            key={`${dot.x}-${dot.y}`}
            cx={dot.x}
            cy={dot.y}
            r={round(0.9 + dot.depth * 1.9)}
            opacity={round(0.1 + dot.depth * 0.72)}
          />
        ))}
      </g>

      <g className="fill-none stroke-brand-vivid" strokeWidth={1.4} strokeLinecap="round">
        {arcs.map((arc) => (
          <path key={arc} d={arc} strokeDasharray="5 5" opacity={0.75} className="play-running:animate-dash" />
        ))}
      </g>

      <g className="fill-brand-vivid">
        {nodes.map((node, index) => (
          <g key={`${node.x}-${node.y}`}>
            <circle
              cx={node.x}
              cy={node.y}
              r={5}
              opacity={0}
              className="origin-center [transform-box:fill-box] play-running:animate-ring"
              style={{ animationDelay: `${index * 420}ms` }}
            />
            <circle cx={node.x} cy={node.y} r={5.5} className="stroke-paper" strokeWidth={2} />
          </g>
        ))}
      </g>
    </svg>
  );
}
