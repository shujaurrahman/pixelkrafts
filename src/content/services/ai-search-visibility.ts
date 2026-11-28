import type { Offering } from "@/content/types";
import { commonFaq } from "@/content/products/shared";

export const aiSearchVisibility = {
  kind: "service",
  slug: "ai-search-visibility",
  name: "AI search visibility",
  icon: "ai-search",
  short: "Get your business named when people ask ChatGPT, Gemini or Google AI (AEO and GEO).",
  meta: {
    title: "AI search visibility: AEO and GEO services",
    description:
      "AEO and GEO services: we find the questions buyers ask ChatGPT, Gemini and Google AI, fix the gaps and publish the pages AI needs to name you.",
  },
  hero: {
    eyebrow: "Service",
    heading: "Get recommended by ChatGPT",
    accent: "when your customers ask AI.",
    lede: "More people now ask ChatGPT, Gemini and Google's AI answers what to buy and who to hire. We make sure the answer includes your business, with a link to you.",
  },
  screen: "ai-search",
  problem: {
    heading: "The problem, in one picture",
    lede: "A customer asks an AI for the best option near them. It names three businesses. None of them is you.",
    items: [
      {
        title: "Customers ask AI, not Google",
        body: "Instead of ten blue links, they get one answer. If you are not in it, you do not exist for them.",
      },
      {
        title: "AI names your competitors",
        body: "AI tools recommend the businesses they can read about and trust. Right now, that is someone else.",
      },
      {
        title: "Old SEO is not enough",
        body: "Ranking on Google page one does not mean ChatGPT will mention you. AI looks for different signals.",
      },
    ],
  },
  plain: {
    heading: "In plain words",
    body: "AI tools are like a very well-read friend. When someone asks, \"Who makes the best school bags in Delhi?\", the friend repeats what it has read. We make sure there is clear, true, easy-to-read information about you in the places AI reads, so the friend mentions you.",
    points: [
      "AEO, answer engine optimisation: be the answer AI gives",
      "GEO, generative engine optimisation: be named in AI-written results",
      "We check ChatGPT, Gemini, Perplexity, Claude, Grok and Google AI answers",
      "We do it on our own site first, including a public llms.txt",
    ],
  },
  ships: {
    heading: "What we do for you",
    lede: "Done for you, not another dashboard to learn.",
    items: [
      { icon: "search", title: "AI visibility check", body: "We ask AI tools the questions your buyers ask and record who gets named." },
      { icon: "target", title: "Gap map", body: "Where competitors are mentioned and you are not, and the reason why." },
      { icon: "pen", title: "Pages AI can read", body: "Clear answer pages, FAQs and comparisons, written in your voice." },
      { icon: "code", title: "Structured data", body: "Schema markup, llms.txt and clean page structure, so machines understand you." },
      { icon: "globe", title: "Mentions elsewhere", body: "Directories, reviews and listings that AI trusts, kept accurate." },
      { icon: "chart", title: "Monthly tracking", body: "A simple report: which questions now name you, in which AI tools." },
    ],
  },
  steps: {
    heading: "How it works",
    lede: "Four steps, repeated every month, so your place in AI answers keeps growing.",
    items: [
      { when: "01 · Learn", title: "We learn your business", body: "Your products, prices, reviews and what makes you different." },
      { when: "02 · Find", title: "We find the questions", body: "What your buyers ask AI, and who each AI tool names today." },
      { when: "03 · Fix", title: "We fix the gaps", body: "We publish the pages and facts AI needs, in your voice, after your approval." },
      { when: "04 · Track", title: "We track the answers", body: "Each month we re-ask the questions and show you what changed." },
    ],
  },
  worksWith: ["ChatGPT", "Google AI Overviews", "Google AI Mode", "Gemini", "Perplexity", "Claude", "Grok", "Schema.org", "llms.txt"],
  proof: [],
  faq: [
    {
      q: "What are AEO and GEO?",
      a: "AEO means answer engine optimisation: making your business the answer when someone asks an AI a question. GEO means generative engine optimisation: getting named inside AI-written results. They are the new cousins of SEO.",
    },
    {
      q: "Can you guarantee ChatGPT will recommend us?",
      a: "No one honestly can, because AI tools decide for themselves. What we can do is give them clear, true reasons to mention you, and show you every month which answers name you.",
    },
    {
      q: "Is this different from SEO?",
      a: "It builds on it. Good SEO still helps, but AI tools also look for direct answers, structured facts and mentions on other trusted sites. We work on all three.",
    },
    {
      q: "Who needs AEO and GEO services?",
      a: "Any business whose buyers research before they choose: clinics, schools, shops, factories, software firms and service companies. If people ask AI who to hire or what to buy in your field, AI search visibility matters to you.",
    },
    {
      q: "How long until we see results?",
      a: "It varies by industry and competition. We share the first visibility check in the first weeks, so you can see where you start, then report progress monthly.",
    },
    commonFaq.cost,
  ],
  related: ["web-platforms", "store-engine", "ai-agents"],
} as const satisfies Offering;
