import { HomeAiPlaybook } from "@/components/home/ai-playbook";
import { HomeAiSearch } from "@/components/home/ai-search";
import { HomeCaseShowcase } from "@/components/home/case-showcase";
import { HomeCta } from "@/components/home/home-cta";
import { HomeHero } from "@/components/home/hero";
import { HomeOfferings } from "@/components/home/offerings";
import { HomeProblems } from "@/components/home/problems";
import { HomeProducts } from "@/components/home/products";
import { HomeProofStrip } from "@/components/home/proof-strip";
import { HomeIndustries, HomeProcess } from "@/components/home/sections";
import { AssuranceBand } from "@/components/sections/assurance-band";
import { Faq } from "@/components/sections/faq";
import { PlatformBand } from "@/components/sections/platform-band";
import { Voices } from "@/components/sections/voices";
import { siteMeta } from "@/content/global";
import { homePage } from "@/content/home";
import { pageMetadata } from "@/lib/metadata";

// The layout's title template skips the page in its own segment, so the home
// page passes its full title.
export const metadata = pageMetadata({
  title: siteMeta.titleTemplate.replace("%s", homePage.meta.title),
  description: homePage.meta.description,
  path: "/",
});

// AI visibility first, as the newest offer, then the problems we fix, all seven
// offerings, the products, real work, the tools we build on, who it is for, what
// clients say, the practices we follow, how we work, questions and the call to act.
// Surfaces alternate so each section reads as its own band.
export default function HomePage() {
  return (
    <main id="main">
      <HomeHero {...homePage.hero} />
      <HomeProofStrip stats={homePage.stats} />
      <HomeAiSearch {...homePage.aiSearch} />
      <HomeAiPlaybook {...homePage.aiPlaybook} />
      <HomeProblems {...homePage.problems} />
      <HomeOfferings {...homePage.offerings} />
      <HomeProducts {...homePage.products} />
      <HomeCaseShowcase {...homePage.showcase} />
      <PlatformBand />
      <HomeIndustries {...homePage.industries} />
      <Voices />
      <AssuranceBand {...homePage.assurance} />
      <HomeProcess {...homePage.process} />
      <Faq {...homePage.faq} />
      <HomeCta {...homePage.closing} />
    </main>
  );
}
