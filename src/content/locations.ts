import type { Route } from "next";
import { ctas, nextSteps } from "@/content/global";
import { company, type Office } from "@/content/site";
import type {
  CaseSlug,
  Cta,
  FaqItem,
  Hero,
  LocationSlug,
  NextSteps,
  OfferingSlug,
  PageMeta,
  Section,
  TitledItem,
} from "@/content/types";

export type { LocationSlug } from "@/content/types";

export type LocationHref = Route<`/locations/${LocationSlug}`>;

/**
 * One office page under /locations. Every page says what we build from that
 * office, where it is, which products and services fit businesses there, real
 * case studies tied to the country, and a local FAQ.
 *
 * Honesty: case studies are never presented as clients in the city unless the
 * case study itself names the city. Indian cases are "work for Indian
 * businesses"; only Edificio names Canada.
 */
export type Location = {
  slug: LocationSlug;
  office: Office;
  meta: PageMeta;
  hero: Hero;
  /** One line for the hub card and the footer list. */
  summary: string;
  /** What we build from this office, each linked to the page that explains it. */
  build: Section<TitledItem> & { eyebrow: string };
  /** Products and services that fit businesses here, as cards. */
  offerings: { eyebrow: string; heading: string; lede: string; slugs: readonly OfferingSlug[] };
  /** Case studies genuinely tied to this country or city. */
  cases: { eyebrow: string; heading: string; lede: string; slugs: readonly CaseSlug[] };
  /** The office block: how to visit, and what to expect. */
  visit: { heading: string; lede: string; notes: readonly string[] };
  faq: Section<FaqItem>;
  /** For the ProfessionalService structured data. */
  schema: {
    name: string;
    description: string;
    areaServed: readonly string[];
    /** Only for offices that keep India hours; Saint John leaves it out. */
    openingHours?: { days: readonly string[]; opens: string; closes: string };
  };
};

const indiaHours = {
  days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  opens: "10:00",
  closes: "18:00",
} as const;

// Shared answers, so every page states these facts the same way.
const priceAnswer =
  "Every project gets a fixed plan and price in writing within 48 hours of your brief. The price depends on what you need, not on which city you are in, and you decide before any work starts.";
const ownershipAnswer =
  "You do. Code, hosting and accounts are set up in your name from day one, and the rights to the delivered work transfer to you once you have paid in full.";

const [newDelhiOffice, saintJohnOffice] = company.offices;

