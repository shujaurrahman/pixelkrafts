import { LegalPage } from "@/components/legal/legal-page";
import { TrustStandards } from "@/components/sections/trust-standards";
import { legal } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";

const doc = legal.security;

export const metadata = pageMetadata({ title: doc.title, description: doc.description, path: doc.path });

export default function SecurityPage() {
  return (
    <main id="main">
      <LegalPage doc={doc} after={<TrustStandards tone="tint" />} />
    </main>
  );
}
