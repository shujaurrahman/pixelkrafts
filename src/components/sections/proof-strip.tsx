import { ClientLogos } from "@/components/sections/client-logos";
import { Stats } from "@/components/sections/stats";
import { Container } from "@/components/ui/container";
import { homePage } from "@/content/home";

/** The company in four figures, then a slow strip of client logos. On the home page and About. */
export function ProofStrip() {
  const { label, items } = homePage.stats;

  return (
    <section aria-label={label} className="py-section-tight">
      <Container>
        <Stats items={items} />
        <ClientLogos className="mt-12 sm:mt-20" />
      </Container>
    </section>
  );
}
