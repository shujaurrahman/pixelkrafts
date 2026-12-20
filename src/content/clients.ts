import type { StaticImageData } from "next/image";
import logo61dxb from "@/assets/clients/61dxb.png";
import logoAbhimgaao from "@/assets/clients/abhimgaao.png";
import logoEdificio from "@/assets/clients/edificio-construction.png";
import logoEubiq from "@/assets/clients/eubiq.png";
import logoJkGlobalTrade from "@/assets/clients/jk-global-trade.png";
import logoMaterialMatters from "@/assets/clients/material-matters.png";
import logoOfficeClinicals from "@/assets/clients/office-clinicals.png";
import logoOrosilver from "@/assets/clients/orosilver.png";
import logoSaga from "@/assets/clients/saga.png";
import logoSanatanGifts from "@/assets/clients/sanatan-gifts.png";
import logoZivaana from "@/assets/clients/zivaana.png";
import type { CaseSlug, Href } from "@/content/types";

type ClientLogo = {
  slug: CaseSlug;
  name: string;
  /** The client's own logo, flattened to one colour (black on transparent) so the row reads as one family. */
  logo: StaticImageData;
  /** The case study the logo links to. */
  caseHref: Href;
  /**
   * Height in CSS pixels on a wide screen, set by eye so every logo carries the
   * same visual weight: wide wordmarks sit lower, stacked marks stand taller.
   */
  height: number;
};

// Each logo comes from the client's own website or app listing, with the
// descriptor line under it (such as "India private limited") left off.
// Wide and stacked logos alternate so the moving row keeps an even rhythm.
export const clientLogos = {
  // Every industry named here belongs to a logo in the row.
  label: "Trusted across retail · interiors · healthcare · construction · electrical · furniture · fashion · exports",
  items: [
    {
      slug: "material-matters",
      name: "Material Matters",
      logo: logoMaterialMatters,
      caseHref: "/work/material-matters",
      height: 38,
    },
    { slug: "61dxb", name: "The Sixty One (61 FZCO)", logo: logo61dxb, caseHref: "/work/61dxb", height: 44 },
    { slug: "saga", name: "SAGA", logo: logoSaga, caseHref: "/work/saga", height: 27 },
    {
      slug: "jk-global-trade",
      name: "JK Global Trade",
      logo: logoJkGlobalTrade,
      caseHref: "/work/jk-global-trade",
      height: 52,
    },
    {
      slug: "office-clinicals",
      name: "Office Clinicals",
      logo: logoOfficeClinicals,
      caseHref: "/work/office-clinicals",
      height: 30,
    },
    { slug: "eubiq", name: "Eubiq India", logo: logoEubiq, caseHref: "/work/eubiq", height: 42 },
    { slug: "orosilver", name: "OroSilver", logo: logoOrosilver, caseHref: "/work/orosilver", height: 62 },
    {
      slug: "edificio-construction",
      name: "Edificio Construction",
      logo: logoEdificio,
      caseHref: "/work/edificio-construction",
      height: 36,
    },
    {
      slug: "sanatan-gifts",
      name: "Sanatan Gifts",
      logo: logoSanatanGifts,
      caseHref: "/work/sanatan-gifts",
      height: 54,
    },
    { slug: "abhimgaao", name: "abhiMgaao", logo: logoAbhimgaao, caseHref: "/work/abhimgaao", height: 60 },
    { slug: "zivaana", name: "Zivaana Fashion", logo: logoZivaana, caseHref: "/work/zivaana", height: 31 },
  ] as const satisfies readonly ClientLogo[],
};
