import coverImage from "@/assets/work/arzi/cover.webp";
import type { Figure } from "@/content/types";
import type { WorkCase } from "../case-page";

// Concept art, not a screenshot: the web beta sits behind a passcode, so it carries the label.
const cover = {
  image: coverImage,
  alt: "Arzi concept art: a 3.2 MB phone photo fitted to a form's photograph rule, 20 KB at 200 × 230 px, with checks for a light background and a centred face.",
  illustrative: true,
} satisfies Figure;

export const arzi = {
  slug: "arzi",
  featured: false,
  meta: {
    title: "Arzi: every upload right the first time",
    description:
      "Arzi fits photos, signatures and documents to each Indian online form's rules, on the phone: exact pixels, KB range, crop and background. Private beta.",
  },
  title: "Arzi: photos, signatures and documents fitted to each form's rules, on the phone",
  client: "Arzi",
  clientNote: "Our co-founder's own product, built solo",
  industry: "Govtech and public services",
  location: "India",
  services: ["Websites & web apps", "AI agents & automation"],
  platform: "Web app, with WhatsApp, Android, a browser extension and an API planned",
  // The stack is the plan for the full product, as the project page says.
  stack: [
    "TypeScript",
    "Next.js",
    "WebAssembly (MozJPEG, libvips)",
    "MediaPipe",
    "pdf-lib",
    "PostgreSQL",
    "WhatsApp Cloud API",
    "Flutter",
  ],
  year: "2026–present",
  status: "pre-launch",
  statusNote: "A private web beta runs today, behind a passcode; the apps are in development. No revenue yet.",
  liveLink: { label: "Read about Arzi", href: "https://shujaurrahman.com/arzi" },
  summary:
    "Almost every online application in India asks for a photo and a signature, and every form has its own rules for them. Arzi takes the file you have and fits it to the rules of the form you pick, on your own phone: the exact pixels, the KB range, the crop, the background and a clean signature. It then shows you each rule and why the file passes.",
  problem: "How does a photo or a signature pass a form's upload rules the first time, without a trip to the cyber café?",
  approach: [
    {
      label: "Rules",
      title: "A library of presets, each with its source",
      body: "Each form's rules (pixels, KB range, format, DPI, background, face size, signature style) as a versioned preset that links to the official notification and records when it was last checked.",
      signOff: "Each preset links to its official notification",
    },
    {
      label: "Fit",
      title: "Fit the file on the device",
      body: "A WebAssembly engine searches JPEG quality and size to land inside the KB window, while on-device models find the face and the background. Files stay on the phone.",
      signOff: "Files stay on the phone; nothing is uploaded",
    },
    {
      label: "Prove",
      title: "A report, not a hope",
      body: "A checker reads the finished file against its preset and lists each rule, the measured value and pass or fail, down to the preset version.",
      signOff: "Every rule shown as pass or fail",
    },
  ],
  // What runs today first; the rest of the product is designed, not built, and says so.
  whatWeBuilt: [
    { icon: "document", title: "Private web beta", body: "A private web beta: pick a form, add a photo or a signature, and it is fitted on the device" },
    { icon: "layers", title: "Engine and checker", body: "The design of the preset library, the on-device fitting engine and the checker report" },
    { icon: "compass", title: "The road ahead", body: "The plan, in order: the engine and web app; then WhatsApp, a browser extension, an Android app, Hindi and a desk mode for cyber cafés; then an API and SDK for institutions" },
  ],
  outcomes: [
    { text: "A private web beta is running; anyone can ask for a passcode", selfReported: false },
  ],
  card: { fact: "Fits a 3.2 MB phone photo to a form's 20–50 KB rule, on the phone", image: cover },
  media: { cover, gallery: [] },
  attribution: "Built solo by our co-founder Shuja Ur Rahman: product, design and engineering (2026 to now).",
} as const satisfies WorkCase;
