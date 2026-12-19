import type { Route } from "next";
import { ctas } from "@/content/global";
import { company, type Office } from "@/content/site";
import type { CaseSlug, Cta, FaqItem, Hero, LocationSlug, OfferingSlug, PageMeta } from "@/content/types";

type LocationHref = Route<`/locations/${LocationSlug}`>;

/**
 * One office page under /locations: where it is, the work behind it, what we build
 * from there and a few local answers.
 *
 * Honesty: a project is called local only when its own page names the city.
 */
export type Location = {
  slug: LocationSlug;
  office: Office;
  meta: PageMeta;
  hero: Hero;
  work: { heading: string; slugs: readonly CaseSlug[] };
  build: { heading: string; slugs: readonly OfferingSlug[] };
  faq: readonly FaqItem[];
  /** For the ProfessionalService structured data. */
  schema: {
    name: string;
    description: string;
    areaServed: readonly string[];
    /** Only for offices that keep India hours; Saint John leaves it out. */
    openingHours?: { days: readonly string[]; opens: string; closes: string };
  };
};

const crumb = { label: "Offices", href: "/locations" } as const satisfies Cta;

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
      breadcrumb: [crumb, { label: "New Delhi", href: "/locations/new-delhi" }],
      heading: "Custom software and AI,",
      accent: "built in New Delhi.",
      lede: "Our head office is in Aerocity. Business systems, AI agents, websites and apps start here.",
      cta: ctas.primary,
      secondaryCta: ctas.call,
    },
    work: {
      heading: "Work in New Delhi and across India",
      slugs: ["material-matters", "zivaana"],
    },
    build: {
      heading: "What Delhi companies ask us for",
      slugs: ["custom-software", "ai-agents", "web-platforms", "ai-search-visibility"],
    },
    faq: [
      {
        q: "Can I meet your team in New Delhi?",
        a: "Yes. We are at WeWork, 3rd Floor, Worldmark 6A, Aerocity, New Delhi 110037, Monday to Saturday, 10:00 to 18:00. Book a call first, so your lead is in the office.",
        link: ctas.call,
      },
      {
        q: "Can you build an ERP with GST invoices?",
        a: "Yes. We built one for Material Matters, a workplace furniture distributor in New Delhi. It runs their quotes, GST invoices, purchase orders and online store.",
        link: { label: "See the project", href: "/work/material-matters" },
      },
      {
        q: "Do you only work in Delhi NCR?",
        a: "No. Our clients are across India, and in the UAE, Canada and the US. You get a preview link on every build day, so you never have to visit.",
      },
    ],
    schema: {
      name: `${company.name} New Delhi (head office)`,
      description:
        "Head office of PixelKrafts, an AI-native software company. Custom software, ERPs, AI agents, websites and mobile apps for businesses in Delhi NCR and across India.",
      areaServed: ["New Delhi", "Delhi NCR", "India"],
      openingHours: {
        days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "18:00",
      },
    },
  },
  {
    slug: "saint-john",
    office: saintJohnOffice,
    meta: {
      title: "White-label software and AI development in Saint John, NB",
      description:
        "PixelKrafts has an office at 120 University Avenue, Saint John, NB. We build websites, apps and AI agents for businesses, and for agencies under their own brand.",
    },
    hero: {
      breadcrumb: [crumb, { label: "Saint John", href: "/locations/saint-john" }],
      heading: "Websites, apps and AI,",
      accent: "from Saint John.",
      lede: "For companies in Canada and the US, and for agencies that need a team to build under their brand.",
      cta: ctas.primary,
      secondaryCta: ctas.call,
    },
    work: {
      heading: "Work in Canada",
      slugs: ["edificio-construction"],
    },
    build: {
      heading: "What we build from here",
      slugs: ["web-platforms", "mobile-apps", "ai-agents", "ai-search-visibility"],
    },
    faq: [
      {
        q: "Do you build for agencies under their brand?",
        a: "Yes. We work under your brand and your NDA, and you keep the client. We never contact them unless you ask.",
        link: { label: "See white-label", href: "/white-label" },
      },
      {
        q: "How do the time zones work?",
        a: "Our hours are Monday to Saturday, 10:00 to 18:00 India time, which is 8.5 to 9.5 hours ahead of Saint John. You wake up to a new preview link.",
        link: ctas.call,
      },
      {
        q: "Can you build a website in English and French?",
        a: "Yes. GLER's site runs in English and Russian, with every page in both. You give us or approve the French text.",
        link: { label: "See the project", href: "/work/gler" },
      },
    ],
    schema: {
      name: `${company.name} Saint John`,
      description:
        "Canadian office of PixelKrafts. Websites, apps and AI agents for businesses in New Brunswick, across Canada and in the US, and for agencies under their own brand.",
      areaServed: ["Saint John", "New Brunswick", "Canada", "United States"],
    },
  },
] as const satisfies readonly Location[];

export const locationHref = (slug: LocationSlug): LocationHref => `/locations/${slug}`;

export const locationsHub = {
  meta: {
    title: "Our offices: New Delhi and Saint John",
    description:
      "PixelKrafts has its head office in New Delhi, India, and an office in Saint John, Canada. See what we build from each and how to visit.",
  },
  hero: {
    heading: "New Delhi",
    accent: "and Saint John.",
    lede: "Two offices, with clients in India, the UAE, Canada and the US.",
  },
  work: {
    heading: "Work in both countries",
    slugs: ["material-matters", "edificio-construction"],
  },
} as const satisfies { meta: PageMeta; hero: Hero; work: { heading: string; slugs: readonly CaseSlug[] } };

/** The heading over the office cards on About, Contact and the hub. */
export const officesHeading = "Our offices";
