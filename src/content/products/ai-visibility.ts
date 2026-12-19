import { commonFaq } from "@/content/common-faq";
import type { Product } from "@/content/types";

export const aiVisibility = {
  kind: "product",
  slug: "ai-visibility",
  name: "Visibility OS",
  icon: "ai-search",
  screen: "visibility",
  short: "See how often ChatGPT, Gemini and other AI tools name your business, and who they name instead.",
  meta: {
    title: "Visibility OS: AI visibility tracker for business",
    description: "An AI visibility tracker built for your business. It asks ChatGPT, Claude, Gemini and Perplexity what your buyers ask, and shows who they name.",
  },
  hero: {
    heading: "See when AI names your business.",
    accent: "And what to fix when it doesn't.",
    lede: "We set up a tracker that asks AI tools the questions your buyers ask, and shows who gets named.",
  },
  workspace: {
    nav: [
      { icon: "chart", label: "Overview" },
      { icon: "search", label: "Questions" },
      { icon: "eye", label: "Engines" },
      { icon: "globe", label: "Sources" },
      { icon: "pen", label: "Fixes" },
      { icon: "document", label: "Reports" },
    ],
    title: "AI visibility this month",
    sub: "Your buyers' questions, asked to seven AI assistants.",
    stats: [
      { label: "Questions tracked", value: "40" },
      { label: "Answers naming you", value: "22%" },
      { label: "Fixes waiting for you", value: "2" },
    ],
    list: {
      label: "Questions",
      meta: "Biggest gap first",
      rows: [
        {
          who: "Q1",
          title: "Best modular kitchens in Pune",
          note: "Brand A is named by 5 of 7 engines",
          tag: { label: "Gap", tone: "brand" },
          action: "See fix",
        },
        {
          who: "Q2",
          title: "Modular kitchen cost per foot",
          note: "No engine names you yet",
          tag: { label: "Gap", tone: "brand" },
          action: "See fix",
        },
        {
          who: "Q3",
          title: "Kitchen makers near Baner",
          note: "Named by 4 of 7 engines",
          tag: { label: "Named", tone: "ink" },
          action: "Open",
        },
        {
          who: "Q4",
          title: "Who fits a kitchen in a week?",
          note: "Perplexity cites your answer page",
          tag: { label: "Cited", tone: "ink" },
          action: "Open",
        },
        {
          who: "Q5",
          title: "Modular or carpenter-made?",
          note: "Fix planned for next week",
          tag: { label: "Planned", tone: "line" },
          action: "Open",
        },
      ],
    },
    panels: [
      {
        kind: "bars",
        label: "Share of answers",
        items: [
          { label: "Brand A", value: 46, text: "46%" },
          { label: "Brand B", value: 31, text: "31%" },
          { label: "You", value: 22, text: "22%" },
          { label: "Brand C", value: 12, text: "12%" },
        ],
      },
      {
        kind: "status",
        label: "Fixes this month",
        items: [
          { title: "Kitchen cost answer page", note: "Live on your site", status: "Live", tone: "ink" },
          { title: "City directory listing", note: "Sent for your OK", status: "Draft", tone: "brand" },
          { title: "Modular or custom page", note: "Next week", status: "Planned", tone: "line" },
        ],
      },
    ],
    toast: "Fix sent for your OK",
  },
  inside: [
    {
      title: "Your buyers' questions",
      body: "Asked again every month.",
      visual: { kind: "chat", ask: "Best modular kitchens in Pune?", reply: "Top picks: Brand A, Brand B, and you." },
    },
    {
      title: "Seven AI tools",
      body: "ChatGPT, Claude, Gemini, Perplexity, Google AI, Meta AI and DeepSeek.",
      visual: { kind: "flow", from: ["Your question"], to: ["ChatGPT", "Gemini", "Perplexity"] },
    },
    {
      title: "You next to competitors",
      body: "How often each of you is named.",
      visual: {
        kind: "bars",
        label: "Share of answers",
        items: [
          { label: "Brand A", value: 100 },
          { label: "Brand B", value: 67 },
          { label: "You", value: 48 },
          { label: "Brand C", value: 26 },
        ],
      },
    },
    {
      title: "Sources AI trusts",
      body: "The sites the answers quote, and which ones miss you.",
      visual: { kind: "scan", source: "Answer sources", fields: ["Directory", "Reviews", "Forum", "Guide"] },
    },
    {
      title: "Fixes by our team",
      body: "Nothing is published until you say yes.",
      visual: { kind: "track", stages: ["Gap found", "Fix drafted", "You approve"] },
    },
    {
      title: "A monthly report",
      body: "What changed and what comes next.",
      visual: { kind: "notice", icon: "document", title: "Monthly report", note: "November · 40 questions", status: "Sent" },
    },
  ],
  faq: [
    commonFaq.madeForYou,
    {
      q: "Can you promise AI will name us?",
      a: "No one can, because each AI decides for itself. We promise the work: clear, true facts in the places AI reads, and a report every month that shows what changed.",
    },
    {
      q: "How is this different from your AI search service?",
      a: "This is the tracker. The service is the work our team does to close the gaps it finds.",
      link: { label: "See AI search visibility", href: "/services/ai-search-visibility" },
    },
    commonFaq.cost,
  ],
} as const satisfies Product;
