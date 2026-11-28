import type { ReactNode } from "react";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { type legal, legalPage } from "@/content/legal";
import { LegalProse } from "./legal-prose";

type LegalDoc = (typeof legal)[keyof typeof legal];

/** The template all five legal pages share: title, date and what the page covers, the numbered sections, then where to ask. */
/** `after` sits between the sections and the closing band, as the standards do on /security. */
export function LegalPage({ doc, after }: { doc: LegalDoc; after?: ReactNode }) {
  return (
    <>
      <PageHero
        breadcrumb={[legalPage.home, { label: doc.crumb, href: doc.path }]}
        eyebrow={legalPage.eyebrow}
        eyebrowDetail={legalPage.updatedTemplate.replace("{date}", doc.updatedLabel)}
        heading={doc.title}
        lede={doc.description}
      />
      <LegalProse blocks={doc.blocks} toc />
      {after}
      <CtaBand id="questions" {...legalPage.questions} />
    </>
  );
}
