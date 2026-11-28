import { BriefForm } from "@/components/contact/brief-form";
import { ContactDirect } from "@/components/contact/contact-direct";
import { ContactNextSteps } from "@/components/contact/contact-next-steps";
import { LinkedLine } from "@/components/contact/linked-line";
import { VariantSlot } from "@/components/contact/variant-slot";
import { Offices } from "@/components/sections/offices";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { contactPage } from "@/content/contact";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ ...contactPage.meta, path: "/contact" });

export default function ContactPage() {
  const { altContact, variants, ...hero } = contactPage.hero;
  const { param, ...whiteLabel } = variants["white-label"];
  const altLine = <LinkedLine {...altContact} className="text-small text-slate" />;

  return (
    <main id="main">
      {/* ?type=white-label swaps the copy in the browser; the prerendered page carries the default. */}
      <VariantSlot
        param={param}
        base={<PageHero {...hero}>{altLine}</PageHero>}
        variant={
          <PageHero {...hero} {...whiteLabel}>
            {altLine}
          </PageHero>
        }
      />

      {/* The white form card on the tint band. Phones read form, next steps, direct contact.
          From 1080px the direct contact moves under the form, and the next steps stay in view beside both. */}
      <div className="tone-tint border-t border-line py-section">
        <Container className="grid gap-y-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-x-16 lg:gap-y-16">
          <div className="min-w-0 lg:col-start-1 lg:row-start-1">
            <VariantSlot
              param={param}
              base={<BriefForm key="base" variant="base" />}
              variant={<BriefForm key="white-label" variant="white-label" />}
            />
          </div>
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <ContactNextSteps className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]" />
          </div>
          <ContactDirect className="lg:col-start-1 lg:row-start-2" />
        </Container>
      </div>

      <section aria-label={contactPage.offices.heading} className="py-section">
        <Container>
          <Offices {...contactPage.offices} />
        </Container>
      </section>
    </main>
  );
}
