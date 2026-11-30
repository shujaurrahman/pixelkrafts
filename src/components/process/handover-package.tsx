import { Checklist } from "@/components/sections/checklist";
import { HandoverTree } from "@/components/sections/handover-tree";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import type { Handover } from "@/content/types";

type HandoverPackageProps = Handover & { id?: string };

/**
 * What the client owns on Day 7. The file tree sits on the left and, on small
 * screens, straight after the heading; the rest of the handover is listed beside it.
 */
export function HandoverPackage({ id = "handover", heading, lede, tree, list }: HandoverPackageProps) {
  const headingId = `${id}-heading`;
  return (
    <Section id={id} aria-labelledby={headingId}>
      <Container className="grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16">
        <SectionHeader id={headingId} title={heading} lede={lede} className="lg:col-start-2 lg:row-start-1" />
        <HandoverTree
          tree={tree}
          id={`${id}-tree`}
          className="lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-start"
        />
        <Checklist items={list} className="mt-6 sm:mt-8 lg:col-start-2 lg:row-start-2 lg:mt-0 lg:self-start" />
      </Container>
    </Section>
  );
}
