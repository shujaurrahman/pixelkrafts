import { useId, type ReactNode } from "react";
import type { ThumbMock } from "@/content/work/thumbs";
import { cx } from "@/lib/cx";

/*
 * The drawn screens on cards for work with no screenshot to show. Each is an SVG on a
 * fixed canvas, so it scales with its frame like a screenshot would. Violet and the
 * page's neutrals only; the data is invented, and the card says so.
 */

type TextProps = {
  x: number;
  y: number;
  size: number;
  children: ReactNode;
  className?: string;
  anchor?: "start" | "middle" | "end";
  weight?: 400 | 500 | 600;
  font?: "sans" | "display" | "mono";
};

const fonts = { sans: "font-sans", display: "font-display", mono: "font-mono" } as const;

function T({ x, y, size, children, className = "fill-ink", anchor, weight, font = "sans" }: TextProps) {
  return (
    <text x={x} y={y} fontSize={size} textAnchor={anchor} fontWeight={weight} className={cx(fonts[font], className)}>
      {children}
    </text>
  );
}

/** A line of text not worth reading at card size, drawn as a rounded bar. */
function Skel({ x, y, w, h = 6, className = "fill-line" }: { x: number; y: number; w: number; h?: number; className?: string }) {
  return <rect x={x} y={y} width={w} height={h} rx={h / 2} className={className} />;
}

/** A white panel with a hairline edge. */
function Card({ x, y, w, h, r = 10, className = "fill-paper" }: { x: number; y: number; w: number; h: number; r?: number; className?: string }) {
  return <rect x={x + 0.5} y={y + 0.5} width={w - 1} height={h - 1} rx={r} className={cx("stroke-line", className)} />;
}

function Check({ cx: x, cy: y, r = 7, className = "fill-brand" }: { cx: number; cy: number; r?: number; className?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} className={className} />
      <path
        d={`M${x - r * 0.42} ${y + r * 0.02} l${r * 0.3} ${r * 0.3} l${r * 0.56} -${r * 0.6}`}
        fill="none"
        strokeWidth={r * 0.24}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-paper"
      />
    </g>
  );
}

function Sparkle({ x, y, s = 1, className = "fill-paper" }: { x: number; y: number; s?: number; className?: string }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0-6C.6-2.2 2.2-.6 6 0 2.2.6.6 2.2 0 6-.6 2.2-2.2.6-6 0-2.2-.6-.6-2.2 0-6Z"
      className={className}
    />
  );
}

const screen = { viewBox: "0 0 640 400", preserveAspectRatio: "xMidYMin slice" } as const;
const phone = { viewBox: "0 0 300 650", preserveAspectRatio: "xMidYMin slice" } as const;

/* ------------------------------------------------------------------ Enquiries CRM */

const leadRows = [
  { source: "mail", brand: "SAGA", widths: [104, 150] },
  { source: "voice", brand: "GLER", widths: [86, 132], active: true },
  { source: "chat", brand: "Eubiq", widths: [118, 140] },
  { source: "mail", brand: "SAGA", widths: [96, 122] },
  { source: "chat", brand: "GLER", widths: [110, 146] },
] as const;

function SourceGlyph({ source, x, y }: { source: "mail" | "chat" | "voice"; x: number; y: number }) {
  const paths = {
    mail: "M-6-4h12v8h-12zM-6-4l6 4.5 6-4.5",
    chat: "M-6-5h12v8h-7l-3.5 3v-3h-1.5z",
    voice: "M-6 0v0M-3-3v6M0-5.5v11M3-3v6M6-1v2",
  } as const;
  return (
    <path
      transform={`translate(${x} ${y})`}
      d={paths[source]}
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="stroke-brand"
    />
  );
}

