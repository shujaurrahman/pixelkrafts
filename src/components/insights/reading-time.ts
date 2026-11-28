/** Fills the reading-time template with a post's minutes, as in "4 min read". */
export function readingTime(template: string, minutes: number) {
  return template.replace("{minutes}", String(minutes));
}
