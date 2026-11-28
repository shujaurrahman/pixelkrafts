import type { CaseSlug, Figure } from "@/content/types";
import { abhimgaao } from "./cases/abhimgaao";
import { malila } from "./cases/malila";

// The drawn screens for work with no screenshot to show: private apps, retired sites and
// prototypes. Each is an example with invented data and carries the Illustrative tag.
export type ThumbMock = "whatsapp-update" | "whatsapp-faq" | "leads" | "papers" | "admin" | "insurance" | "analyzer";

// What the browser's address bar shows: a domain behind a padlock for a live site, a play
// sign for a film, a key for a private app, a box for archived work, a chip for a prototype.
export type ThumbBar = { text: string; icon: "lock" | "play" | "private" | "archive" | "prototype" };

/**
 * How a case looks on its card: one framing system for every case, on the same violet
 * wash. "browser" shows the card's own screenshot unless it names another, or a drawn
 * screen; "phones" stands two phone screens side by side, real or drawn.
 */
export type CaseThumb =
  | { frame: "browser"; bar: ThumbBar; screen?: Figure }
  | { frame: "browser"; bar: ThumbBar; mock: ThumbMock; label: string }
  | { frame: "phones"; screens: readonly [Figure, Figure] }
  | { frame: "phones"; mocks: readonly [ThumbMock, ThumbMock]; label: string };

const live = (domain: string) => ({ text: domain, icon: "lock" }) as const satisfies ThumbBar;

export const caseThumbs = {
  "material-matters": { frame: "browser", bar: live("materialmatters.in") },
  powertrack: { frame: "browser", bar: live("powertrack.online") },
  "material-matters-estore": { frame: "browser", bar: live("estore.materialmatters.in") },
  "the-box-co": { frame: "browser", bar: live("theboxco.co.in") },
  // The app's own screens, as published on Google Play.
  abhimgaao: { frame: "phones", screens: [abhimgaao.media.gallery[0], abhimgaao.media.gallery[1]] },
  "whatsapp-assistant": {
    frame: "phones",
    mocks: ["whatsapp-update", "whatsapp-faq"],
    label: "Illustrative WhatsApp chats: a product update sent to a customer, and a question about a product answered.",
  },
  zivaana: { frame: "browser", bar: live("zivaanaofficial.com") },
  eubiq: { frame: "browser", bar: live("eubiq.in") },
  "edificio-construction": { frame: "browser", bar: live("edificiocmi.com") },
  saga: { frame: "browser", bar: live("61saga.com") },
  "xterra-edze": { frame: "browser", bar: live("xterraedze.com") },
  gler: { frame: "browser", bar: live("61gler.com") },
  "enquires-crm": {
    frame: "browser",
    bar: { text: "Enquiries CRM · internal", icon: "private" },
    mock: "leads",
    label: "Illustrative lead inbox: enquiries from email, chat and voice, each turned into a lead record for SAGA, GLER or Eubiq.",
  },
  // A frame from the launch film: the prototype is not public, and the film's title card is black.
  malila: { frame: "browser", bar: { text: "Malila · launch film", icon: "play" }, screen: malila.media.gallery[0] },
  "61dxb": { frame: "browser", bar: live("61dxb.com") },
  "jk-global-trade": { frame: "browser", bar: live("jkglobaltrade.com") },
  orosilver: { frame: "browser", bar: live("orosilver.in") },
  "sanatan-gifts": { frame: "browser", bar: live("sanatangifts.com") },
  "amu-papers": {
    frame: "browser",
    bar: { text: "AMU Papers · 2024", icon: "archive" },
    mock: "papers",
    label: "Illustrative exam-paper page: a past paper's questions beside an AI-drafted answer.",
  },
  butterswipe: {
    frame: "browser",
    bar: { text: "Butterswipe · admin", icon: "private" },
    mock: "admin",
    label: "Illustrative admin panel: orders, finance, analytics and users on one screen.",
  },
  "iitr-built-environment-lab": { frame: "browser", bar: live("builtandenvironmentlab.vercel.app") },
  arzi: { frame: "browser", bar: { text: "Arzi · private beta", icon: "private" } },
  "lab-tracker": { frame: "browser", bar: { text: "LabTracker · AMU", icon: "archive" } },
  covisurance: {
    frame: "browser",
    bar: { text: "Covisurance · 2022", icon: "archive" },
    mock: "insurance",
    label: "Illustrative insurance app: apply, pay and claim in three steps, with a claim waiting for approval.",
  },
  // The Flask app ran on its default local address; /predict is its real route.
  "ai-feasibility-analyzer": {
    frame: "browser",
    bar: { text: "Feasibility Analyzer · prototype", icon: "prototype" },
    mock: "analyzer",
    label: "Illustrative analyzer: business signals in a form, and a verdict with SHAP bars showing which signals pushed it.",
  },
} as const satisfies Record<CaseSlug, CaseThumb>;