export const locations = [
  {
    slug: "new-delhi",
    office: newDelhiOffice,
    meta: {
      title: "Custom software development company in Delhi",
      description:
        "PixelKrafts' head office is at WeWork Aerocity, New Delhi. We build AI agents, custom software, ERPs, websites and apps for Delhi NCR.",
    },
    hero: {
      breadcrumb: [
        { label: "Home", href: "/" },
        { label: "Locations", href: "/locations" },
        { label: "New Delhi", href: "/locations/new-delhi" },
      ],
      eyebrow: "Head office",
      eyebrowDetail: "New Delhi · India",
      heading: "Custom software and AI agents,",
      accent: "built in New Delhi.",
      lede: "Our head office is at WeWork, Aerocity. From here we build AI agents, custom software, websites and mobile apps for businesses in Delhi NCR, across India and abroad. You get a fixed plan and price within 48 hours.",
      cta: ctas.primary,
      secondaryCta: ctas.call,
    },
    summary: "Our head office, at WeWork Aerocity. Custom software, ERPs, AI agents and websites.",
    build: {
      eyebrow: "What we build here",
      heading: "Software that runs a business, not just a website",
      lede: "For companies that sell to other companies: long quotes, big catalogues, many enquiries and a team that needs one system.",
      items: [
        {
          title: "ERP and back-office software",
          body: "Quotes, orders, stock, GST invoices and payments in one system the whole team uses.",
          link: { label: "See Business OS", href: "/products/business-os" },
        },
        {
          title: "Custom software built around your team",
          body: "CRMs, dashboards, portals and integrations, shaped around how your people already work.",
          link: { label: "Custom software development", href: "/services/custom-software" },
        },
        {
          title: "AI agents for sales and support",
          body: "AI that answers enquiries, sorts leads and drafts follow-ups, and asks a person before anything risky.",
          link: { label: "AI agent development", href: "/services/ai-agents" },
        },
        {
          title: "Getting named in AI answers",
          body: "We check whether ChatGPT, Gemini and Google AI name your business, and publish clear facts they can trust.",
          link: { label: "AI search visibility (AEO and GEO)", href: "/services/ai-search-visibility" },
        },
      ],
    },
    offerings: {
      eyebrow: "Products and services",
      heading: "Where Delhi businesses usually start",
      lede: "A ready-made product if one fits, or a build from scratch if it does not.",
      slugs: ["custom-software", "ai-agents", "business-os", "lead-desk", "web-platforms", "ai-search-visibility"],
    },
    cases: {
      eyebrow: "Proof",
      heading: "Work in New Delhi and across India",
      lede: "Material Matters, SAGA's distributor in New Delhi, runs its ERP and its online store on software we built. The rest are projects for other Indian companies.",
      slugs: ["material-matters", "material-matters-estore", "enquires-crm", "eubiq", "powertrack"],
    },
    visit: {
      heading: "Visit our head office",
      lede: "WeWork Worldmark 6A sits in Aerocity, next to Delhi's airport.",
      notes: [
        "Book a call first, so your lead is in the office when you arrive.",
        "Most projects never need a visit: you get a preview link on every build day.",
      ],
    },
    faq: {
      heading: "Questions from Delhi businesses",
      items: [
        {
          q: "Can I meet your team in New Delhi?",
          a: "Yes. Our head office is at WeWork, 3rd Floor, Worldmark 6A, Aerocity, New Delhi 110037. Book a call first so your lead is there. Our hours are Monday to Saturday, 10:00 to 18:00.",
          link: ctas.call,
        },
        {
          q: "Have you worked with companies in Delhi?",
          a: "Yes. Material Matters, a workplace furniture distributor in New Delhi, runs its quotes, GST invoices, purchase orders and its office-chair store on an ERP and a store we built.",
          link: { label: "See the Material Matters case study", href: "/work/material-matters" },
        },
        {
          q: "Do you only work with companies in Delhi NCR?",
          a: "No. New Delhi is our head office, but we work with clients across India and in the UAE, Canada and the US. Projects run on calls and a preview link on every build day, so you do not need to visit.",
        },
        {
          q: "Can you build an ERP with GST invoices for my company?",
          a: "Yes. Business OS handles quotes, orders, stock, GST invoices, purchase orders and payments, set up with your data. If you need something it does not do, we build it as custom software.",
          link: { label: "See Business OS", href: "/products/business-os" },
        },
        {
          q: "How much does custom software cost in Delhi?",
          a: priceAnswer,
        },
        {
          q: "How fast can you start?",
          a: "A named lead replies within 1 business day. Small projects can be handed over in as little as 7 days, and bigger systems ship a new release every week.",
          link: ctas.process,
        },
        { q: "Who owns the software you build?", a: ownershipAnswer },
      ],
    },
    schema: {
      name: `${company.name} New Delhi (head office)`,
      description:
        "Head office of PixelKrafts, an AI-native software company. Custom software, ERPs, AI agents, websites and mobile apps for businesses in Delhi NCR and across India.",
      areaServed: ["New Delhi", "Delhi NCR", "India"],
      openingHours: indiaHours,
    },
  },
  {
    slug: "saint-john",
    office: saintJohnOffice,
    meta: {
      title: "White-label software and AI development in Saint John, NB",
      description:
        "PixelKrafts has an office at 120 University Avenue, Saint John, NB. We build websites, apps and AI agents for agencies under their brand, and check for free whether ChatGPT recommends your business.",
    },
    hero: {
      breadcrumb: [
        { label: "Home", href: "/" },
        { label: "Locations", href: "/locations" },
        { label: "Saint John", href: "/locations/saint-john" },
      ],
      eyebrow: "Office",
      eyebrowDetail: "Saint John · New Brunswick · Canada",
      heading: "Developers for your agency,",
      accent: "and a free AI check for businesses.",
      lede: "Does your agency sell websites, apps and AI, but have no developers? We build it under your brand and NDA, and you keep the client. Run a business instead? Start with a free check of whether ChatGPT recommends you.",
      cta: ctas.whiteLabel,
      secondaryCta: { label: "Get the free AI check", href: "/services/ai-search-visibility" },
    },
    summary: "Our Canadian office. White-label builds for agencies, and a free AI check for businesses.",
    build: {
      eyebrow: "What we build here",
      heading: "For agencies and businesses in North America",
      lede: "Agencies get developers without hiring. Businesses find out whether AI recommends them.",
      items: [
        {
          title: "White-label builds for agencies",
          body: "No developers on your team? We build websites, apps and AI agents under your brand and NDA. You keep the client and set your own margin.",
          link: { label: "White-label development", href: "/white-label" },
        },
        {
          title: "Free check: does ChatGPT recommend your business?",
          body: "We ask ChatGPT and other AI tools what your buyers ask. You see who they name, and what to fix first.",
          link: { label: "AI search visibility (AEO and GEO)", href: "/services/ai-search-visibility" },
        },
        {
          title: "Websites in two languages",
          body: "Every page in both languages, with a switch between them. We built GLER's site with all its text in English and Russian.",
          link: { label: "See the GLER case study", href: "/work/gler" },
        },
        {
          title: "AI agents and an AI phone receptionist",
          body: "AI that answers calls and messages, books visits and passes hard cases to a person.",
          link: { label: "See Voice OS", href: "/products/voice-agent" },
        },
      ],
    },
    offerings: {
      eyebrow: "Products and services",
      heading: "Where Canadian businesses usually start",
      lede: "A ready-made product if one fits, or a build from scratch if it does not.",
      slugs: ["ai-search-visibility", "web-platforms", "ai-agents", "voice-agent", "custom-software", "mobile-apps"],
    },
    cases: {
      eyebrow: "Proof",
      heading: "Work in Canada",
      lede: "A delivered project for a company that works in Canada. The case study names the client and what we built.",
      slugs: ["edificio-construction"],
    },
    visit: {
      heading: "Our Saint John office",
      lede: "120 University Avenue, Saint John, New Brunswick.",
      notes: [
        "Book a call first, so we can plan the meeting around you.",
        "Our hours are India time (UTC+5:30), 8.5 to 9.5 hours ahead of Saint John.",
      ],
    },
    faq: {
      heading: "Questions from Canadian businesses",
      items: [
        {
          q: "Do you have an office in Canada?",
          a: "Yes. Our Canadian office is at 120 University Avenue, Saint John, NB E2K 1Z3. Our head office is in New Delhi, India.",
        },
        {
          q: "Have you worked with Canadian companies?",
          a: "Yes. We built the website of Edificio Construction Management, a design-build firm in Mississauga, Saint John and Atlanta.",
          link: { label: "See the Edificio case study", href: "/work/edificio-construction" },
        },
        {
          q: "How do the time zones work?",
          a: "Our office hours are Monday to Saturday, 10:00 to 18:00 India time (UTC+5:30), which is 8.5 to 9.5 hours ahead of Saint John. Book calls on our booking page, and your lead sends a preview link on every build day.",
          link: ctas.call,
        },
        {
          q: "Do you work with agencies under their brand?",
          a: "Yes. We build websites, apps and AI agents for marketing and design agencies under their brand and NDA. We never contact your client unless you ask, and you set your own margin.",
          link: { label: "See how white-label works", href: "/white-label" },
        },
        {
          q: "What is the free AI check?",
          a: "We ask ChatGPT and the other AI tools your buyers use the questions your buyers ask. You see which tools name you, which name your competitors, and a short list of what to fix first.",
          link: { label: "See AI search visibility", href: "/services/ai-search-visibility" },
        },
        {
          q: "Can you build a website in English and French?",
          a: "Yes, we build sites with every page in two languages and a switch between them. GLER's site has all 481 text items in English and Russian. You give us or approve the French text.",
        },
        { q: "How much does a project cost?", a: priceAnswer },
        { q: "Who owns the code and accounts?", a: ownershipAnswer },
      ],
    },
    schema: {
      name: `${company.name} Saint John`,
      description:
        "Canadian office of PixelKrafts. White-label websites, apps and AI agents for agencies, and AI search visibility for businesses in New Brunswick, across Canada and in the US.",
      areaServed: ["Saint John", "New Brunswick", "Canada", "United States"],
    },
  },
] as const satisfies readonly Location[];

