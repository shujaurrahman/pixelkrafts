import { Reveal } from "@/components/motion/reveal";
import { type Insight, InsightCard } from "./insight-card";
import { readingTime } from "./reading-time";

type InsightListProps = {
  posts: readonly Insight[];
  readingTimeTemplate: string;
  /** The first post leads across both columns, its cover beside the words from 1080px. */
  lead?: boolean;
};

/** Articles in two columns from 760px, in the order the content module lists them. */
export function InsightList({ posts, readingTimeTemplate, lead = false }: InsightListProps) {
  return (
    <Reveal as="ul" stagger={110} className="grid gap-x-8 gap-y-12 md:grid-cols-2">
      {posts.map((post, index) => {
        const leads = lead && index === 0;
        return (
          <li key={post.slug} className={leads ? "md:col-span-2" : undefined}>
            <InsightCard
              post={post}
              readingTime={readingTime(readingTimeTemplate, post.readMinutes)}
              lead={leads}
            />
          </li>
        );
      })}
    </Reveal>
  );
}
