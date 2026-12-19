import { IndustryTile } from "@/components/industry/industry-tile";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import type { homePage } from "@/content/home";
import { industries } from "@/content/industries";

/** Who we build for: six photos with a name on each. */
export function HomeIndustries({ heading }: (typeof homePage)["industries"]) {
  return (
    <section id="industries" aria-labelledby="industries-heading" className="pb-section">
      <Container>
        <SectionHeader id="industries-heading" title={heading} />
        <Reveal as="ul" stagger={60} className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
          {industries.map((industry) => (
            <li key={industry.slug}>
              <IndustryTile industry={industry} />
            </li>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