export const locationHref = (slug: LocationSlug): LocationHref => `/locations/${slug}`;

/** For the footer and other link lists: the city, linked to its page. Head office first. */
export const locationLinks = locations.map(({ slug, office }) => ({
  label: office.city,
  href: locationHref(slug),
})) satisfies readonly Cta[];

type LocationsHub = {
  meta: PageMeta;
  hero: Hero;
  offices: { heading: string; lede: string; linkLabel: string };
  reach: Section<TitledItem>;
  nextSteps: NextSteps;
};

export const locationsHub = {
  meta: {
    title: "Our offices: New Delhi and Saint John",
    description:
      "PixelKrafts has its head office in New Delhi, India, and an office in Saint John, Canada. See what we build from each and how to visit.",
  },
  hero: {
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Locations", href: "/locations" },
    ],
    eyebrow: "Locations",
    eyebrowDetail: "New Delhi · Saint John",
    heading: "Two offices.",
    accent: "One named lead for your project.",
    lede: "Our head office is in New Delhi, with a second office in Saint John, Canada. Wherever you are, one named lead runs your project from first reply to handover.",
    cta: ctas.primary,
    secondaryCta: ctas.call,
  },
  offices: {
    heading: "Pick your nearest office",
    lede: "Each page shows what we build there, the address and local answers.",
    linkLabel: "See the office",
  },
  reach: {
    heading: "Clients in four countries",
    lede: "You do not need to be near an office. Most projects run on calls, with a preview link on every build day.",
    items: [
      { title: "India", body: "ERPs, stores, apps and AI agents for Indian companies.", link: { label: "See work", href: "/work" } },
      { title: "United Arab Emirates", body: "Brand websites and a WhatsApp agent for a group in Dubai.", link: { label: "See the case study", href: "/work/61dxb" } },
      { title: "Canada and the US", body: "A website for a design-build firm in Mississauga, Saint John and Atlanta.", link: { label: "See the case study", href: "/work/edificio-construction" } },
    ],
  },
  nextSteps,
} as const satisfies LocationsHub;
