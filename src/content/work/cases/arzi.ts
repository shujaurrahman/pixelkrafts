import narrow from "@/assets/work/arzi/card-narrow.webp";
import wide from "@/assets/work/arzi/card-wide.webp";
import type { WorkCase } from "../types";

export const arzi = {
  slug: "arzi",
  name: "Arzi",
  type: "Our own product",
  line: "Fits a photo or signature to a form's upload rules.",
  client: "Made by our founder",
  place: "India",
  year: "2026 to now",
  kinds: ["apps", "ai"],
  services: ["web-platforms"],
  industries: ["education"],
  status: "A private beta.",
  live: { label: "Read about Arzi", href: "https://shujaurrahman.com/arzi" },
  look: {
    frame: "full",
    background: "#fdfcff",
    alt: "Arzi concept art: a large phone photo fitted to a form's photo rule, with each check passed.",
    wide,
    narrow,
  },
  need: "Exam and job forms reject photos that are a few KB too big, and people lose the day to it.",
  made: "Pick the form, add the photo, and it comes out the right size. The photo never leaves the phone.",
  result: "The web app is in private beta. WhatsApp and Android come next.",
  figures: [],
  inside: ["Rules for each form", "Photo and signature", "Works on the phone itself", "A check before you upload"],
  shots: [],
  stack: ["TypeScript", "Next.js", "WebAssembly", "MediaPipe", "PostgreSQL"],
  credit: "Built solo by our co-founder Shuja Ur Rahman: product, design and engineering (2026 to now).",
  meta: {
    title: "Arzi: photos that fit the form",
    description: "Arzi fits a photo or a signature to a form's upload rules, on the phone itself. Our founder's own product, in private beta.",
  },
} as const satisfies WorkCase;
