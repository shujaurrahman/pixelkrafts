import { ctas } from "@/content/global";
import type { Hero, PageMeta } from "@/content/types";

export const productsHub = {
  meta: {
    title: "AI products we can build for your business",
    description:
      "AI systems we can build for your business: WhatsApp agents, phone agents, lead inboxes, order and invoice systems, online stores and company search.",
  },
  hero: {
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Products", href: "/products" },
    ],
    heading: "AI products we can build",
    accent: "for your business.",
    lede: "Pick a starting point. We build it around your data, your brand and your rules.",
    cta: ctas.primary,
    secondaryCta: ctas.call,
  },
} as const satisfies { meta: PageMeta; hero: Hero };
