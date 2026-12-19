import { SmartLink } from "@/components/ui/smart-link";
import { insightsPage, type insights } from "@/content/insights";
import type { Href } from "@/content/types";
import { PublishedDate } from "./published-date";
import { readingTime } from "./reading-time";

type InsightListProps = { posts: readonly (typeof insights)[number][]; as?: "h2" | "h3" };

/** Articles as rows: the topic, the title large, then the date and the reading time. */
export function InsightList({ posts, as: Heading = "h2" }: InsightListProps) {
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.slug} className="border-t border-divider last:border-b">
          <article className="sweep-host relative grid gap-x-10 gap-y-2 py-6 sm:py-9 lg:grid-cols-[11rem_minmax(0,1fr)_auto] lg:items-baseline">
            <p className="text-small text-accent">{post.categories[0]}</p>
            <Heading className="max-w-[26em] text-title text-balance sm:text-heading">
              <SmartLink href={`/insights/${post.slug}` as Href} className="after:absolute after:inset-0">
                <span className="sweep">{post.title}</span>
              </SmartLink>
            </Heading>
            <p className="text-small text-muted tabular-nums lg:text-right">
              <PublishedDate published={post.published} />
              <span aria-hidden="true"> · </span>
              {readingTime(insightsPage.readingTime, post.readMinutes)}
            </p>
          </article>
        </li>
      ))}
    </ul>
  );
}
