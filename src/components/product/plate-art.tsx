import type { CSSProperties, ReactNode } from "react";
import type { PlateArt as PlateArtName } from "@/content/types";
import { cx } from "@/lib/cx";
import styles from "./parts.module.css";

// The line drawings on the plates of a product's stack, in a 280-unit box.
// The top-left corner stays clear for the plate's name. --d staggers each
// piece as the drawing comes in.

const order = (index: number) => ({ "--d": index }) as CSSProperties;

const docColumns = [34, 80, 126, 172, 218];
const docRows = [58, 106, 154, 202];
const hotDocs = new Set([3, 7, 12, 16]);

/** A grid of documents, a few of them lit: the facts it reads. */
function Docs() {
  return docRows.flatMap((y, row) =>
    docColumns.map((x, column) => {
      const index = row * docColumns.length + column;
      const hot = hotDocs.has(index);
      return (
        <g key={index} className={styles.in} style={order(index)}>
          <rect x={x} y={y} width={34} height={30} rx={6} className={hot ? styles.hot : styles.box} />
          <rect x={x + 7} y={y + 10} width={20} height={3} rx={1.5} className={hot ? styles.hotLn : styles.ln} />
          <rect x={x + 7} y={y + 17} width={13} height={3} rx={1.5} className={hot ? styles.hotLn : styles.ln} />
        </g>
      );
    }),
  );
}

const graphNodes = [
  [70, 90],
  [210, 90],
  [90, 210],
  [200, 210],
] as const;

/** A centre joined to the things around it: how the parts connect. */
function Graph() {
  return (
    <>
      {graphNodes.map(([x, y], index) => (
        <line key={`${x}-${y}`} x1={140} y1={140} x2={x} y2={y} className={styles.e} style={order(index)} />
      ))}
      <line x1={200} y1={210} x2={236} y2={164} className={styles.e} style={order(4)} />
      {graphNodes.map(([x, y], index) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={12} className={cx(styles.box, styles.pop)} style={order(index)} />
      ))}
      <circle cx={140} cy={140} r={22} className={cx(styles.hot, styles.pop)} />
      <circle cx={140} cy={140} r={6} className={styles.sig} />
      <circle cx={236} cy={164} r={8} className={cx(styles.sig, styles.pop)} style={order(5)} />
    </>
  );
}

const rowBars = [96, 74, 110, 60, 88];

/** A list of saved records, one of them lit: the memory. */
function Rows() {
  return rowBars.map((width, index) => {
    const y = 58 + index * 38;
    const hot = index === 2;
    return (
      <g key={y} className={styles.in} style={order(index * 2)}>
        <rect x={36} y={y} width={208} height={28} rx={7} className={hot ? styles.hot : styles.box} />
        <circle cx={52} cy={y + 14} r={4} className={hot ? styles.sig : styles.ln} />
        <rect x={64} y={y + 11} width={width} height={6} rx={3} className={hot ? styles.hotLn : styles.ln} />
        <rect x={206} y={y + 11} width={26} height={6} rx={3} className={hot ? styles.hotLn : styles.ln} />
      </g>
    );
  });
}

/** In, through a check, out, with a person above the check: the hand-off. */
function Flow() {
  return (
    <>
      <line x1={90} y1={140} x2={112} y2={140} className={styles.e} />
      <line x1={168} y1={140} x2={190} y2={140} className={styles.e} style={order(2)} />
      <line x1={140} y1={112} x2={140} y2={80} className={styles.e} style={order(1)} />
      <rect x={30} y={116} width={60} height={48} rx={10} className={styles.box} />
      <rect x={42} y={133} width={30} height={4} rx={2} className={styles.ln} />
      <rect x={42} y={142} width={20} height={4} rx={2} className={styles.ln} />
      <rect x={112} y={46} width={56} height={34} rx={9} className={cx(styles.box, styles.pop)} style={order(1)} />
      <circle cx={140} cy={58} r={4.5} className={styles.ln} />
      <rect x={130} y={66} width={20} height={5} rx={2.5} className={styles.ln} />
      <path d="M140 112 L168 140 L140 168 L112 140 Z" className={cx(styles.hot, styles.gate)} />
      <rect x={190} y={116} width={60} height={48} rx={10} className={cx(styles.box, styles.pop)} style={order(3)} />
      <path d="M208 141 l7 7 l14 -15" fill="none" stroke="var(--color-brand)" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={90} cy={140} r={5} className={cx(styles.sig, styles.run)} style={{ "--run": "100px" } as CSSProperties} />
    </>
  );
}

/** A line that climbs inside a loop: it gets better with every round. */
function Curve() {
  return (
    <>
      <circle cx={140} cy={140} r={96} className={styles.faint} />
      <path d="M70 190 C 100 186, 110 150, 140 146 S 190 110, 214 96" pathLength={100} className={styles.curve} />
      <circle cx={70} cy={190} r={4.5} className={cx(styles.box, styles.pop)} />
      <circle cx={140} cy={146} r={4.5} className={cx(styles.box, styles.pop)} style={order(4)} />
      <circle cx={214} cy={96} r={7} className={cx(styles.sig, styles.pop)} style={order(9)} />
      <g className={cx(styles.pop)} style={order(10)}>
        <rect x={226} y={66} width={32} height={20} rx={10} className={styles.hot} />
        <path d="M235 76 l4.5 4.5 l9 -9" fill="none" stroke="var(--color-brand)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  );
}

/** A question, a reply in violet, and the next one being typed: the conversation. */
function Chat() {
  return (
    <>
      <g className={styles.in}>
        <rect x={34} y={62} width={150} height={44} rx={14} className={styles.box} />
        <rect x={50} y={76} width={104} height={5} rx={2.5} className={styles.ln} />
        <rect x={50} y={88} width={70} height={5} rx={2.5} className={styles.ln} />
      </g>
      <g className={styles.in} style={order(3)}>
        <rect x={96} y={122} width={150} height={44} rx={14} className={styles.hot} />
        <rect x={112} y={136} width={110} height={5} rx={2.5} className={styles.hotLn} />
        <rect x={112} y={148} width={80} height={5} rx={2.5} className={styles.hotLn} />
      </g>
      <g className={styles.in} style={order(6)}>
        <rect x={34} y={182} width={74} height={34} rx={14} className={styles.box} />
        {[56, 71, 86].map((x, index) => (
          <circle key={x} cx={x} cy={199} r={3.5} className={cx(styles.ln, styles.type)} style={order(index)} />
        ))}
      </g>
    </>
  );
}

const arts: Record<PlateArtName, () => ReactNode> = {
  docs: Docs,
  graph: Graph,
  rows: Rows,
  flow: Flow,
  curve: Curve,
  chat: Chat,
};

/** The drawing on one plate. Decorative: the part's name and text sit in the list beside the stack. */
export function PlateArt({ art }: { art: PlateArtName }) {
  const Art = arts[art];
  return (
    <svg viewBox="0 0 280 280" aria-hidden="true" focusable="false" className={styles.art}>
      <Art />
    </svg>
  );
}
