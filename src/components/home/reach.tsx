import { ReachMap } from "@/components/about/reach-map";
import { CountUp } from "@/components/motion/count-up";
import { Container } from "@/components/ui/container";
import { TextLink } from "@/components/ui/text-link";
import { aboutPage } from "@/content/about";
import type { homePage } from "@/content/home";

const { reach } = aboutPage;
// As many countries as the map lights.
const countries = new Set([reach.office, ...reach.cities].map((city) => city.region)).size;

/**
 * The About map, open on the page after the work, with the number of
 * countries it lights. From 1080px the figure sits in the empty Pacific, over
 * the map's lower left; on phones it sits above the map, and the map runs edge
 * to edge, cropped to the band around the pins.
 */
export function HomeReach({ label, countries: names, link }: (typeof homePage)["reach"]) {
  return (
    <section id="reach" aria-labelledby="reach-heading" className="overflow-x-clip py-section-tight">
      <Container className="grid">
        <div className="relative z-1 lg:mt-[19%] lg:w-[23%] lg:[grid-area:1/1]">
          <h2 id="reach-heading" className="flex items-end gap-4 lg:flex-col lg:items-start lg:gap-3">
            <CountUp
              value={String(countries)}
              className="font-display text-[clamp(5rem,3.4rem+5vw,8.5rem)] leading-[0.78] tracking-[-0.05em] text-accent tabular-nums"
            />
            <span className="max-w-[14ch] text-heading text-balance">{label}</span>
          </h2>
          <p className="mt-3 text-small text-balance text-copy lg:mt-4">{names}</p>
          <TextLink href={link.href} className="mt-1">
            {link.label}
          </TextLink>
        </div>
        <ReachMap {...reach} variant="open" className="mt-8 max-md:-mx-gutter lg:mt-0 lg:[grid-area:1/1]" />
      </Container>
    </section>
  );
}
