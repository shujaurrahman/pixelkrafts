import { Reveal } from "@/components/motion/reveal";
import { snapCardSm, snapRowSm } from "@/components/ui/snap-row";
import { cx } from "@/lib/cx";
import { type Insight, InsightCard } from "./insight-card";
import { readingTime } from "./reading-time";

type InsightListProps = {
  posts: readonly Insight[];
  readingTimeTemplate: string;
  /** The first post leads across both columns, its cover beside the words from 1080px. */
  lead?: boolean;
  /** On phones, one row that scrolls sideways: for a short list under an article, not the main list. */
  rail?: boolean;
};

/** Articles in two columns from 760px, in the order the content module lists them. */
export function InsightList({ posts, readingTimeTemplate, lead = false, rail = false }: InsightListProps) {
  return (
    <Reveal
      as="ul"
      stagger={110}
      className={cx("grid gap-x-8 gap-y-12 md:grid-cols-2", rail ? snapRowSm : "max-sm:gap-y-10")}
    >
      {posts.map((post, index) => {
        const leads = lead && index === 0;
        return (
          <li key={post.slug} className={cx(leads && "md:col-span-2", rail && snapCardSm)}>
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
