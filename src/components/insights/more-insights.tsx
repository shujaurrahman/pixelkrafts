import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { TextLink } from "@/components/ui/text-link";
import type { Cta } from "@/content/types";
import type { Insight } from "./insight-card";
import { InsightList } from "./insight-list";

type MoreInsightsProps = {
  id?: string;
  heading: string;
  link: Cta;
  posts: readonly Insight[];
  readingTimeTemplate: string;
};

/** The other articles after the one being read, with a link to them all. */
export function MoreInsights({ id = "more", heading, link, posts, readingTimeTemplate }: MoreInsightsProps) {
  const headingId = `${id}-heading`;

  return (
    <Section id={id} aria-labelledby={headingId} divider>
      <Container>
        <SectionHeader
          id={headingId}
          title={heading}
          action={
            <TextLink href={link.href} arrow>
              {link.label}
            </TextLink>
          }
        />
        <InsightList posts={posts} readingTimeTemplate={readingTimeTemplate} rail />
      </Container>
    </Section>
  );
}