function LeadsMock() {
  return (
    <>
      <rect width="640" height="400" className="fill-panel" />
      {/* Sidebar */}
      <rect width="132" height="400" className="fill-paper" />
      <rect x="131" width="1" height="400" className="fill-line" />
      <rect x="18" y="20" width="22" height="22" rx="6" className="fill-brand" />
      <Sparkle x={29} y={31} s={0.9} />
      <T x={48} y={35.5} size={13} weight={500} font="display">
        Enquiries
      </T>
      <rect x="10" y="60" width="112" height="26" rx="6" className="fill-brand-soft" />
      {["Inbox", "Leads", "Brands", "Reports"].map((item, index) => (
        <T key={item} x={24} y={77 + index * 30} size={11} className={index === 0 ? "fill-brand" : "fill-slate"} weight={index === 0 ? 500 : 400}>
          {item}
        </T>
      ))}
      <Card x={12} y={318} w={108} h={64} r={8} className="fill-panel" />
      <T x={22} y={336} size={7.5} font="mono" className="fill-faint">
        AI MODEL
      </T>
      <circle cx="25" cy="351" r="3" className="fill-brand" />
      <T x={33} y={354.5} size={10} weight={500}>
        Gemini
      </T>
      <T x={22} y={370} size={8} className="fill-slate">
        Backup: Hugging Face
      </T>

      {/* Inbox */}
      <T x={152} y={40} size={18} font="display">
        Inbox
      </T>
      <T x={152} y={56} size={9.5} className="fill-slate">
        Email, chat and voice in one list
      </T>
      {["Email", "Chat", "Voice"].map((label, index) => (
        <g key={label}>
          <rect x={270 + index * 46.5} y="28" width="42" height="19" rx="9.5" className={index === 0 ? "fill-ink" : "fill-paper stroke-line"} />
          <T x={291 + index * 46.5} y={40.5} size={8.5} anchor="middle" className={index === 0 ? "fill-paper" : "fill-body"}>
            {label}
          </T>
        </g>
      ))}
      {leadRows.map((row, index) => {
        const y = 72 + index * 62;
        return (
          <g key={index}>
            <rect
              x="152.5"
              y={y + 0.5}
              width="251"
              height="53"
              rx="8"
              className={"active" in row ? "fill-paper stroke-brand" : "fill-paper stroke-line"}
              strokeWidth={"active" in row ? 1.5 : 1}
            />
            <circle cx="175" cy={y + 27} r="12" className="fill-brand-soft" />
            <SourceGlyph source={row.source} x={175} y={y + 27} />
            <Skel x={196} y={y + 17} w={row.widths[0]} h={7} className="fill-ink" />
            <Skel x={196} y={y + 31} w={row.widths[1] - 30} h={5} className="fill-line-strong" />
            <rect x="344" y={y + 11} width="48" height="16" rx="8" className="fill-panel-2" />
            <T x={368} y={y + 22} size={8.5} anchor="middle" className="fill-body" weight={500}>
              {row.brand}
            </T>
            <Sparkle x={352} y={y + 40} s={0.55} className="fill-brand" />
            <T x={358} y={y + 43} size={7.5} className="fill-brand">
              AI filled
            </T>
          </g>
        );
      })}

      {/* The record the AI filled in */}
      <Card x={420} y={20} w={204} h={400} />
      <T x={436} y={48} size={13} font="display">
        Lead record
      </T>
      <rect x="538" y="35" width="74" height="18" rx="9" className="fill-brand" />
      <Sparkle x={549} y={44} s={0.55} />
      <T x={556} y={47} size={8} className="fill-paper" weight={500}>
        Filled by AI
      </T>
      {[
        { label: "SOURCE", value: "Voice note" },
        { label: "BRAND", value: "GLER" },
        { label: "NEED", value: null },
        { label: "NEXT STEP", value: "Call back" },
      ].map((field, index) => {
        const y = 82 + index * 50;
        return (
          <g key={field.label}>
            <T x={436} y={y} size={7.5} font="mono" className="fill-faint">
              {field.label}
            </T>
            {field.value ? (
              <T x={436} y={y + 17} size={11}>
                {field.value}
              </T>
            ) : (
              <>
                <Skel x={436} y={y + 8} w={160} h={6} className="fill-line-strong" />
                <Skel x={436} y={y + 19} w={118} h={6} className="fill-line-strong" />
              </>
            )}
            <rect x="436" y={y + 28} width="172" height="1" className="fill-line-soft" />
          </g>
        );
      })}
      <rect x="436" y="298" width="172" height="30" rx="6" className="fill-ink" />
      <T x={522} y={317} size={10} anchor="middle" className="fill-paper" weight={500}>
        Assign to sales
      </T>
    </>
  );
}

/* ------------------------------------------------------------------ AMU Papers */

