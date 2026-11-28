import { BringList } from "@/components/process/bring-list";
import { HandoverPackage } from "@/components/process/handover-package";
import { QualityGates } from "@/components/process/quality-gates";
import { SupportOptions } from "@/components/process/support-options";
import { WeeklyCycle } from "@/components/process/weekly-cycle";
import { Faq } from "@/components/sections/faq";
import { NextSteps } from "@/components/sections/next-steps";
import { PageHero } from "@/components/sections/page-hero";
import { WeekRail } from "@/components/sections/week-rail";
import { processPage } from "@/content/process";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ ...processPage.meta, path: "/process" });

export default function ProcessPage() {
  const { hero, week, bring, handover, weekly, gates, support, faq, nextSteps } = processPage;
  return (
    <main id="main">
      <PageHero {...hero} />
      <WeekRail {...week} />
      <BringList {...bring} />
      <HandoverPackage {...handover} />
      <WeeklyCycle {...weekly} />
      <QualityGates {...gates} />
      <SupportOptions {...support} />
      <Faq {...faq} divider />
      <NextSteps {...nextSteps} />
    </main>
  );
}
