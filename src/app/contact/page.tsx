import { BriefForm } from "@/components/contact/brief-form";
import { ContactDirect } from "@/components/contact/contact-direct";
import { VariantSlot } from "@/components/contact/variant-slot";
import { Offices } from "@/components/sections/offices";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { contactPage } from "@/content/contact";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ ...contactPage.meta, path: "/contact" });

export default function ContactPage() {
  const { variants, ...hero } = contactPage.hero;
  const { param, ...whiteLabel } = variants["white-label"];

  return (
    <main id="main">
      {/* ?type=white-label swaps the copy in the browser; the prerendered page carries the default. */}
      <VariantSlot param={param} base={<PageHero {...hero} />} variant={<PageHero {...hero} {...whiteLabel} />} />
      <Container className="grid gap-10 pb-section lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-16">
        <VariantSlot
          param={param}
          base={<BriefForm key="base" variant="base" />}
          variant={<BriefForm key="white-label" variant="white-label" />}
        />
        <ContactDirect />
      </Container>
      <Offices />
    </main>
  );
}
