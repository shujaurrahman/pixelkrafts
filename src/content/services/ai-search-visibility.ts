import { commonFaq } from "@/content/common-faq";
import type { Service } from "@/content/types";

export const aiSearchVisibility = {
  kind: "service",
  slug: "ai-search-visibility",
  name: "AI search visibility",
  icon: "ai-search",
  screen: "ai-search",
  short: "Get your business named when people ask ChatGPT, Gemini, Claude or Google AI. Also called AEO and GEO.",
  meta: {
    title: "AI search visibility: AEO and GEO services",
    description:
      "AEO and GEO services. Start with a free check: does ChatGPT recommend your business? Then we fix the gaps, publish what AI needs to name you and report every month.",
  },
  hero: {
    heading: "Get recommended by ChatGPT",
    accent: "when your customers ask AI.",
    lede: "Start with a free check. We ask AI what your buyers ask, and show you who it names.",
  },
  inside: [
    {
      title: "A free AI check",
      body: "Who AI names today, and who it misses.",
      visual: { kind: "chat", ask: "Best dentist near me?", reply: "People often pick Clinic A, Clinic B or Clinic C." },
    },
    {
      title: "The gap",
      body: "You next to your competitors.",
      visual: {
        kind: "bars",
        label: "Times named",
        items: [
          { label: "Clinic A", value: 100 },
          { label: "Clinic B", value: 64 },
          { label: "You", value: 18 },
        ],
      },
    },
    {
      title: "Pages AI can read",
      body: "Clear answers, written in your voice.",
      visual: { kind: "scan", source: "Your new page", fields: ["The question", "A clear answer", "Proof"] },
    },
    {
      title: "Facts for machines",
      body: "Structured data and llms.txt.",
      visual: { kind: "flow", from: ["Your website"], to: ["Who you are", "What you do", "Where you are"] },
    },
    {
      title: "The same facts everywhere",
      body: "Directories, maps and reviews.",
      visual: { kind: "grid", label: "Kept correct on", items: ["Google Maps", "Directories", "Reviews", "LinkedIn"], picked: 0 },
    },
    {
      title: "A monthly report",
      body: "Which questions name you now.",
      visual: { kind: "notice", icon: "chart", title: "Monthly report", note: "Before and after, for each AI tool", status: "Sent" },
    },
  ],
  faq: [
    {
      q: "What are AEO and GEO?",
      a: "AEO means answer engine optimisation: being the answer when someone asks an AI. GEO means generative engine optimisation: being named inside AI-written results. Both build on good SEO.",
    },
    {
      q: "Can you guarantee ChatGPT will recommend us?",
      a: "No one honestly can, because AI tools decide for themselves. We give them clear, true reasons to name you, and show you every month which answers do.",
    },
    {
      q: "Do you post fake reviews or spam?",
      a: "Never. We help you ask real customers for reviews, and keep your details correct everywhere.",
    },
    commonFaq.cost,
  ],
} as const satisfies Service;

/**
 * The parts only the AI search visibility page shows. The demo business,
 * Brightroof Solar, is made up, and its competitors stay unnamed so no real
 * business appears in a sample answer.
 */
export const aiSearchStory = {
  hero: {
    lead: "Get recommended by",
    // The tools the headline turns through. We check their answers; we partner with none of them.
    engines: [
      { id: "chatgpt", label: "ChatGPT" },
      { id: "gemini", label: "Gemini" },
      { id: "claude", label: "Claude" },
      { id: "perplexity", label: "Perplexity" },
      { id: "google-ai", label: "Google AI" },
    ],
    cta: { label: "Get the free AI check", href: "/contact" },
  },
  demo: {
    title: "AI answer check",
    description:
      "A made-up solar installer in Jaipur asks five AI tools: best solar installer in Jaipur? At first none of them names it; they name competitors. We publish four fixes after the owner approves them: an answer page, business facts as structured data, corrected local listings and review requests to real customers. When we ask again, three of the five tools name the company.",
    business: "Brightroof Solar",
    question: "Best solar installer in Jaipur?",
    steps: ["Ask", "Read the answers", "Fix the gaps", "Check again"],
    // Who each tool names, before and after the fixes, in the order of the hero engines.
    answers: [
      { id: "chatgpt", before: ["Competitor A", "Competitor B", "Competitor C"], after: ["Competitor A", "Brightroof Solar", "Competitor B"] },
      { id: "gemini", before: ["Competitor B", "Competitor A", "Competitor D"], after: ["Brightroof Solar", "Competitor B", "Competitor A"] },
      { id: "claude", before: ["Competitor A", "Competitor C", "Competitor D"], after: ["Competitor A", "Competitor C", "Competitor D"] },
      { id: "perplexity", before: ["Competitor C", "Competitor A", "Competitor B"], after: ["Competitor C", "Brightroof Solar", "Competitor A"] },
      { id: "google-ai", before: ["Competitor A", "Competitor B", "Competitor D"], after: ["Competitor A", "Competitor B", "Competitor D"] },
    ],
    fixes: [
      { icon: "pen", label: "Answer page: rooftop solar in Jaipur" },
      { icon: "code", label: "Business facts added as structured data" },
      { icon: "globe", label: "Listings corrected on 3 local directories" },
      { icon: "star", label: "Review requests sent to real customers" },
    ],
    fixesLabel: "Fixes to publish",
    approve: "You approve first",
    status: { asking: "Asking…", named: "Named", missing: "Not named" },
    tally: "Named in {count} of {total}",
  },
  closing: {
    heading: "Does AI recommend you?",
    lede: "Send us your business name. We ask five AI tools what your buyers ask, and show you who they name. It is free.",
    cta: { label: "Get the free AI check", href: "/contact" },
  },
} as const;
