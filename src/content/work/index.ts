import type { CaseSlug } from "@/content/types";
import type { WorkCase } from "./case-page";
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
import { xterraEdze } from "./cases/xterra-edze";
import { zivaana } from "./cases/zivaana";
import { workPage, type WorkCard } from "./work-page";

export {
  casePage,
  caseStatusLabels,
  groupStack,
  type BuiltItem,
  type CaseState,
  type CaseSystem,
  type WorkCase,
} from "./case-page";
export { workPage, type WorkCard } from "./work-page";

// Strongest evidence first: work in production and live, then launches to come, archived
// work and our own prototypes. The sitemap and "Related work" follow this order.
// work-page.ts lists its cards in the same order, so the grid and the pager agree with it.
export const cases = [
  materialMatters,
  powertrack,
  materialMattersEstore,
  theBoxCo,
  abhimgaao,
  whatsappAssistant,
  zivaana,
  eubiq,
  edificioConstruction,
  saga,
  xterraEdze,
  gler,
  enquiresCrm,
  sixtyOneDxb,
  jkGlobalTrade,
  orosilver,
  sanatanGifts,
  butterswipe,
  malila,
  arzi,
  iitrBuiltEnvironmentLab,
  amuPapers,
  labTracker,
  covisurance,
  aiFeasibilityAnalyzer,
] as const satisfies readonly WorkCase[];

// "Related work" on a case page: the cases nearest this one, by sector first and then by the
// services they share, leaving out the two the pager already links to. Ties keep the list's order,
// so live work comes before archived work and prototypes.
export function relatedWork(slug: CaseSlug, count = 3): readonly WorkCard[] {
  const cards: readonly WorkCard[] = workPage.explorer.items;
  const at = cards.findIndex((card) => card.slug === slug);
  const self = cards[at];
  const skip = new Set([slug, cards[(at + 1) % cards.length].slug, cards[(at - 1 + cards.length) % cards.length].slug]);
  const score = (card: WorkCard) =>
    (self.sector && card.sector === self.sector ? 2 : 0) +
    card.filters.filter((filter) => self.filters.includes(filter)).length;

  return cards
    .filter((card) => !skip.has(card.slug))
    .map((card, order) => ({ card, order, score: score(card) }))
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .slice(0, count)
    .map(({ card }) => card);
}
