import { HomeAiSearch } from "@/components/home/ai-search";
import { HomeHero } from "@/components/home/hero";
import { HomeIdeas } from "@/components/home/ideas";
import { HomeIndustries } from "@/components/home/industries";
import { HomeServices } from "@/components/home/services";
import { HomeWork } from "@/components/home/work";
import { ContactBand } from "@/components/sections/contact-band";
import { ProofStrip } from "@/components/sections/proof-strip";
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

export default function HomePage() {
  return (
    <main id="main">
      <HomeHero {...homePage.hero} />
      <ProofStrip />
      <HomeWork {...homePage.work} />
      <HomeServices {...homePage.services} />
      <HomeAiSearch {...homePage.aiSearch} />
      <HomeIdeas {...homePage.ideas} />
      <HomeIndustries {...homePage.industries} />
      <Voices />
      <ContactBand />
    </main>
  );
}
