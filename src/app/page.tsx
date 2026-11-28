import { HomeAiPlaybook } from "@/components/home/ai-playbook";
import { HomeAiSearch } from "@/components/home/ai-search";
import { HomeCta } from "@/components/home/home-cta";
import { HomeHero } from "@/components/home/hero";
import { HomePillars } from "@/components/home/pillars";
import { HomeProblems } from "@/components/home/problems";
import { HomeProducts } from "@/components/home/products";
import { HomeProofStrip } from "@/components/home/proof-strip";
import { HomeIndustries, HomeProcess, HomeStack, HomeWork } from "@/components/home/sections";
import { Faq } from "@/components/sections/faq";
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

// Problem first, then what we do, the products, the new AI search offer,
// how it is built, proof, who it is for, how we work, and questions.
export default function HomePage() {
  return (
    <main id="main">
      <HomeHero {...homePage.hero} />
      <HomeProofStrip stats={homePage.stats} />
      <HomeProblems {...homePage.problems} />
      <HomePillars {...homePage.pillars} />
      <HomeProducts {...homePage.products} />
      <HomeAiSearch {...homePage.aiSearch} />
      <HomeAiPlaybook {...homePage.aiPlaybook} />
      <HomeStack {...homePage.stack} />
      <HomeWork {...homePage.work} />
      <HomeIndustries {...homePage.industries} />
      <HomeProcess {...homePage.process} />
      <Faq {...homePage.faq} />
      <HomeCta {...homePage.closing} />
    </main>
  );
}
