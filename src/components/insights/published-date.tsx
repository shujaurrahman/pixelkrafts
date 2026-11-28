// The date as it fell in India, where the posts are written, so a post sent
// late on May 16 UTC reads "May 17, 2026". The zone is fixed, so server and
// browser print the same words.
const dateLabel = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "Asia/Kolkata" });

/** A post's publish date in words, with the ISO date for machines. */
export function PublishedDate({ published }: { published: string }) {
  return <time dateTime={published}>{dateLabel.format(Date.parse(published))}</time>;
}
