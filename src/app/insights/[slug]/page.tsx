import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArticleFacts } from "@/components/insights/article-facts";
import { MoreInsights } from "@/components/insights/more-insights";
import { readingTime } from "@/components/insights/reading-time";
import { LegalProse } from "@/components/legal/legal-prose";
import { NextSteps } from "@/components/sections/next-steps";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/ui/json-ld";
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
  const { hero, posts, article, nextSteps } = insightsPage;
  const path = `/insights/${post.slug}` as const;
  // A cover the copy deck rates weak stays off the article; the title leads instead.
  const cover = post.typographicCover ? null : post.cover;

  return (
    <main id="main">
      <PageHero
        breadcrumb={[...hero.breadcrumb, { label: post.title, href: path }]}
        eyebrow={article.eyebrow}
        heading={post.title}
        eyebrowDetail={post.categories[0]}
        lede={post.excerpt}
      >
        <ArticleFacts
          labels={article.facts}
          author={post.author}
          published={post.published}
          readingTime={readingTime(posts.readingTimeTemplate, post.readMinutes)}
        />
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
      <MoreInsights
        heading={article.more.heading}
        link={article.more.link}
        posts={insights.filter((other) => other.slug !== post.slug)}
        readingTimeTemplate={posts.readingTimeTemplate}
      />
      <NextSteps {...nextSteps} />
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
