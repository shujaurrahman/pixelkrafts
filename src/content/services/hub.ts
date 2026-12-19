import { ctas } from "@/content/global";
import type { Cta, Hero, PageMeta } from "@/content/types";

export const servicesHub = {
  meta: {
    title: "AI search, AI agents, websites, apps and custom software",
    description:
      "What we do: AI search visibility (AEO and GEO), AI agents, websites and web apps, mobile apps, custom software, tech consulting and white-label engineering for agencies.",
  },
  hero: {
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Offerings", href: "/services" },
    ],
    heading: "One team to design it,",
    accent: "build it and run it.",
    lede: "Websites, apps, business software and AI, from the first sketch to launch day and after.",
    cta: ctas.primary,
    secondaryCta: ctas.call,
  },
  whiteLabel: {
    title: "Run an agency? We build under your name.",
    link: { label: "White-label engineering", href: "/white-label" },
  },
} as const satisfies { meta: PageMeta; hero: Hero; whiteLabel: { title: string; link: Cta } };
