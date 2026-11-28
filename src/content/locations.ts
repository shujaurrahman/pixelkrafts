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
 * businesses"; only Edificio and Xterra Edze name Canada.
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

const [newDelhiOffice, ludhianaOffice, saintJohnOffice] = company.offices;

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
      slugs: ["material-matters", "material-matters-estore", "enquires-crm", "eubiq", "powertrack", "xterra-edze"],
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
    slug: "ludhiana",
    office: ludhianaOffice,
    meta: {
      title: "Website development company in Ludhiana",
      description:
        "PixelKrafts has an office on Ferozepur Road, Ludhiana. We build websites, online stores, ERPs and AI agents for Punjab's makers and shops.",
    },
    hero: {
      breadcrumb: [
        { label: "Home", href: "/" },
        { label: "Locations", href: "/locations" },
        { label: "Ludhiana", href: "/locations/ludhiana" },
      ],
      eyebrow: "Office",
      eyebrowDetail: "Ludhiana · Punjab",
      heading: "Websites, stores and software,",
      accent: "from our Ludhiana office.",
      lede: "Our Ludhiana office is at Noble Enclave, on Ferozepur Road. We build websites, online stores, ERPs, apps and AI agents for manufacturers, exporters and shops in Punjab and across India.",
      cta: ctas.primary,
      secondaryCta: ctas.call,
    },
    summary: "On Ferozepur Road. Websites, online stores, ERPs and WhatsApp agents.",
    build: {
      eyebrow: "What we build here",
      heading: "For businesses that make, export and sell",
      lede: "Factories, exporters, wholesalers and shops need buyers to find them, see every product and get a quick answer. That is what we build.",
      items: [
        {
          title: "Websites and product catalogues",
          body: "Every range on its own page, with an enquiry form that reaches the right person. Fast on a phone.",
          link: { label: "Website development", href: "/services/web-platforms" },
        },
        {
          title: "Online stores",
          body: "Payments, shipping, order updates and an admin your team runs without calling us.",
          link: { label: "See Store Engine", href: "/products/store-engine" },
        },
        {
          title: "Quotes, stock and GST invoices",
          body: "One system for orders, stock, GST invoices and purchase orders, instead of spreadsheets.",
          link: { label: "See Business OS", href: "/products/business-os" },
        },
        {
          title: "WhatsApp replies, day and night",
          body: "An AI agent that answers customers on WhatsApp, sends order updates and hands hard questions to a person.",
          link: { label: "See WhatsApp Agent", href: "/products/whatsapp-agent" },
        },
      ],
    },
    offerings: {
      eyebrow: "Products and services",
      heading: "Where Ludhiana businesses usually start",
      lede: "Most start with a website or a store, then add the system behind it.",
      slugs: ["web-platforms", "store-engine", "business-os", "whatsapp-agent", "mobile-apps", "custom-software"],
    },
    cases: {
      eyebrow: "Proof",
      heading: "Work for makers, exporters and shops in India",
      lede: "Delivered projects for Indian manufacturers, exporters and shops. Each case study names the client and what we built.",
      slugs: ["jk-global-trade", "the-box-co", "zivaana", "orosilver", "sanatan-gifts", "xterra-edze"],
    },
    visit: {
      heading: "Visit our Ludhiana office",
      lede: "Noble Enclave is on Ferozepur Road, opposite Hotel Park Plaza.",
      notes: [
        "Book a call first, so the right person is there when you arrive.",
        "You can also start on WhatsApp: tell us the problem in plain words.",
      ],
    },
    faq: {
      heading: "Questions from Ludhiana businesses",
      items: [
        {
          q: "Do you have an office in Ludhiana?",
          a: "Yes. Our office is at SCO-2, LGF and SCO-1, 3rd Floor, Noble Enclave, opposite Hotel Park Plaza, Ferozepur Road, Ludhiana 141001. Our head office is in New Delhi.",
        },
        {
          q: "Can you build a website for my factory or export business?",
          a: "Yes. We build product websites and catalogues where buyers browse every range and ask for a quote. JK Global Trade, a spices and grains exporter, and The Box Co, a packaging factory with rates and minimums on every product, are two examples.",
          link: { label: "See the JK Global Trade case study", href: "/work/jk-global-trade" },
        },
        {
          q: "Can you build an online store for my shop?",
          a: "Yes. We have built stores for ethnic wear, silver jewellery and handcrafted gifts, with payments, offers and an admin the owner runs. Store Engine is our ready-made store if you want to start fast.",
          link: { label: "See Store Engine", href: "/products/store-engine" },
        },
        {
          q: "Can my customers get answers on WhatsApp?",
          a: "Yes. WhatsApp Agent runs on the official WhatsApp Cloud API. It answers common questions day and night, sends order updates and passes anything tricky to a person on your team.",
          link: { label: "See WhatsApp Agent", href: "/products/whatsapp-agent" },
        },
        { q: "How much does a website cost in Ludhiana?", a: priceAnswer },
        { q: "Who owns the website and code?", a: ownershipAnswer },
      ],
    },
    schema: {
      name: `${company.name} Ludhiana`,
      description:
        "Ludhiana office of PixelKrafts. Websites, online stores, ERPs, apps and AI agents for manufacturers, exporters and shops in Punjab and across India.",
      areaServed: ["Ludhiana", "Punjab", "India"],
      openingHours: indiaHours,
    },
  },
  {
    slug: "saint-john",
    office: saintJohnOffice,
    meta: {
      title: "Software and AI development in Saint John, NB",
      description:
        "PixelKrafts has an office at 120 University Avenue, Saint John, NB. We build AI agents, websites, apps and custom software for Canadian businesses.",
    },
    hero: {
      breadcrumb: [
        { label: "Home", href: "/" },
        { label: "Locations", href: "/locations" },
        { label: "Saint John", href: "/locations/saint-john" },
      ],
      eyebrow: "Office",
      eyebrowDetail: "Saint John · New Brunswick · Canada",
      heading: "AI agents and software",
      accent: "for Canadian businesses.",
      lede: "Our Canadian office is at 120 University Avenue, Saint John. We build AI agents, websites, mobile apps and custom software for businesses in New Brunswick, across Canada and in the US, with a fixed plan and weekly releases.",
      cta: ctas.primary,
      secondaryCta: ctas.call,
    },
    summary: "Our Canadian office. AI agents, websites and custom software for Canada and the US.",
    build: {
      eyebrow: "What we build here",
      heading: "Software for Canadian teams",
      lede: "A site that wins work, AI that saves staff time, and software you own.",
      items: [
        {
          title: "Company websites that win work",
          body: "A page per service and per project, fast to load, and easy for your team to update.",
          link: { label: "Website development", href: "/services/web-platforms" },
        },
        {
          title: "Websites in two languages",
          body: "Every page in both languages, with a switch between them. We built GLER's site with all its text in English and Russian.",
          link: { label: "See the GLER case study", href: "/work/gler" },
        },
        {
          title: "AI agents and an AI phone receptionist",
          body: "AI that answers calls and messages, books visits and passes hard cases to a person.",
          link: { label: "See Voice Agent", href: "/products/voice-agent" },
        },
        {
          title: "Custom software and integrations",
          body: "Portals, dashboards and tools that connect the systems you already pay for.",
          link: { label: "Custom software development", href: "/services/custom-software" },
        },
      ],
    },
    offerings: {
      eyebrow: "Products and services",
      heading: "Where Canadian businesses usually start",
      lede: "A ready-made product if one fits, or a build from scratch if it does not.",
      slugs: ["web-platforms", "ai-agents", "voice-agent", "custom-software", "mobile-apps", "ai-search-visibility"],
    },
    cases: {
      eyebrow: "Proof",
      heading: "Work in Canada",
      lede: "Two delivered projects for companies that work in Canada. Each case study names the client and what we built.",
      slugs: ["edificio-construction", "xterra-edze"],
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
          a: "Yes. We built the website of Edificio Construction Management, a design-build firm in Mississauga, Saint John and Atlanta, and were technical consultant on the site of Xterra Edze, a brand, technology and AI firm in New Delhi, Ludhiana and Saint John.",
          link: { label: "See the Edificio case study", href: "/work/edificio-construction" },
        },
        {
          q: "How do the time zones work?",
          a: "Our office hours are Monday to Saturday, 10:00 to 18:00 India time (UTC+5:30), which is 8.5 to 9.5 hours ahead of Saint John. Book calls on our booking page, and your lead sends a preview link on every build day.",
          link: ctas.call,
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
        "Canadian office of PixelKrafts. AI agents, websites, mobile apps and custom software for businesses in New Brunswick, across Canada and in the US.",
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
    title: "Our offices: New Delhi, Ludhiana, Saint John",
    description:
      "PixelKrafts has offices in New Delhi (head office) and Ludhiana in India, and in Saint John, Canada. See what we build from each and how to visit.",
  },
  hero: {
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Locations", href: "/locations" },
    ],
    eyebrow: "Locations",
    eyebrowDetail: "New Delhi · Ludhiana · Saint John",
    heading: "Three offices.",
    accent: "One named lead for your project.",
    lede: "Our head office is in New Delhi, with offices in Ludhiana and in Saint John, Canada. Wherever you are, one named lead runs your project from first reply to handover.",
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
