import type { StaticImageData } from "next/image";
import companyImage from "@/assets/nav/company.webp";
import productsImage from "@/assets/nav/products.webp";
import servicesImage from "@/assets/nav/services.webp";
import solutionsImage from "@/assets/nav/solutions.webp";
import workImage from "@/assets/nav/work.webp";
import { company } from "@/content/site";
import type { Cta, Href } from "@/content/types";

export type NavItem = { label: string; href: Href; description?: string; badge?: string };

export type NavGroup = {
  heading: string;
  items: readonly NavItem[];
  /** Items run down this many rows, then into a new column. */
  rows?: number;
  /** Sits under the group before it, in the same column. */
  stack?: boolean;
  /** A "View all" link under the group. */
  all?: Cta;
};

/** The picture card on the left of a panel: what the menu is about, in one line. */
export type NavFeature = {
  image: StaticImageData;
  alt: string;
  eyebrow: string;
  title: string;
  href: Href;
  /** The picture is a sample screen, so it carries a label saying so. */
  illustrative?: boolean;
};

export type NavMenu = {
  label: string;
  /** The menu's own page. Any page under it, or under one of its items, marks the menu as current. */
  href: Href;
  feature: NavFeature;
  groups: readonly NavGroup[];
};

// Labels and lines are written here rather than read from the product and
// service pages: the header is a client component, and importing those pages
// would ship all of their content to every visitor. Keep names in step with
// src/content/products and src/content/services.
//
// Offerings and Products show a few clear paths, not every page: the two lead
// offers, the free check and one way into custom builds. Every service and
// product is still listed on /services and /products.
const offerings = {
  label: "Offerings",
  href: "/services",
  feature: {
    image: servicesImage,
    alt: "A line drawing of a website in a browser window and an app on a phone, with a glowing code tag and an AI spark beside them.",
    eyebrow: "For agencies",
    title: "Too much work for your team? We build it. You deliver it as yours.",
    href: "/white-label",
  },
  groups: [
    {
      heading: "For agencies and partners",
      items: [
        { label: "White-label development", href: "/white-label", description: "We build sites and apps; you hand them over under your brand" },
        { label: "For CAs & Tally partners", href: "/partners", description: "Introduce a client; we build it, the books stay in Tally" },
      ],
    },
    {
      heading: "Free check",
      stack: true,
      items: [
        {
          label: "Does ChatGPT recommend you?",
          // Typed routes do not cover an anchor on a dynamic page; the id is on the page's closing section.
          href: "/services/ai-search-visibility#visibility-check" as Href,
          description: "We ask AI tools what your buyers ask, and show who they name",
          badge: "Free",
        },
      ],
    },
    {
      heading: "Custom builds",
      items: [{ label: "Websites, apps and software", href: "/services", description: "Sites, mobile apps, custom software and AI agents, built for you" }],
    },
  ],
} as const satisfies NavMenu;

const products = {
  label: "Products",
  href: "/products",
  feature: {
    image: productsImage,
    alt: "Product icons, for chat, leads, dashboard, store and assistant, linked by glowing violet lines to one shared core.",
    eyebrow: "For traders and distributors",
    title: "Your sales, stock and invoices, run on WhatsApp.",
    href: "/products/whatsapp-agent",
  },
  groups: [
    {
      heading: "For traders, distributors and manufacturers",
      items: [
        { label: "Chat OS", href: "/products/whatsapp-agent", description: "Takes WhatsApp orders: checks stock, sends quotes, raises invoices" },
        { label: "Business OS", href: "/products/business-os", description: "Quotes, orders, stock and GST invoices in one system" },
      ],
      all: { label: "View all products", href: "/products" },
    },
  ],
} as const satisfies NavMenu;