function PapersMock() {
  return (
    <>
      <rect width="640" height="400" className="fill-panel" />
      <rect width="640" height="44" className="fill-paper" />
      <rect y="43" width="640" height="1" className="fill-line" />
      <rect x="20" y="13" width="18" height="18" rx="4" className="fill-brand" />
      <path d="M24.5 18.5h9M24.5 22h9M24.5 25.5h6" strokeWidth="1.4" strokeLinecap="round" className="stroke-paper" />
      <T x={46} y={26.5} size={13} weight={500} font="display">
        AMU Papers
      </T>
      <rect x="196" y="11" width="250" height="22" rx="11" className="fill-panel-2" />
      <circle cx="211" cy="21.5" r="4" fill="none" strokeWidth="1.3" className="stroke-faint" />
      <path d="m214 24.5 3 3" strokeWidth="1.3" strokeLinecap="round" className="stroke-faint" />
      <T x={222} y={25} size={9.5} className="fill-faint">
        Search a course or a year
      </T>
      {["Papers", "Answers"].map((tab, index) => (
        <T key={tab} x={500 + index * 56} y={26} size={10} className={index === 1 ? "fill-brand" : "fill-slate"} weight={index === 1 ? 500 : 400}>
          {tab}
        </T>
      ))}
      <rect x="556" y="41" width="44" height="2" className="fill-brand" />

      {/* The paper */}
      <Card x={24} y={62} w={300} h={360} r={6} />
      <T x={44} y={90} size={12} font="display" weight={500}>
        End-semester examination
      </T>
      <Skel x={44} y={100} w={130} h={5} className="fill-line-strong" />
      <rect x="44" y="114" width="260" height="1" className="fill-line" />
      {[0, 1, 2, 3].map((index) => {
        const y = 130 + index * 62;
        const active = index === 2;
        return (
          <g key={index}>
            {active ? (
              <>
                <rect x="34" y={y - 8} width="280" height="54" rx="4" className="fill-brand-soft" />
                <rect x="34" y={y - 8} width="3" height="54" rx="1.5" className="fill-brand" />
              </>
            ) : null}
            <T x={46} y={y + 6} size={9.5} font="mono" className={active ? "fill-brand" : "fill-ink"} weight={500}>
              {`Q${index + 1}.`}
            </T>
            <Skel x={70} y={y} w={[214, 190, 226, 170][index]} h={6} className={active ? "fill-ember" : "fill-line-strong"} />
            <Skel x={70} y={y + 13} w={[150, 200, 168, 120][index]} h={6} className={active ? "fill-ember" : "fill-line-strong"} />
            <Skel x={70} y={y + 26} w={[90, 0, 110, 0][index]} h={6} className={active ? "fill-ember" : "fill-line-strong"} />
          </g>
        );
      })}

      {/* The drafted answer */}
      <Card x={340} y={62} w={276} h={360} />
      <rect x="356" y="78" width="104" height="20" rx="10" className="fill-brand" />
      <Sparkle x={368} y={88} s={0.6} />
      <T x={376} y={91.5} size={8.5} className="fill-paper" weight={500}>
        AI-drafted answer
      </T>
      <T x={356} y={122} size={14} font="display">
        Answer to Q3
      </T>
      {[0, 1, 2].map((step) => {
        const y = 146 + step * 52;
        return (
          <g key={step}>
            <circle cx="364" cy={y + 4} r="8" className="fill-brand-soft" />
            <T x={364} y={y + 7.5} size={9} anchor="middle" className="fill-brand" weight={600}>
              {step + 1}
            </T>
            <Skel x={380} y={y} w={[210, 186, 200][step]} h={6} className="fill-line-strong" />
            <Skel x={380} y={y + 13} w={[170, 200, 140][step]} h={6} className="fill-line-strong" />
            <Skel x={380} y={y + 26} w={[120, 90, 0][step]} h={6} className="fill-line-strong" />
          </g>
        );
      })}
      <rect x="356" y="306" width="244" height="1" className="fill-line" />
      <circle cx="362" cy="324" r="5" fill="none" strokeWidth="1.2" className="stroke-slate" />
      <path d="M362 322v2.5M362 326.4v.1" strokeWidth="1.3" strokeLinecap="round" className="stroke-slate" />
      <T x={372} y={327} size={8.5} className="fill-slate">
        Check it against your course notes
      </T>
    </>
  );
}

/* ------------------------------------------------------------------ Butterswipe admin */

