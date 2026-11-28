import { ctas } from "@/content/global";
import type { Hero, PageMeta } from "@/content/types";

export const productsHub = {
  meta: {
    title: "Ready-made AI products for business",
    description:
      "Visibility OS, Chat OS, Voice OS, Lead OS, Business OS, Commerce OS and Team Brain: seven ready-made AI systems, set up for your business in weeks.",
  },
  hero: {
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Products", href: "/products" },
    ],
    eyebrow: "Products",
    eyebrowDetail: "Seven ready-made systems",
    heading: "Tools we already built.",
    accent: "Set up for your business.",
    lede: "Most of these products started as a real system for a real client. We set each one up with your data, your brand and your rules, so you skip months of building from scratch.",
    cta: ctas.primary,
    secondaryCta: ctas.call,
  },
  list: {
    eyebrow: "The products",
    heading: "Pick the problem you want gone",
    lede: "Every product works alone, and they work even better together.",
    featured: "Newest product",
    asks: "Asks seven AI assistants",
    see: "See",
    service: { label: "Pair it with our AI search visibility service", href: "/services/ai-search-visibility" },
  },
  compare: {
    eyebrow: "Product or service?",
    heading: "Two ways to work with us",
    items: [
      {
        title: "A product",
        body: "Something we have already designed and built. We set it up for you, so it is faster and costs less. Best when your problem looks like one on this page.",
        points: ["Live in weeks, not months", "Tested by your team before launch", "Shaped to your brand and rules"],
        link: { label: "You are on the right page", href: "/products" },
      },
      {
        title: "A service",
        body: "Something we build from scratch, just for you. Best when your problem is unusual, or you need a website, app or system that does not exist yet.",
        points: ["Built around how you work", "AI, web, mobile and software", "Shipped one piece at a time"],
        link: { label: "See our services", href: "/services" },
      },
    ],
  },
} as const satisfies {
  meta: PageMeta;
  hero: Hero;
  list: {
    eyebrow: string;
    heading: string;
    lede: string;
    featured: string;
    asks: string;
    see: string;
    service: { label: string; href: "/services/ai-search-visibility" };
  };
  compare: {
    eyebrow: string;
    heading: string;
    items: readonly { title: string; body: string; points: readonly string[]; link: { label: string; href: "/products" | "/services" } }[];
  };
};
