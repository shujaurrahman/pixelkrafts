import type { CaseSlug, Cta, Hero, IndustrySlug, PageMeta, ServiceSlug } from "@/content/types";
import { sixtyOneDxb } from "./cases/61dxb";
import { abhimgaao } from "./cases/abhimgaao";
import { aiFeasibilityAnalyzer } from "./cases/ai-feasibility-analyzer";
import { amuPapers } from "./cases/amu-papers";
import { arzi } from "./cases/arzi";
import { butterswipe } from "./cases/butterswipe";
import { covisurance } from "./cases/covisurance";
import { edificioConstruction } from "./cases/edificio-construction";
import { enquiresCrm } from "./cases/enquires-crm";
import { eubiq } from "./cases/eubiq";
import { gler } from "./cases/gler";
import { iitrBuiltEnvironmentLab } from "./cases/iitr-built-environment-lab";
import { jkGlobalTrade } from "./cases/jk-global-trade";
import { labTracker } from "./cases/lab-tracker";
import { malila } from "./cases/malila";
import { materialMatters } from "./cases/material-matters";
import { materialMattersEstore } from "./cases/material-matters-estore";
import { orosilver } from "./cases/orosilver";
import { powertrack } from "./cases/powertrack";
import { saga } from "./cases/saga";
import { sanatanGifts } from "./cases/sanatan-gifts";
import { theBoxCo } from "./cases/the-box-co";
import { whatsappAssistant } from "./cases/whatsapp-assistant";
import { zivaana } from "./cases/zivaana";
import type { CaseLook, WorkCase, WorkKind } from "./types";

export type { CaseFigure, CaseLook, DrawnScreen, WorkCase, WorkKind } from "./types";

/** A case with something to show, so it can stand on a stage. */
export type ShownCase = WorkCase & { look: CaseLook };

// Strongest work first. The work page, the sitemap and "Next project" all follow this order.
export const cases: readonly WorkCase[] = [
  materialMatters,
  powertrack,
  theBoxCo,
  abhimgaao,
  whatsappAssistant,
  zivaana,
  saga,
  edificioConstruction,
  eubiq,
  gler,
  materialMattersEstore,
  enquiresCrm,
  sixtyOneDxb,
  malila,
  jkGlobalTrade,
  orosilver,
  sanatanGifts,
  butterswipe,
  arzi,
  iitrBuiltEnvironmentLab,
  amuPapers,
  labTracker,
  covisurance,
  aiFeasibilityAnalyzer,
];

export const isShown = (item: WorkCase): item is ShownCase => item.look !== undefined;

export const shownCases: readonly ShownCase[] = cases.filter(isShown);
export const earlierCases: readonly WorkCase[] = cases.filter((item) => !isShown(item));

export const casesForService = (slug: ServiceSlug) => cases.filter((item) => item.services.includes(slug));

/** Projects for an industry. Each project names its main industry first, so those lead. */
export const casesForIndustry = (slug: IndustrySlug) =>
  cases
    .filter((item) => item.industries.includes(slug))
    .sort((a, b) => a.industries.indexOf(slug) - b.industries.indexOf(slug));

/** Named projects, in the order given. */
export const casesBySlug = (slugs: readonly CaseSlug[]) =>
  slugs.flatMap((slug) => cases.filter((item) => item.slug === slug));

/** The project after this one, which closes each case page. */
export function nextCase(current: WorkCase): ShownCase {
  const at = shownCases.findIndex((item) => item.slug === current.slug);
  return shownCases[(at + 1) % shownCases.length];
}

export const workPage = {
  meta: {
    title: "Our work: systems, stores, websites, apps and AI",
    description:
      "Business systems, online stores, websites, apps and AI assistants we have built for companies in India, the UAE, Canada and the US.",
  } satisfies PageMeta,
  hero: {
    heading: "Work we have shipped.",
    lede: "Systems, stores, websites, apps and AI, built for companies in India, the UAE, Canada and the US.",
  } satisfies Hero,
  // The projects that take a full row, spaced so the rows between them fill in pairs.
  wide: ["material-matters", "edificio-construction", "enquires-crm", "iitr-built-environment-lab"] as readonly CaseSlug[],
  filter: "Filter the work",
  all: "Everything",
  kinds: [
    { key: "systems", label: "Business systems" },
    { key: "stores", label: "Online stores" },
    { key: "websites", label: "Websites" },
    { key: "apps", label: "Apps" },
    { key: "ai", label: "AI" },
  ] satisfies readonly { key: WorkKind; label: string }[],
  earlier: "Earlier work",
};

// The projects shown on product, service, industry and office pages.
export const workBand = {
  heading: "Work we have shipped",
  link: { label: "See all work", href: "/work" } satisfies Cta,
};

export const casePage = {
  back: "Work",
  storyLabel: "The story",
  facts: { client: "Client", place: "Where", year: "When", status: "Status" },
  story: { need: "What they needed", made: "What we made", result: "What changed" },
  inside: "What's inside",
  stack: "Built with",
  shots: "A closer look",
  system: "Inside the system",
  next: "Next project",
  ours: "our count",
  film: { play: "Play the film", pause: "Pause the film" },
};