function AdminMock() {
  const fill = useId();
  return (
    <>
      <defs>
        <linearGradient id={fill} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--color-brand)" stopOpacity="0.28" />
          <stop offset="1" stopColor="var(--color-brand)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="640" height="400" className="fill-panel" />
      <rect width="120" height="400" className="fill-ink" />
      <rect x="16" y="18" width="20" height="20" rx="5" className="fill-brand" />
      <T x={43} y={32.5} size={11.5} className="fill-paper" weight={500} font="display">
        Butterswipe
      </T>
      <rect x="8" y="56" width="104" height="24" rx="5" fill="rgb(255 255 255 / 0.09)" />
      {["Overview", "Orders", "Finance", "Analytics", "Users"].map((item, index) => (
        <g key={item}>
          <rect x="18" y={64 + index * 30} width="8" height="8" rx="2" className={index === 0 ? "fill-brand-bright" : "fill-slate"} />
          <T x={34} y={71.5 + index * 30} size={10} className={index === 0 ? "fill-paper" : "fill-faint"}>
            {item}
          </T>
        </g>
      ))}

      <T x={138} y={38} size={17} font="display">
        Overview
      </T>
      <Card x={478} y={22} w={88} h={22} r={11} />
      <T x={522} y={36.5} size={8.5} anchor="middle" className="fill-body">
        Last 30 days
      </T>
      <circle cx="594" cy="33" r="11" className="fill-brand-soft" />
      <circle cx="594" cy="30" r="3.5" className="fill-brand" />
      <path d="M587.5 39.5a7 7 0 0 1 13 0" className="fill-brand" />

      {["Orders", "Revenue", "Refunds", "New users"].map((label, index) => {
        const x = 138 + index * 121;
        return (
          <g key={label}>
            <Card x={x} y={58} w={112} h={66} r={8} />
            <T x={x + 12} y={78} size={8.5} className="fill-slate">
              {label}
            </T>
            <Skel x={x + 12} y={88} w={[54, 66, 40, 50][index]} h={12} className="fill-ink" />
            <rect x={x + 12} y="107" width="30" height="11" rx="5.5" className={index === 2 ? "fill-panel-2" : "fill-brand-soft"} />
            <path
              d={index === 2 ? `M${x + 23} 110.5l4 4 4-4` : `M${x + 23} 114.5l4-4 4 4`}
              fill="none"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={index === 2 ? "stroke-slate" : "stroke-brand"}
            />
          </g>
        );
      })}

      <Card x={138} y={136} w={316} h={178} r={8} />
      <T x={150} y={156} size={10} weight={500}>
        Revenue
      </T>
      <circle cx="390" cy="152.5" r="3" className="fill-brand" />
      <Skel x={398} y={150} w={44} h={5} className="fill-line-strong" />
      {[0, 1, 2, 3].map((line) => (
        <rect key={line} x="150" y={180 + line * 30} width="292" height="1" className="fill-line-soft" />
      ))}
      <path
        d="M150 280C176 272 188 250 212 254S246 236 270 230 304 244 326 222 360 196 384 204 420 180 442 172V300H150Z"
        fill={`url(#${fill})`}
      />
      <path
        d="M150 280C176 272 188 250 212 254S246 236 270 230 304 244 326 222 360 196 384 204 420 180 442 172"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        className="stroke-brand"
      />
      <circle cx="384" cy="204" r="4" strokeWidth="2" className="fill-paper stroke-brand" />

      <Card x={466} y={136} w={156} h={178} r={8} />
      <T x={478} y={156} size={10} weight={500}>
        Orders by status
      </T>
      <g transform="translate(544 220) rotate(-90)">
        <circle r="34" fill="none" strokeWidth="13" className="stroke-line-soft" />
        <circle r="34" fill="none" strokeWidth="13" strokeDasharray="120 214" className="stroke-brand" />
        <circle r="34" fill="none" strokeWidth="13" strokeDasharray="0 124 52 214" className="stroke-brand-bright" />
      </g>
      {[
        ["fill-brand", 62],
        ["fill-brand-bright", 48],
        ["fill-line-strong", 54],
      ].map(([tone, width], index) => (
        <g key={index}>
          <rect x={482 + index * 46} y="276" width="7" height="7" rx="2" className={tone as string} />
          <Skel x={492 + index * 46} y={277.5} w={(width as number) / 2} h={4} className="fill-line-strong" />
        </g>
      ))}

      <Card x={138} y={326} w={484} h={100} r={8} />
      {["ORDER", "CUSTOMER", "AMOUNT", "STATUS"].map((head, index) => (
        <T key={head} x={152 + index * 120} y={346} size={7.5} font="mono" className="fill-faint">
          {head}
        </T>
      ))}
      {[0, 1].map((row) => {
        const y = 360 + row * 24;
        return (
          <g key={row}>
            <rect x="150" y={y - 6} width="460" height="1" className="fill-line-soft" />
            <Skel x={152} y={y + 4} w={48} h={6} className="fill-line-strong" />
            <Skel x={272} y={y + 4} w={70} h={6} className="fill-line-strong" />
            <Skel x={392} y={y + 4} w={40} h={6} className="fill-ink" />
            <rect x="512" y={y} width="44" height="14" rx="7" className={row === 0 ? "fill-brand-soft" : "fill-panel-2"} />
            <T x={534} y={y + 10} size={7.5} anchor="middle" className={row === 0 ? "fill-brand" : "fill-slate"} weight={500}>
              {row === 0 ? "Paid" : "Pending"}
            </T>
          </g>
        );
      })}
    </>
  );
}

