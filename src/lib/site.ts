// The brand name and deployed origin. Titles and descriptions live in @/content/global.
export const site = {
  name: "PixelKrafts",
  url: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.pixelkrafts.in"),
} as const;
