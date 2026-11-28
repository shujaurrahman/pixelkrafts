// The small words every service page shares: section eyebrows and the tile
// that sends people to ask about anything a list leaves out.
export const serviceLabels = {
  hub: { label: "Services", href: "/services" },
  eyebrow: "Service",
  problem: "The problem",
  plain: "The solution",
  stats: "PixelKrafts in numbers",
  ships: "Capabilities",
  steps: "How we work",
  worksWith: "Tools we work with",
  flow: "How it fits",
  handover: "Handover",
  engage: "Engagement models",
  audience: "Who it is for",
  industries: { label: "See it by industry or team", detail: "Solutions" },
  proof: "Related work",
  faq: "Questions people ask",
  related: "Related offerings",
  askUs: {
    title: "Something else?",
    body: "Tell us the job. If it is software, we can probably help.",
    link: { label: "Ask us", href: "/contact" },
  },
} as const;