/* ------------------------------------------------------------------ Covisurance */

function InsuranceMock() {
  const steps = [
    { label: "Apply", note: "Form sent", done: true },
    { label: "Pay", note: "Paid online", done: true },
    { label: "Claim", note: "In review", done: false },
  ];
  const timeline = [
    { label: "Claim submitted", state: "done" },
    { label: "Documents checked", state: "done" },
    { label: "Admin approval", state: "now" },
    { label: "Paid to your account", state: "next" },
  ] as const;
  return (
    <>
      <rect width="640" height="400" className="fill-panel" />
      <rect width="640" height="44" className="fill-paper" />
      <rect y="43" width="640" height="1" className="fill-line" />
      <path d="M29 12l9 3.5v6.5c0 5.5-4 9-9 10.5-5-1.5-9-5-9-10.5v-6.5z" className="fill-brand" />
      <path d="M25 22l3 3 5.5-5.5" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="stroke-paper" />
      <T x={46} y={27} size={13} weight={500} font="display">
        Covisurance
      </T>
      {[0, 1, 2].map((index) => (
        <Skel key={index} x={300 + index * 64} y={19} w={44} h={6} className="fill-line-strong" />
      ))}
      <Card x={512} y={11} w={108} h={22} r={6} />
      <T x={566} y={25.5} size={9} anchor="middle" weight={500}>
        My policy
      </T>

      {/* Apply, pay, claim */}
      <rect x="120" y="70" width="400" height="2" className="fill-brand" />
      <rect x="320" y="70" width="200" height="2" className="fill-line-strong" />
      {steps.map((step, index) => {
        const x = 120 + index * 200;
        return (
          <g key={step.label}>
            {step.done ? (
              <Check cx={x} cy={71} r={11} />
            ) : (
              <>
                <circle cx={x} cy="71" r="10" strokeWidth="2" className="fill-paper stroke-brand" />
                <circle cx={x} cy="71" r="4" className="fill-brand" />
              </>
            )}
            <T x={x} y={98} size={10.5} anchor="middle" weight={500}>
              {step.label}
            </T>
            <T x={x} y={111} size={8.5} anchor="middle" className="fill-slate">
              {step.note}
            </T>
          </g>
        );
      })}

      {/* The plan */}
      <Card x={24} y={128} w={290} h={300} />
      <T x={42} y={156} size={14} font="display">
        Health cover
      </T>
      <T x={42} y={171} size={9} className="fill-slate">
        Family plan
      </T>
      {["Members", "Sum insured", "Premium"].map((label, index) => {
        const y = 196 + index * 34;
        return (
          <g key={label}>
            <rect x="42" y={y - 10} width="254" height="1" className="fill-line-soft" />
            <T x={42} y={y + 10} size={9.5} className="fill-slate">
              {label}
            </T>
            {index === 0 ? (
              [0, 1, 2].map((member) => (
                <circle
                  key={member}
                  cx={250 + member * 14}
                  cy={y + 6}
                  r="9"
                  strokeWidth="2"
                  className={cx("stroke-paper", ["fill-brand-soft", "fill-ember", "fill-brand-bright"][member])}
                />
              ))
            ) : (
              <Skel x={index === 2 ? 196 : 226} y={y + 3} w={index === 2 ? 48 : 70} h={7} className="fill-ink" />
            )}
            {index === 2 ? (
              <>
                <rect x="250" y={y - 2} width="46" height="16" rx="8" className="fill-brand-soft" />
                <T x={273} y={y + 9} size={8} anchor="middle" className="fill-brand" weight={500}>
                  Paid
                </T>
              </>
            ) : null}
          </g>
        );
      })}
      <rect x="42" y="290" width="254" height="1" className="fill-line-soft" />
      <rect x="42" y="304" width="22" height="28" rx="3" className="fill-brand-soft" />
      <T x={53} y={321} size={6.5} anchor="middle" font="mono" className="fill-brand" weight={600}>
        PDF
      </T>
      <T x={74} y={315} size={10} weight={500}>
        Policy document
      </T>
      <Skel x={74} y={322} w={90} h={5} className="fill-line-strong" />

      {/* The claim */}
      <Card x={326} y={128} w={290} h={300} />
      <T x={344} y={156} size={14} font="display">
        Claim
      </T>
      <rect x="532" y="143" width="66" height="18" rx="9" className="fill-panel-2" />
      <T x={565} y={155} size={8.5} anchor="middle" className="fill-slate" weight={500}>
        In review
      </T>
      <rect x="353" y="190" width="2" height="132" className="fill-line" />
      <rect x="353" y="190" width="2" height="88" className="fill-brand" />
      {timeline.map((entry, index) => {
        const y = 190 + index * 44;
        return (
          <g key={entry.label}>
            {entry.state === "done" ? (
              <Check cx={354} cy={y} r={8} />
            ) : entry.state === "now" ? (
              <>
                <circle cx="354" cy={y} r="12" className="fill-brand-soft" />
                <circle cx="354" cy={y} r="6" strokeWidth="2" className="fill-paper stroke-brand" />
              </>
            ) : (
              <circle cx="354" cy={y} r="6" strokeWidth="1.5" className="fill-paper stroke-line-strong" />
            )}
            <T x={374} y={y + 3.5} size={10} className={entry.state === "next" ? "fill-faint" : "fill-ink"} weight={entry.state === "now" ? 500 : 400}>
              {entry.label}
            </T>
            <Skel x={374} y={y + 11} w={[96, 120, 84, 70][index]} h={5} className="fill-line" />
          </g>
        );
      })}
    </>
  );
}

