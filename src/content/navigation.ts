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

const products = {
  label: "Products",
  href: "/products",
  feature: {
    image: productsImage,
    alt: "Product icons, for chat, leads, dashboard, store and assistant, linked by glowing violet lines to one shared core.",
    eyebrow: "WhatsApp Agent",
    title: "Answers your customers on WhatsApp, day and night.",
    href: "/products/whatsapp-agent",
  },
  groups: [
    {
      heading: "Ready-made systems",
      rows: 3,
      items: [
        {
          label: "WhatsApp Agent",
          href: "/products/whatsapp-agent",
          description: "Answers customers on WhatsApp, day and night",
        },
        {
          label: "Voice Agent",
          href: "/products/voice-agent",
          description: "Answers your phone calls and books visits, 24/7",
          badge: "New",
        },
        { label: "Lead Desk", href: "/products/lead-desk", description: "Every enquiry in one place, sorted and followed up" },
        { label: "Business OS", href: "/products/business-os", description: "Quotes, orders, stock and invoices in one system" },
        {
          label: "Store Engine",
          href: "/products/store-engine",
          description: "An online store with payments, shipping and an admin",
        },
        {
          label: "Team Assistant",
          href: "/products/team-assistant",
          description: "Ask your company's files a question, get a sourced answer",
        },
      ],
      all: { label: "View all products", href: "/products" },
    },
  ],
} as const satisfies NavMenu;

const services = {
  label: "Services",
  href: "/services",
  feature: {
    image: servicesImage,
    alt: "A line drawing of a website in a browser window and an app on a phone, with a glowing code tag and an AI spark beside them.",
    eyebrow: "Services",
    title: "Websites, apps, software and AI agents, from one team.",
    href: "/services",
  },
  groups: [
    {
      heading: "Build and automate",
      rows: 2,
      items: [
        {
          label: "AI agents & automation",
          href: "/services/ai-agents",
          description: "AI helpers that do repeat work inside your tools",
        },
        {
          label: "Websites & web apps",
          href: "/services/web-platforms",
          description: "Sites, stores and portals that bring customers",
        },
        { label: "Mobile apps", href: "/services/mobile-apps", description: "iPhone and Android apps from one codebase" },
        { label: "Custom software", href: "/services/custom-software", description: "ERP, CRM, dashboards and integrations" },
      ],
      all: { label: "View all services", href: "/services" },
    },
    {
      heading: "Get found",
      items: [
        {
          label: "AI search visibility",
          href: "/services/ai-search-visibility",
          description: "Get named by ChatGPT, Gemini and Google AI (AEO & GEO)",
          badge: "New",
        },
      ],
    },
    {
      heading: "For agencies",
      stack: true,
      items: [{ label: "White-label engineering", href: "/white-label", description: "We build under your brand, under NDA" }],
    },
  ],
} as const satisfies NavMenu;

const solutions = {
  label: "Solutions",
  href: "/solutions",
  feature: {
    image: solutionsImage,
    alt: "Six industry icons, retail, manufacturing, healthcare, real estate, logistics and education, in orbit around a glowing violet globe.",
    eyebrow: "Solutions",
    title: "Your industry, your team: what we would build first.",
    href: "/solutions",
  },
  groups: [
    {
      heading: "By industry",
      rows: 3,
      items: [
        { label: "Retail & e-commerce", href: "/solutions#retail", description: "Stores, cart reminders and WhatsApp help" },
        {
          label: "Real estate & construction",
          href: "/solutions#real-estate",
          description: "Project-led sites and one list of enquiries",
        },
        {
          label: "Manufacturing & distribution",
          href: "/solutions#manufacturing",
          description: "Quote to cash in one system, with GST",
        },
        { label: "Exports & trade", href: "/solutions#exports", description: "A site buyers trust, and replies while you sleep" },
        { label: "Education", href: "/solutions#education", description: "Searchable sites and answers from your documents" },
        {
          label: "Healthcare & insurance",
          href: "/solutions#healthcare",
          description: "Clear answers and lighter paperwork",
        },
      ],
      all: { label: "View all industries", href: "/solutions#by-industry" },
    },
    {
      heading: "By team",
      items: [
        { label: "Sales", href: "/solutions#sales", description: "Every enquiry caught and followed up" },
        { label: "Customer support", href: "/solutions#support", description: "Answers on WhatsApp, day and night" },
        { label: "Operations", href: "/solutions#operations", description: "Quotes, stock and invoices on one screen" },
        { label: "Marketing", href: "/solutions#marketing", description: "A site that converts and gets named by AI" },
      ],
      all: { label: "View all teams", href: "/solutions#by-team" },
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
        {
          label: "Material Matters",
          href: "/work/material-matters",
          description: "One ERP for quotes, invoices, buying and the store",
        },
        { label: "SAGA PowerTrack", href: "/work/powertrack", description: "A store for India, with checkout tested first" },
        {
          label: "The Sixty One",
          href: "/work/whatsapp-assistant",
          description: "Product news and answers in one WhatsApp chat",
        },
        {
          label: "Enquires CRM",
          href: "/work/enquires-crm",
          description: "AI turns emails, chats and voice notes into leads",
        },
        { label: "Abhimgaao", href: "/work/abhimgaao", description: "A grocery ordering app for a kirana store" },
        {
          label: "IIT Roorkee lab",
          href: "/work/iitr-built-environment-lab",
          description: "Fatigue-detection research and a lab website",
        },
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
    title: "Offices in New Delhi, Ludhiana and Saint John. Clients in four countries.",
    href: "/about",
  },
  groups: [
    {
      heading: "Company",
      items: [
        { label: "About", href: "/about", description: "Who we are and how we work" },
        { label: "How we work", href: "/process", description: "From first call to launch, step by step" },
        { label: "Careers", href: "/careers", description: "Open roles and how to apply" },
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
  menus: [products, services, solutions, work, company_],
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
