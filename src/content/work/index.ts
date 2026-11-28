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

export { casePage, caseStatusLabels, type CaseState, type WorkCase } from "./case-page";
export { workPage, type WorkCard } from "./work-page";

// Strongest evidence first: work in production and live, then launches to come, archived
// work and our own prototypes. The sitemap and "More work" follow this order.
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

// "More work" on a case page: the cases after the one the pager's "Next case" links to, in order,
// wrapping to the start of the list, so the two never repeat a case.
export function moreWork(slug: CaseSlug, count = 3): readonly WorkCard[] {
  const cards = workPage.explorer.items;
  const start = cards.findIndex((card) => card.slug === slug);
  return Array.from({ length: count }, (_, i) => cards[(start + 2 + i) % cards.length]);
}