/* ------------------------------------------------------------------ Feasibility analyzer */

function AnalyzerMock() {
  const signals = [
    { label: "Business type", value: "Retail" },
    { label: "Data availability", value: "High" },
    { label: "Annual revenue", value: null },
    { label: "Workforce skill", value: "slider" },
    { label: "Integration cost", value: "Medium" },
    { label: "Potential improvement", value: "0.42" },
  ] as const;
  // How far each signal pushed the verdict, as SHAP draws it: right for yes, left for no.
  const pushes = [
    { label: "Potential improvement", value: 86 },
    { label: "Data availability", value: 50 },
    { label: "Workforce skill", value: 30 },
    { label: "Integration cost", value: -38 },
    { label: "Annual revenue", value: 16 },
    { label: "Business type", value: -11 },
  ];
  const axis = 506;
  return (
    <>
      <rect width="640" height="400" className="fill-panel" />
      <rect width="640" height="42" className="fill-paper" />
      <rect y="41" width="640" height="1" className="fill-line" />
      <T x={20} y={26} size={12} weight={500} font="display">
        AI Integration Feasibility
      </T>
      <rect x="190" y="13" width="62" height="17" rx="8.5" fill="none" strokeWidth="1" strokeDasharray="3 2" className="stroke-slate" />
      <T x={221} y={24.5} size={8} anchor="middle" className="fill-slate" weight={500}>
        Prototype
      </T>
      <T x={620} y={25} size={8.5} anchor="end" font="mono" className="fill-faint">
        scikit-learn · SHAP
      </T>

      {/* The form */}
      <Card x={20} y={58} w={292} h={360} />
      <T x={36} y={82} size={12} font="display">
        Business signals
      </T>
      <T x={296} y={82} size={8} anchor="end" font="mono" className="fill-faint">
        11 INPUTS
      </T>
      {signals.map((signal, index) => {
        const y = 100 + index * 38;
        return (
          <g key={signal.label}>
            <T x={36} y={y + 6} size={8.5} className="fill-slate">
              {signal.label}
            </T>
            {signal.value === "slider" ? (
              <>
                <rect x="36" y={y + 18} width="260" height="4" rx="2" className="fill-line" />
                <rect x="36" y={y + 18} width="170" height="4" rx="2" className="fill-brand" />
                <circle cx="206" cy={y + 20} r="6" strokeWidth="2" className="fill-paper stroke-brand" />
              </>
            ) : (
              <>
                <Card x={36} y={y + 11} w={260} h={20} r={4} className="fill-panel" />
                {signal.value ? (
                  <T x={45} y={y + 24.5} size={9}>
                    {signal.value}
                  </T>
                ) : (
                  <Skel x={45} y={y + 18.5} w={64} h={5} className="fill-line-strong" />
                )}
              </>
            )}
          </g>
        );
      })}
      <rect x="36" y="336" width="260" height="28" rx="6" className="fill-brand" />
      <T x={166} y={354} size={10} anchor="middle" className="fill-paper" weight={500}>
        Analyze
      </T>

      {/* The verdict and its reasons */}
      <Card x={326} y={58} w={294} h={360} />
      <T x={342} y={80} size={7.5} font="mono" className="fill-faint">
        VERDICT
      </T>
      <Check cx={352} cy={102} r={10} />
      <T x={370} y={108} size={18} font="display">
        Ready for AI
      </T>
      <T x={342} y={128} size={8.5} className="fill-slate">
        Gradient boosting, explained with SHAP
      </T>
      <rect x="342" y="142" width="262" height="1" className="fill-line" />
      <T x={342} y={162} size={10} weight={500}>
        What pushed the verdict
      </T>
      <rect x={axis} y="172" width="1" height="184" className="fill-line-strong" />
      {pushes.map((push, index) => {
        const y = 178 + index * 30;
        const yes = push.value > 0;
        return (
          <g key={push.label}>
            <T x={342} y={y + 12} size={8.5} className="fill-body">
              {push.label}
            </T>
            <rect
              x={yes ? axis + 1 : axis + push.value}
              y={y + 4}
              width={Math.abs(push.value)}
              height="12"
              rx="2"
              className={yes ? "fill-brand" : "fill-line-strong"}
            />
          </g>
        );
      })}
      <rect x="342" y="372" width="8" height="8" rx="2" className="fill-brand" />
      <T x={355} y={379.5} size={8} className="fill-slate">
        Pushes to yes
      </T>
      <rect x="430" y="372" width="8" height="8" rx="2" className="fill-line-strong" />
      <T x={443} y={379.5} size={8} className="fill-slate">
        Pushes to no
      </T>
    </>
  );
}

