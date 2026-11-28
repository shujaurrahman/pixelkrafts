import type { ReactNode } from "react";
import { PublishedDate } from "./published-date";

type ArticleFactsProps = {
  labels: { author: string; published: string; readingTime: string };
  author: string;
  /** ISO date and time. */
  published: string;
  readingTime: string;
};

/**
 * Who wrote the article, when, and how long it takes to read: one row under
 * the centred title, a mono label over each value, the three split by hairlines.
 */
export function ArticleFacts({ labels, author, published, readingTime }: ArticleFactsProps) {
  const facts: { label: string; value: ReactNode }[] = [
    { label: labels.author, value: author },
    { label: labels.published, value: <PublishedDate published={published} /> },
    { label: labels.readingTime, value: readingTime },
  ];

  return (
    <dl className="flex flex-wrap justify-center gap-y-4 border-t border-divider pt-6">
      {facts.map((fact) => (
        <div key={fact.label} className="flex flex-col gap-y-2 border-divider px-5 not-first:border-s sm:px-8">
          <dt className="font-mono text-micro text-muted uppercase">{fact.label}</dt>
          <dd className="text-small font-medium text-pretty tabular-nums">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
