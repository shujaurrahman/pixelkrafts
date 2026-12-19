import { Reveal } from "@/components/motion/reveal";
import { OfferingTile } from "@/components/offering/offering-tile";
import { ContactBand } from "@/components/sections/contact-band";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { TextLink } from "@/components/ui/text-link";
import { services, servicesHub } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

const { meta, hero, whiteLabel } = servicesHub;

export const metadata = pageMetadata({ ...meta, path: "/services" });

export default function ServicesPage() {
  return (
    <main id="main">
      <PageHero {...hero} />
      <section aria-label="Offerings" className="pb-section">
        <Container>
          <ul className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 lg:gap-x-8 lg:gap-y-16">
            {services.map((service) => (
              <Reveal as="li" key={service.slug}>
                <OfferingTile offering={service} as="h2" />
              </Reveal>
            ))}
          </ul>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-y border-divider py-6 lg:mt-16">
            <p className="text-title">{whiteLabel.title}</p>
            <TextLink href={whiteLabel.link.href}>{whiteLabel.link.label}</TextLink>
          </div>
        </Container>
      </section>
      <ContactBand />
    </main>
  );
}
