import { company } from "@/content/site";
import type { Cta, NextSteps, PageMeta } from "@/content/types";

type SiteMeta = PageMeta & {
  titleTemplate: string;
  defaultTitle: string;
  ogImageLine: readonly [string, string];
  ogImageAlt: string;
  lang: string;
};

// The link-preview image repeats the home hero's line: plain, then accent.
const ogImageLine = ["The AI-native software company,", "built to grow your business."] as const;

// The defaults for any page without its own title and description. Page
// titles are written without the brand, because the template adds it.
export const siteMeta = {
  title: "AI-native software company",
  description:
    "AI agents, ready-made AI products, websites, mobile apps, custom software and AI search visibility (AEO and GEO) for growing businesses in India, the UAE, Canada and the US.",
  titleTemplate: `%s · ${company.name}`,
  defaultTitle: `${company.name} · AI-native software company`,
  ogImageLine,
  ogImageAlt: `${company.name} wordmark with the line '${ogImageLine.join(" ")}'`,
  // Indian English: the head office and most clients are in India.
  lang: "en-IN",
} as const satisfies SiteMeta;

const organizationId = `${company.url}/#organization`;

type Postal = (typeof company.offices)[number]["postal"];

const postalAddress = (postal: Postal) => ({
  "@type": "PostalAddress",
  streetAddress: postal.street,
  addressLocality: postal.locality,
  addressRegion: postal.region,
  postalCode: postal.code,
  addressCountry: postal.country,
});

// "New Delhi" → "new-delhi", the slug of the office's page under /locations.
const officeSlug = (city: string) => city.toLowerCase().replaceAll(" ", "-");

// Organization structured data. Add a founding date or headcount only once the
// owner confirms them.
export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": organizationId,
  name: company.name,
  legalName: company.legalName,
  url: company.url,
  email: company.email.general,
  telephone: company.phone.tel,
  description: siteMeta.description,
  address: company.offices.map(({ postal }) => postalAddress(postal)),
  // Each office, joined by @id to the ProfessionalService data on its /locations page.
  location: company.offices.map((office) => ({
    "@type": "Place",
    "@id": `${company.url}/locations/${officeSlug(office.city)}#office`,
    name: `${company.name} ${office.city}`,
    address: postalAddress(office.postal),
    hasMap: office.map,
  })),
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: company.email.general,
    telephone: company.phone.tel,
    areaServed: ["IN", "AE", "CA", "US"],
    availableLanguage: ["English"],
  },
  areaServed: ["India", "United Arab Emirates", "Canada", "United States"].map((name) => ({ "@type": "Country", name })),
  knowsAbout: [
    "AI agent development",
    "WhatsApp AI agents",
    "AI voice agents",
    "Answer engine optimisation (AEO)",
    "Generative engine optimisation (GEO)",
    "Website development",
    "Mobile app development",
    "Custom software development",
    "ERP and CRM software",
  ],
  logo: `${company.url}/icon-512.png`,
  image: `${company.url}/icon-512.png`,
  sameAs: company.socials.map(({ url }) => url),
  // Joined by @id to the Organization on xterraedze.com.
  parentOrganization: {
    "@type": "Organization",
    "@id": `${company.parent.url}#organization`,
    name: company.parent.name,
    legalName: company.parent.legalName,
    url: company.parent.url,
  },
} as const;

// Pages name the company as author, publisher, creator or provider through this
// reference, so search engines join them to the one Organization above.
export const organizationRef = {
  "@type": "Organization",
  "@id": organizationId,
  name: company.name,
  url: company.url,
} as const;

export const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${company.url}/#website`,
  url: company.url,
  name: company.name,
  inLanguage: siteMeta.lang,
  publisher: { "@id": organizationId },
} as const;

export const ctas = {
  primary: { label: "Start a project", href: "/contact" },
  call: { label: "Book a call", href: company.bookingUrl },
  process: { label: "See how a week works", href: "/process" },
  whiteLabel: { label: "Start a confidential conversation", href: "/contact?type=white-label" },
} as const satisfies Record<string, Cta>;

export const labels = {
  illustrative: "Illustrative",
  illustrativeNote: "Screens marked Illustrative are examples, not client data.",
  illustrativeScreen: "Illustrative screen · sample data",
  examplePattern: "Example pattern",
  opensInNewTab: "(opens in a new tab)",
  openInMaps: "Open in Google Maps",
  // The title of the key-facts panel in a page hero and on a case study.
  keyFacts: "At a glance",
} as const;

// The closing band on every page, word for word. White-label pages swap the
// primary for ctas.whiteLabel; the contact page shows the steps without buttons.
export const nextSteps = {
  eyebrow: "Start here",
  heading: "Three simple steps to get started",
  lede: "Tell us your problem in your own words. You do not need to know anything technical. If we are not the right fit, we say so in our first reply.",
  items: [
    {
      when: "Today",
      title: "Tell us the problem",
      body: "Fill in a short form or message us on WhatsApp. Plain words are fine.",
    },
    {
      when: "Within 1 business day",
      title: "A named lead replies",
      body: "With questions, or a time to talk it through on a call.",
    },
    {
      when: "Within 48 hours",
      title: "A fixed plan and price",
      body: "What we will build, by when, and what it costs. Then you decide.",
    },
  ],
  cta: ctas.primary,
  secondaryCta: ctas.call,
} as const satisfies NextSteps;

type NotFoundPage = {
  meta: PageMeta;
  eyebrow: string;
  heading: string;
  lede: string;
  links: readonly Cta[];
  cta: Cta;
};

export const notFoundPage = {
  meta: {
    title: "Page not found",
    description:
      "This page does not exist. Go to the home page, our products, our services or our work, or start a project.",
  },
  eyebrow: "Page not found",
  heading: "This page does not exist.",
  lede: "The link may be old, or the page moved in our redesign.",
  links: [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
  ],
  cta: ctas.primary,
} as const satisfies NotFoundPage;