/* ------------------------------------------------------------------ WhatsApp assistant */

/** The phone's top: the status bar and the business's chat header, in violet. */
function ChatChrome() {
  return (
    <>
      <rect width="300" height="650" className="fill-brand-soft" />
      <rect width="300" height="98" className="fill-brand-deep" />
      <T x={26} y={25} size={12} className="fill-paper" weight={600}>
        9:41
      </T>
      <rect x="244" y="15" width="16" height="9" rx="2" fill="none" strokeWidth="1.2" className="stroke-paper" />
      <rect x="246" y="17" width="10" height="5" rx="1" className="fill-paper" />
      <path d="M232 24h2v-3h-2zM228 24h2v-5h-2zM224 24h2v-7h-2z" className="fill-paper" />
      <path d="m20 66 7-7m-7 7 7 7" fill="none" strokeWidth="2" strokeLinecap="round" className="stroke-paper" />
      <circle cx="54" cy="66" r="17" className="fill-paper" />
      <T x={54} y={70.5} size={12} anchor="middle" font="display" className="fill-brand-deep" weight={600}>
        61
      </T>
      <T x={80} y={62} size={13} className="fill-paper" weight={500}>
        The Sixty One
      </T>
      <T x={80} y={78} size={9.5} className="fill-ember">
        Business account
      </T>
      <rect x="120" y="110" width="60" height="18" rx="9" fill="rgb(255 255 255 / 0.85)" />
      <T x={150} y={122} size={8.5} anchor="middle" className="fill-slate">
        Today
      </T>
      <rect y="596" width="300" height="54" className="fill-paper" />
      <rect x="10.5" y="606.5" width="232" height="33" rx="16.5" className="fill-panel stroke-line" />
      <T x={26} y={627} size={11} className="fill-faint">
        Message
      </T>
      <circle cx="268" cy="623" r="18" className="fill-brand" />
      <path d="M268 615v9m-4.5-2a4.5 4.5 0 0 0 9 0M268 628.5v2.5" fill="none" strokeWidth="1.8" strokeLinecap="round" className="stroke-paper" />
    </>
  );
}

