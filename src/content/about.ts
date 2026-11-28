import { ctas, nextSteps } from "@/content/global";
import { company, companyFacts, type Office } from "@/content/site";
import { leadersLine, leadership } from "@/content/team";
import type {
  Detail,
  Hero,
  Href,
  IconName,
  Leader,
  Metric,
  NextSteps,
  PageMeta,
  Section,
  TitledItem,
} from "@/content/types";

// Where our clients are, linked to the work done there.
export type Place = { place: string; detail: string; href: Href };

// A discipline of the wider team, drawn with its own line icon.
export type Discipline = TitledItem & { icon: IconName };

// A city on the About map, at its latitude and longitude, in one of the four
// countries the map lights up.
export type MapCity = {
  city: string;
  country: string;
  region: "india" | "uae" | "canada" | "usa";
  at: readonly [lat: number, lon: number];
  /** Which side of the pin the label sits on, from 760px. */
  side: "left" | "right" | "below";
  note?: string;
};

// The map under the About hero: our office, a line to each city our case
// studies name, and the four countries our clients are in.
export type Reach = {
  office: MapCity;
  cities: readonly MapCity[];
  legend: { office: string; countries: string };
};

type AboutPage = {
  meta: PageMeta;
  hero: Hero;
  reach: Reach;
  numbers: Section<Metric>;
  principles: Section<TitledItem>;
  leadership: Section<Leader>;
  team: Section<Discipline>;
  whereWeWork: Section<Place>;
  offices: Section<Office>;
  companyDetails: Section<Detail>;
  /** The card under the company details that says PixelKrafts is a vertical of Xterra Edze. */
  parent: { eyebrow: string; body: string; link: { label: string; href: Href } };
  nextSteps: NextSteps;
};

export const aboutPage = {
  meta: {
    title: "About: an AI-native software company in India",
    description:
      "PixelKrafts is an AI-native software company in India, with offices in New Delhi, Ludhiana and Saint John and clients in India, the UAE, Canada and the US.",
  },
  hero: {
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
    ],
    eyebrow: "About",
    eyebrowDetail: "New Delhi · Ludhiana · Saint John",
    heading: "An AI-native software company in India.",
    // Principle 1 below, in four words.
    accent: "AI helps. People decide.",
    lede: "We build AI agents, websites, mobile apps and custom software for businesses. Small projects are handed over in as little as 7 days; bigger ones get a new release every week.",
    cta: ctas.primary,
    secondaryCta: ctas.process,
  },
  // The head office, then the cities our offices and case studies name. Ludhiana is
  // left off the map: at this size it would sit on New Delhi. The offices list below names it.
  reach: {
    office: {
      city: "New Delhi",
      country: "India",
      region: "india",
      at: [28.55, 77.12],
      side: "right",
      note: "Head office",
    },
    cities: [
      { city: "Dubai", country: "UAE", region: "uae", at: [25.2, 55.27], side: "left" },
      { city: "Mississauga", country: "Canada", region: "canada", at: [43.59, -79.64], side: "left" },
      { city: "Saint John", country: "Canada", region: "canada", at: [45.27, -66.06], side: "right", note: "Office" },
      { city: "Atlanta", country: "US", region: "usa", at: [33.75, -84.39], side: "below" },
    ],
    legend: { office: "Our head office", countries: "Countries our clients are in" },
  },
  numbers: {
    heading: "PixelKrafts in numbers",
    items: company.stats,
  },
  principles: {
    heading: "How we work",
    lede: "Four rules every project follows.",
    items: [
      {
        title: "Agents do the repeatable work. People approve what ships.",
        body: "AI agents draft code, tests and documentation. A named engineer reviews every change, and the lead engineer approves each release.",
      },
      {
        title: "Scope and price are fixed before work starts.",
        body: "You get what ships, by when, and the price in writing, and you approve it before kickoff.",
      },
      {
        title: "One named lead, from first reply to handover.",
        body: "One person runs your project, answers your questions and sends you a preview link on every build day.",
      },
      {
        title: "You own what we build.",
        // Terms section 4. Keep the full-payment condition wherever this is shortened.
        body: "Code, hosting and accounts are set up in your name. Once you have paid in full, the rights to the delivered work transfer to you.",
        link: { label: "Read our terms", href: "/terms" },
      },
    ],
  },
  leadership: {
    heading: "Leadership",
    lede: leadersLine,
    items: leadership,
  },
  team: {
    heading: "The wider team",
    lede: "Specialists in four disciplines work with the leads on every build.",
    items: [
      {
        title: "Engineering",
        body: "Builds the websites, web apps, mobile apps, APIs and integrations.",
        icon: "code",
      },
      {
        title: "Product design",
        body: "Designs the screens, flows and design systems behind each build.",
        icon: "palette",
      },
      {
        title: "AI",
        body: "Builds the AI agents and automations, and tests how they behave.",
        icon: "spark",
      },
      {
        title: "Quality assurance",
        body: "Writes and runs the tests each release has to pass.",
        icon: "check",
      },
    ],
  },
  whereWeWork: {
    heading: "Where we work",
    lede: "Three offices, in New Delhi, Ludhiana and Saint John, and case studies in four countries.",
    items: [
      {
        place: "India",
        detail: "Material Matters, Eubiq India and a kirana store in Moradabad",
        href: "/work/material-matters",
      },
      {
        place: "United Arab Emirates",
        detail: "The Sixty One group in Dubai, with its SAGA and GLER brands",
        href: "/work/61dxb",
      },
      {
        place: "Canada and the US",
        detail: "Edificio Construction Management, in Mississauga, Saint John and Atlanta",
        href: "/work/edificio-construction",
      },
    ],
  },
  offices: { heading: "Our offices", items: company.offices },
  // The registered record under "Where we work"; email and phone stay on /contact and in the footer.
  companyDetails: {
    heading: "Company details",
    items: [companyFacts.name, companyFacts.parent, companyFacts.registration, companyFacts.office, companyFacts.hours],
  },
  parent: {
    eyebrow: "A vertical of",
    body: `${company.name} is a vertical of ${company.parent.name}, ${company.parent.description}. Same team, same offices. Quotes, agreements and invoices may come from ${company.parent.legalName}; your quote always names the company you contract with and pay.`,
    link: { label: "Visit xterraedze.com", href: company.parent.url },
  },
  nextSteps,
} as const satisfies AboutPage;
