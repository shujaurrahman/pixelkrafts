import type { ReactNode } from "react";
import { ContactBand } from "@/components/sections/contact-band";
import { PageHero } from "@/components/sections/page-hero";
import { type legal, legalPage } from "@/content/legal";
import { LegalProse } from "./legal-prose";

type LegalDoc = (typeof legal)[keyof typeof legal];

/** The template all five legal pages share. `after` sits between the text and the closing band, as the standards do on /security. */
export function LegalPage({ doc, after }: { doc: LegalDoc; after?: ReactNode }) {
  return (
    <>
      <PageHero breadcrumb={[{ label: "Home", href: "/" }, { label: doc.crumb, href: doc.path }]} heading={doc.title}>
        <p className="text-copy">{legalPage.updated.replace("{date}", doc.updatedLabel)}</p>
      </PageHero>
      <LegalProse blocks={doc.blocks} toc />
      {after}
      <ContactBand {...legalPage.contact} />
    </>
  );
}
