import { LegalPage } from "@/components/legal/legal-page";
import { legal } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";

const doc = legal.privacy;

export const metadata = pageMetadata({ title: doc.title, description: doc.description, path: doc.path });

export default function PrivacyPage() {
  return (
    <main id="main">
      <LegalPage doc={doc} />
    </main>
  );
}
