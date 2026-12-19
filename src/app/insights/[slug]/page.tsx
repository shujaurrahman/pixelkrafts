import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { InsightList } from "@/components/insights/insight-list";
import { PublishedDate } from "@/components/insights/published-date";
import { readingTime } from "@/components/insights/reading-time";
import { LegalProse } from "@/components/legal/legal-prose";
import { ContactBand } from "@/components/sections/contact-band";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { TextLink } from "@/components/ui/text-link";
import { organizationRef, siteMeta } from "@/content/global";
import { insights, insightsPage } from "@/content/insights";
import { company } from "@/content/site";
import { pageMetadata, shareImage } from "@/lib/metadata";
import { site } from "@/lib/site";

type Props = PageProps<"/insights/[slug]">;

async function findInsight(params: Props["params"]) {
  const { slug } = await params;
  return insights.find((insight) => insight.slug === slug) ?? notFound();
}

// Params are read at the top level, not inside Suspense, so each prerendered page ships
// its content inline and reads without JavaScript. This opts the route out of the instant shell.
export const instant = false;

export function generateStaticParams() {
  return insights.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, meta, published } = await findInsight(params);
  const base = pageMetadata({ ...meta, path: `/insights/${slug}` });
  // Link previews name the page as an article, with its date and author.
  return {
    ...base,
    openGraph: { ...base.openGraph, type: "article", publishedTime: published, authors: [company.name] },
  };
}

export default async function InsightPage({ params }: Props) {
  const post = await findInsight(params);
  const { hero, more } = insightsPage;
  const path = `/insights/${post.slug}` as const;
  const { cover } = post;

  return (
    <main id="main">
      <PageHero breadcrumb={[{ label: hero.heading, href: "/insights" }, { label: post.title, href: path }]} heading={post.title} lede={post.excerpt}>
        <p className="text-small text-muted tabular-nums">
          {post.author}
          <span aria-hidden="true"> · </span>
          <PublishedDate published={post.published} />
          <span aria-hidden="true"> · </span>
          {readingTime(insightsPage.readingTime, post.readMinutes)}
        </p>
      </PageHero>
      <LegalProse
        blocks={post.blocks}
        toc
        lead={
          cover ? (
            <figure className="mb-10 max-w-(--container-prose)">
              <Image
                src={cover.image}
                alt={cover.alt}
                sizes="(min-width: 46rem) 42rem, 92vw"
                preload
                className="h-auto w-full rounded-card border border-line bg-tint"
              />
            </figure>
          ) : null
        }
      />
      <Section id="more" divider aria-labelledby="more-heading">
        <Container>
          <SectionHeader id="more-heading" title={more.heading} action={<TextLink href={more.link.href}>{more.link.label}</TextLink>} />
          <InsightList posts={insights.filter((other) => other.slug !== post.slug).slice(0, 3)} as="h3" />
        </Container>
      </Section>
      <ContactBand />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.published,
          author: organizationRef,
          publisher: organizationRef,
          mainEntityOfPage: new URL(path, site.url).href,
          inLanguage: siteMeta.lang,
          // Without artwork, the article names the site's link-preview image, as its og:image does.
          image: new URL(cover ? cover.image.src : shareImage.url, site.url).href,
        }}
      />
    </main>
  );
}
