import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { lockup, markPaths, wordmark } from "@/components/brand/logo";
import { siteMeta } from "@/content/global";
import { company } from "@/content/site";
import { shareImage } from "@/lib/metadata";
import { site } from "@/lib/site";

export const alt = shareImage.alt;
export const size = { width: shareImage.width, height: shareImage.height };
export const contentType = "image/png";

// The site's display and mono faces as static TrueType files, because the
// image renderer can't read web fonts or variable fonts.
const fontDir = join(process.cwd(), "src/assets/fonts");
const [groteskBook, groteskMedium, mono] = await Promise.all([
  readFile(join(fontDir, "space-grotesk-400.ttf")),
  readFile(join(fontDir, "space-grotesk-500.ttf")),
  readFile(join(fontDir, "ibm-plex-mono-500.ttf")),
]);

// The brand colours from globals.css, which the renderer can't read.
const colour = {
  black: "#0a0a0a",
  ink: "#1f2022",
  paper: "#ffffff",
  slate: "#6b675f",
  line: "#e3e1de",
  grid: "#d6d3ce",
  brandVivid: "#7b2ff7",
};

/** The symbol drawn with explicit colours: a black block and spark, the prompt glyph cut out in white. */
function Mark({ size: px }: { size: number }) {
  return (
    <svg viewBox="0 0 113 113" width={px} height={px}>
      <path fill={colour.black} d={markPaths.block} />
      <path fill={colour.black} d={markPaths.spark} />
      <path
        fill="none"
        stroke={colour.paper}
        strokeWidth={9}
        strokeLinecap="round"
        strokeLinejoin="round"
        d={markPaths.chevron + markPaths.underscore}
      />
    </svg>
  );
}

// The home hero on a share card: the black logo, the line with its violet accent,
// and the four company numbers, on the site's white dot grid.
export default function OpengraphImage() {
  const [line, accentLine] = siteMeta.ogImageLine;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: 72,
          backgroundColor: colour.paper,
          backgroundImage: `radial-gradient(circle, ${colour.grid} 1.5px, transparent 2px)`,
          backgroundSize: "32px 32px",
          color: colour.ink,
          fontFamily: "Space Grotesk",
          fontWeight: 400,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* The lockup as on the site: the name centred on the block, as in logo.tsx. */}
          <div style={{ display: "flex", alignItems: "flex-end", gap: Math.round(((lockup.nameLeft - 113) * 56) / 113) }}>
            <Mark size={56} />
            <svg
              viewBox={`0 0 ${wordmark.width} ${wordmark.height}`}
              width={Math.round((wordmark.width * 56 * lockup.nameHeight) / 113 / wordmark.height)}
              height={Math.round((56 * lockup.nameHeight) / 113)}
              style={{ marginBottom: Math.round((56 * (113 - lockup.nameTop - lockup.nameHeight)) / 113) }}
            >
              <path fill={colour.black} d={wordmark.letters} />
              <rect x={wordmark.square.x} y={wordmark.square.y} width={wordmark.square.size} height={wordmark.square.size} fill="#6a2ff0" />
            </svg>
          </div>
          <span style={{ fontFamily: "IBM Plex Mono", fontSize: 20, color: colour.slate }}>{site.url.host}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontFamily: "IBM Plex Mono",
              fontSize: 18,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: colour.ink,
            }}
          >
            <div style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: colour.brandVivid }} />
            {siteMeta.title}
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 64,
              lineHeight: 1.06,
              letterSpacing: "-0.035em",
            }}
          >
            <span>{line}</span>
            <span style={{ color: colour.brandVivid }}>{accentLine}</span>
          </div>
        </div>

        <div style={{ display: "flex", paddingTop: 26, borderTop: `1px solid ${colour.line}` }}>
          {company.stats.map((stat) => (
            <div key={stat.label} style={{ display: "flex", flex: 1, flexDirection: "column", gap: 6 }}>
              <span style={{ fontSize: 40, letterSpacing: "-0.03em" }}>{stat.value}</span>
              <span style={{ fontSize: 18, color: colour.slate }}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Space Grotesk", data: groteskBook, weight: 400, style: "normal" },
        { name: "Space Grotesk", data: groteskMedium, weight: 500, style: "normal" },
        { name: "IBM Plex Mono", data: mono, weight: 400, style: "normal" },
      ],
    },
  );
}
