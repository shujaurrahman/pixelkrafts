import { LegalPage } from "@/components/legal/legal-page";
import { legal } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";

const doc = legal.refund;

export const metadata = pageMetadata({ title: doc.title, description: doc.description, path: doc.path });

export default function RefundPage() {
  return (
    <main id="main">
      <LegalPage doc={doc} />
    </main>
  );
}