function WhatsappUpdateMock() {
  const art = useId();
  return (
    <>
      <defs>
        <linearGradient id={art} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="var(--color-brand-vivid)" />
          <stop offset="1" stopColor="var(--color-brand-bright)" />
        </linearGradient>
      </defs>
      <ChatChrome />
      <rect x="14" y="142" width="236" height="300" rx="12" className="fill-paper" />
      <rect x="20" y="148" width="224" height="124" rx="8" fill={`url(#${art})`} />
      {/* A power track with three sockets, as the product picture. */}
      <rect x="40" y="200" width="184" height="20" rx="10" fill="rgb(255 255 255 / 0.92)" />
      {[84, 132, 180].map((x) => (
        <g key={x}>
          <circle cx={x} cy="210" r="13" className="fill-ink" />
          <circle cx={x - 3.5} cy="210" r="1.8" className="fill-faint" />
          <circle cx={x + 3.5} cy="210" r="1.8" className="fill-faint" />
        </g>
      ))}
      <T x={26} y={296} size={13} weight={600}>
        New in the range
      </T>
      <Skel x={26} y={306} w={196} h={6} className="fill-line-strong" />
      <Skel x={26} y={318} w={150} h={6} className="fill-line-strong" />
      <T x={240} y={340} size={8} anchor="end" className="fill-faint">
        10:02
      </T>
      <rect x="14" y="350" width="236" height="1" className="fill-line" />
      <T x={132} y={373} size={11} anchor="middle" className="fill-brand" weight={500}>
        View product
      </T>
      <rect x="14" y="390" width="236" height="1" className="fill-line" />
      <T x={132} y={414} size={11} anchor="middle" className="fill-brand" weight={500}>
        Price list
      </T>
      <rect x="168" y="460" width="118" height="34" rx="12" className="fill-ember/45" />
      <T x={180} y={481} size={11}>
        Thanks, noted
      </T>
    </>
  );
}

function WhatsappFaqMock() {
  return (
    <>
      <ChatChrome />
      <rect x="92" y="142" width="194" height="36" rx="12" className="fill-ember/45" />
      <T x={104} y={164.5} size={11}>
        Is the black finish in stock?
      </T>
      <Sparkle x={22} y={200} s={0.6} className="fill-brand" />
      <T x={30} y={203} size={8.5} className="fill-brand" weight={500}>
        Answered automatically
      </T>
      <rect x="14" y="210" width="232" height="104" rx="12" className="fill-paper" />
      <T x={26} y={234} size={11}>
        Yes, it is. Here is the price list.
      </T>
      <rect x="22" y="246" width="216" height="46" rx="8" className="fill-panel" />
      <rect x="32" y="254" width="24" height="30" rx="3" className="fill-brand" />
      <T x={44} y={272.5} size={7} anchor="middle" font="mono" className="fill-paper" weight={600}>
        PDF
      </T>
      <T x={66} y={268} size={11} weight={500}>
        Price list.pdf
      </T>
      <Skel x={66} y={276} w={64} h={5} className="fill-line-strong" />
      <T x={236} y={306} size={8} anchor="end" className="fill-faint">
        10:14
      </T>
      <rect x="208" y="330" width="78" height="34" rx="12" className="fill-ember/45" />
      <T x={220} y={351} size={11}>
        Thanks!
      </T>
    </>
  );
}

const mocks = {
  leads: { art: LeadsMock, canvas: screen },
  papers: { art: PapersMock, canvas: screen },
  admin: { art: AdminMock, canvas: screen },
  insurance: { art: InsuranceMock, canvas: screen },
  analyzer: { art: AnalyzerMock, canvas: screen },
  "whatsapp-update": { art: WhatsappUpdateMock, canvas: phone },
  "whatsapp-faq": { art: WhatsappFaqMock, canvas: phone },
} as const satisfies Record<ThumbMock, unknown>;

type MockArtProps = {
  mock: ThumbMock;
  /** What the drawing shows, for screen readers; leave it out when a sibling already says it. */
  label?: string;
  className?: string;
};

/** One drawn screen, filling its frame from the top. */
export function MockArt({ mock, label, className }: MockArtProps) {
  const { art: Art, canvas } = mocks[mock];
  return (
    <svg
      {...canvas}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      className={cx("absolute inset-0 size-full", className)}
    >
      <Art />
    </svg>
  );
}
