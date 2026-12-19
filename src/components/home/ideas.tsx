import { OfferingTile } from "@/components/offering/offering-tile";
import { Container } from "@/components/ui/container";
import { Rail } from "@/components/ui/rail";
import { Section } from "@/components/ui/section";
import type { homePage } from "@/content/home";
import { products } from "@/content/products";

/** Systems we can build for a business, in a row that scrolls sideways. */
export function HomeIdeas({ heading, lede, rail }: (typeof homePage)["ideas"]) {
  return (
    <Section id="ideas" aria-labelledby="ideas-heading" className="overflow-x-clip">
      <Container>
        <Rail
          labels={rail}
          header={
            <div>
              <h2 id="ideas-heading" className="text-display text-balance">
                {heading}
              </h2>
              <p className="mt-3 max-w-[34em] text-lede text-pretty text-copy sm:mt-5">{lede}</p>
            </div>
          }
        >
          {products.map((product) => (
            <li key={product.slug} className="w-[84vw] sm:w-[34rem]">
              <OfferingTile offering={product} />
            </li>
          ))}
        </Rail>
      </Container>
    </Section>
  );
}
