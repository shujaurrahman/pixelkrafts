import { InsightList } from "@/components/insights/insight-list";
import { NextSteps } from "@/components/sections/next-steps";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import { insights, insightsPage } from "@/content/insights";
import { pageMetadata } from "@/lib/metadata";

const { meta, hero, posts, nextSteps } = insightsPage;

export const metadata = pageMetadata({ ...meta, path: "/insights" });

export default function InsightsPage() {
  return (
    <main id="main">
      <PageHero {...hero} />
      <Section id="posts" spacing="compact" divider aria-labelledby="posts-heading">
        <Container>
          <h2 id="posts-heading" className="mb-8">
            <Eyebrow as="span">{posts.heading}</Eyebrow>
          </h2>
          <InsightList posts={insights} readingTimeTemplate={posts.readingTimeTemplate} lead />
        </Container>
      </Section>
      <NextSteps {...nextSteps} />
    </main>
  );
}