const industries = {
  label: "Industries",
  href: "/industries",
  feature: {
    image: solutionsImage,
    alt: "Six industry icons, retail, manufacturing, healthcare, real estate, logistics and education, in orbit around a glowing violet globe.",
    eyebrow: "Industries",
    title: "Your industry: what we would build first.",
    href: "/industries",
  },
  groups: [
    {
      heading: "By industry",
      rows: 3,
      items: [
        { label: "Manufacturing & distribution", href: "/industries/manufacturing", description: "Quote to cash in one system, with GST" },
        { label: "Retail & e-commerce", href: "/industries/retail", description: "Stores, cart reminders and WhatsApp help" },
        { label: "Exports & trade", href: "/industries/exports", description: "A site buyers trust, and replies while you sleep" },
        { label: "Real estate & construction", href: "/industries/real-estate", description: "Project-led sites and one list of enquiries" },
        { label: "Education", href: "/industries/education", description: "Searchable sites and answers from your documents" },
        { label: "Healthcare & insurance", href: "/industries/healthcare", description: "Clear answers and lighter paperwork" },
      ],
      all: { label: "View all industries", href: "/industries" },
    },
  ],
} as const satisfies NavMenu;

// A few strong case studies, by hand, so the menu doesn't load every case.
const work = {
  label: "Work",
  href: "/work",
  feature: {
    image: workImage,
    alt: "Line-drawn website, store and app frames laid out in perspective, with one lit in violet.",
    eyebrow: "Case studies",
    title: "Real projects for real clients, each one written up.",
    href: "/work",
  },
  groups: [
    {
      heading: "Featured work",
      rows: 3,
      items: [
        { label: "Material Matters", href: "/work/material-matters", description: "One ERP for quotes, invoices, buying and the store" },
        { label: "Material Matters eStore", href: "/work/material-matters-estore", description: "Office chairs online, with GST prices" },
        { label: "SAGA PowerTrack", href: "/work/powertrack", description: "A store for India, with checkout tested first" },
        { label: "The Sixty One", href: "/work/whatsapp-assistant", description: "Product news and answers in one WhatsApp chat" },
        { label: "Enquires CRM", href: "/work/enquires-crm", description: "AI turns emails, chats and voice notes into leads" },
        { label: "The Box Co", href: "/work/the-box-co", description: "A packaging factory's rates on every product" },
      ],
      all: { label: "View all work", href: "/work" },
    },
    {
      heading: "By service",
      items: [
        { label: "AI agents", href: "/work?service=ai-agents", description: "WhatsApp, CRM and research agents" },
        { label: "Websites & web apps", href: "/work?service=web-platforms", description: "Stores, brand sites and portals" },
        { label: "Mobile apps", href: "/work?service=mobile-apps", description: "Android and iPhone apps" },
        { label: "Custom software", href: "/work?service=custom-software", description: "ERPs, admin panels and CRMs" },
      ],
    },
  ],
} as const satisfies NavMenu;

const company_ = {
  label: "Company",
  href: "/about",
  feature: {
    image: companyImage,
    alt: "A dotted world map with India, the UAE, Canada and the US lit in violet, and arcs from New Delhi to Dubai, Saint John and the US.",
    eyebrow: "Company",
    title: "Offices in New Delhi and Saint John. Clients in four countries.",
    href: "/about",
  },
  groups: [
    {
      heading: "Company",
      items: [
        { label: "About", href: "/about", description: "Who we are, our founder and the standards we build to" },
        { label: "How we work", href: "/process", description: "From first call to launch, step by step" },
        { label: "Offices", href: "/locations", description: "New Delhi and Saint John" },
      ],
    },
    {
      heading: "Resources",
      items: [
        { label: "Insights", href: "/insights", description: "Articles from our team" },
        { label: "Security", href: "/security", description: "How we keep your data and code safe" },
        { label: "NDA", href: "/nda", description: "What stays confidential, and how to ask for one" },
      ],
    },
  ],
} as const satisfies NavMenu;

export const navigation = {
  label: "Main",
  homeLabel: `${company.name} home`,
  skipLink: "Skip to content",
  // In order across the header.
  menus: [offerings, products, industries, work, company_],
  cta: { label: "Start a project", href: "/contact" },
  // The line along the bottom of every open panel.
  help: { text: "Not sure where to start? Tell us the problem; we reply within one business day.", link: { label: "Book a call", href: company.bookingUrl } },
  illustrative: "Illustrative",
  mobile: {
    open: "Open menu",
    close: "Close menu",
    contact: "Talk to us",
    email: { label: company.email.general, href: `mailto:${company.email.general}` },
    phone: { label: company.phone.display, href: `tel:${company.phone.tel}` },
  },
} as const;
