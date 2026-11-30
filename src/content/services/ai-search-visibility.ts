import { commonFaq } from "@/content/products/shared";
import type { Service } from "./types";

export const aiSearchVisibility = {
  kind: "service",
  slug: "ai-search-visibility",
  name: "AI search visibility",
  icon: "ai-search",
  short: "Get your business named when people ask ChatGPT, Gemini, Claude, Perplexity or Google AI (AEO and GEO).",
  meta: {
    title: "AI search visibility: AEO and GEO services",
    description:
      "AEO and GEO services. Start with a free check: does ChatGPT recommend your business? Then we fix the gaps, publish what AI needs to name you and report every month.",
  },
  hero: {
    eyebrow: "Service",
    heading: "Get recommended by ChatGPT",
    accent: "when your customers ask AI.",
    lede: "More people now ask AI what to buy and who to hire, and it names only a few businesses. Start with a free check: we ask ChatGPT and other AI tools what your buyers ask, and show you who they name and what to fix.",
  },
  screen: "ai-search",
  problem: {
    heading: "Your buyers ask AI first",
    lede: "A customer asks an AI for the best option near them. It names three businesses. None of them is you.",
    items: [
      {
        icon: "chat",
        title: "Customers ask AI, not Google",
        body: "Instead of ten blue links, they get one answer. If you are not in it, they never see you.",
        fix: "We find the questions your buyers ask AI.",
      },
      {
        icon: "users",
        title: "AI names your competitors",
        body: "AI tools recommend the businesses they can read about and trust. Right now, that is someone else.",
        fix: "We show you who gets named, and why.",
      },
      {
        icon: "search",
        title: "Old SEO is not enough",
        body: "Ranking on Google page one does not mean ChatGPT will mention you. AI looks for more.",
        fix: "We add what AI looks for: answers, facts and trusted mentions.",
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
      { icon: "search", title: "Free AI check", body: "We ask AI tools the questions your buyers ask and record who gets named." },
      { icon: "target", title: "Gap map", body: "Where competitors are mentioned and you are not, and the reason why." },
      { icon: "pen", title: "Pages AI can read", body: "Clear answer pages, FAQs and comparisons, written in your voice." },
      { icon: "code", title: "Structured data", body: "Schema markup, llms.txt and clean page structure, so machines understand you." },
      { icon: "globe", title: "Mentions elsewhere", body: "Directories, reviews and listings that AI trusts, kept accurate." },
      { icon: "chart", title: "Monthly tracking", body: "A simple report: which questions now name you, in which AI tools." },
    ],
  },
  steps: {
    heading: "What we do every month",
    lede: "First we learn your business: what you sell, where, and what makes you different. Then four steps repeat every month.",
    items: [
      { when: "01 · Ask", title: "We ask what your buyers ask", body: "The same questions, in every AI tool we track." },
      { when: "02 · Find", title: "We find the gaps", body: "Who gets named instead of you, and what AI is missing." },
      { when: "03 · Fix", title: "We publish the fixes", body: "Pages, facts and listings, in your voice. You approve first." },
      { when: "04 · Report", title: "We show you what changed", body: "A short report: where you are named, and what comes next." },
    ],
  },
  worksWith: ["ChatGPT", "Google AI Overviews", "Google AI Mode", "Gemini", "Perplexity", "Claude", "Grok", "Schema.org", "llms.txt"],
  audience: {
    heading: "Who it is for",
    lede: "Any business whose buyers research before they choose.",
    items: [
      { icon: "heart", title: "Clinics", body: "Patients ask AI for the best doctor or dentist near them." },
      { icon: "graduation", title: "Schools and coaching", body: "Parents ask AI to compare schools and classes." },
      { icon: "bag", title: "Shops and brands", body: "Shoppers ask AI what to buy, and where." },
      { icon: "factory", title: "Manufacturers", body: "Buyers ask AI to shortlist suppliers." },
      { icon: "code", title: "Software firms", body: "Teams ask AI which tool or partner to pick." },
      { icon: "handshake", title: "Service companies", body: "From lawyers to logistics, people ask AI who to hire." },
    ],
  },
  engage: {
    heading: "Ways to work with us",
    lede: "Start with a free check to see where you stand. Keep going only if it makes sense.",
    items: [
      {
        name: "Free AI check",
        term: "Free · one time",
        for: "Does ChatGPT recommend your business? Find out before you spend anything.",
        points: [
          "Your buyers' questions, asked in ChatGPT and other AI tools",
          "Which tools name you, and which name your competitors",
          "A short list of what to fix first",
        ],
      },
      {
        name: "Monthly programme",
        term: "Every month",
        for: "We find the gaps, publish the fixes and report back.",
        points: ["Fixes you approve before they go live", "The same questions asked again each month", "A plain report and next month's plan"],
      },
      {
        name: "With a new website",
        term: "Built in",
        for: "Building a new site with us? It is ready for AI from the first day.",
        points: ["Answer pages and FAQs planned in", "Structured data and llms.txt built in", "Add monthly tracking any time"],
      },
    ],
    footnote: "The price depends on how many questions, AI tools and locations we track. You get a fixed quote first.",
  },
  proof: [],
  faq: [
    {
      q: "What are AEO and GEO?",
      a: "AEO means answer engine optimisation: making your business the answer when someone asks an AI a question. GEO means generative engine optimisation: getting named inside AI-written results. They are the new cousins of SEO.",
    },
    {
      q: "What do I get from the free check?",
      a: "We ask ChatGPT and the other AI tools your buyers use the questions your buyers ask. You see which tools name you, which name your competitors instead, and a short list of what to fix first. You do not have to buy anything after it.",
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
      q: "Which AI tools do you check?",
      a: "ChatGPT, Gemini, Claude, Perplexity, Grok and Google's AI answers. We agree the list with you at the start. Checking a tool's answers does not mean we partner with it.",
    },
    {
      q: "What is in the monthly report?",
      a: "Which of your questions name you in each AI tool, who was named instead, what we fixed this month and what we will do next. One short report, in plain words.",
    },
    {
      q: "Do you post fake reviews or spam?",
      a: "Never. We help you ask real customers for reviews and keep your details correct everywhere. Tricks can backfire, and they are not honest.",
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
} as const satisfies Service;

/**
 * The parts only the AI search visibility page shows. The demo business,
 * Brightroof Solar, is made up, and its competitors stay unnamed so no real
 * business appears in a sample answer.
 */
export const aiSearchStory = {
  hero: {
    index: "01",
    lead: "Get recommended by",
    // The tools the headline cycles through, and the marks under it. We check their answers; we partner with none of them.
    engines: [
      { id: "chatgpt", label: "ChatGPT" },
      { id: "gemini", label: "Gemini" },
      { id: "claude", label: "Claude" },
      { id: "perplexity", label: "Perplexity" },
      { id: "google-ai", label: "Google AI" },
    ],
    checks: "We check answers from",
    cta: { label: "Get the free AI check", href: "/contact" },
  },
  demo: {
    title: "Brightroof Solar · AI answer check",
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
    caption: "Illustrative screen · made-up business and sample data",
  },
  shift: {
    eyebrow: "What changed",
    heading: "Search gave a list.",
    accent: "AI gives one answer.",
    lede: "Buyers used to scan ten links. Now many ask an AI and read one answer that names a few businesses.",
    then: {
      label: "Before · a page of links",
      query: "solar installer jaipur",
      you: 4,
      youLabel: "You",
      note: "Fourth on the page could still get the click.",
    },
    now: {
      label: "Now · one answer",
      question: "Best solar installer in Jaipur?",
      answer: { lead: "People in Jaipur often pick", names: ["Competitor A", "Competitor B", "Competitor C"] },
      missing: "You: not in the answer",
      note: "Not in the answer? Then the buyer never sees you.",
    },
  },
  terms: {
    eyebrow: "SEO, AEO and GEO",
    heading: "Three ways to be found,",
    accent: "in plain words.",
    items: [
      {
        key: "SEO",
        name: "Search engine optimisation",
        goal: "Rank high in the list of links.",
        needs: ["Fast, well-built pages", "The words buyers search for", "Links from other sites"],
      },
      {
        key: "AEO",
        name: "Answer engine optimisation",
        goal: "Be the answer when someone asks AI.",
        needs: ["Direct answers to real questions", "FAQs on your key pages", "Clear facts about you"],
      },
      {
        key: "GEO",
        name: "Generative engine optimisation",
        goal: "Be named and cited in AI-written results.",
        needs: ["Mentions on sites AI trusts", "Real reviews", "The same facts everywhere"],
      },
    ],
    note: "AEO and GEO build on good SEO. We work on all three.",
  },
  factors: {
    eyebrow: "How AI chooses",
    heading: "How AI decides",
    accent: "whom to name.",
    lede: "AI tools repeat what they can read and trust. Five things make the difference, and we work on each one.",
    items: [
      { icon: "globe", title: "Trusted sources", looks: "Mentions on sites it already trusts: directories, guides and news.", we: "List you in the right places." },
      { icon: "document", title: "Clear facts", looks: "Plain answers: what you sell, where, and for whom.", we: "Write answer pages and FAQs in your voice." },
      { icon: "building", title: "One clear identity", looks: "One name, one address, one business, linked everywhere.", we: "Add structured data, so machines know who you are." },
      { icon: "star", title: "Real reviews", looks: "What real customers say, on sites people trust.", we: "Help you ask happy customers. Never fake reviews." },
      { icon: "repeat", title: "The same facts everywhere", looks: "Matching details on your site, listings and profiles.", we: "Fix old, wrong or mixed-up details." },
    ],
    lookLabel: "AI looks for",
    weLabel: "We",
    core: {
      label: "The AI answer",
      question: "Best solar installer in Jaipur?",
      lead: "For rooftop solar in Jaipur, many buyers recommend",
      name: "Brightroof Solar",
      rest: "for clear quotes and strong local reviews.",
      sourcesLabel: "Sources",
      sources: ["Your answer page", "A review site", "A local directory"],
    },
  },
  loop: {
    eyebrow: "Every month",
    centre: "Every month",
    start: { label: "Month one", body: "We learn your business and agree the questions to track." },
  },
  report: {
    eyebrow: "Your report",
    heading: "What you see",
    accent: "every month.",
    lede: "One short report in plain words. No dashboard to learn.",
    title: "Brightroof Solar · AI visibility report",
    period: "Sample month",
    total: 12,
    namedLabel: "Questions that name you",
    // How many of the twelve tracked questions name the business, per tool.
    engines: [
      { id: "chatgpt", named: 7 },
      { id: "gemini", named: 5 },
      { id: "claude", named: 6 },
      { id: "perplexity", named: 4 },
      { id: "google-ai", named: 3 },
    ],
    questionsLabel: "Question by question",
    questions: [
      { q: "Best solar installer in Jaipur?", named: [true, true, false, true, false] },
      { q: "Rooftop solar cost for a 3 kW home?", named: [true, false, true, false, false] },
      { q: "Who handles the solar subsidy paperwork?", named: [false, true, true, false, true] },
      { q: "Solar company near Model Town?", named: [true, false, false, true, false] },
    ],
    insteadLabel: "Named instead",
    instead: [
      { name: "Competitor A", count: 9 },
      { name: "Competitor B", count: 6 },
      { name: "Competitor C", count: 4 },
    ],
    doneLabel: "Done this month",
    done: ["Answer page: rooftop solar costs", "3 local listings corrected", "FAQ added to the home page"],
    nextLabel: "Next month",
    next: ["Comparison page: on-grid or hybrid", "Ask recent customers for reviews"],
    callouts: [
      { title: "Where you are named", body: "For each AI tool, how many of your questions name you." },
      { title: "Question by question", body: "The exact questions we asked, and which tools named you." },
      { title: "Who is named instead", body: "The businesses AI picks when it does not pick you." },
      { title: "What we did, what is next", body: "The fixes we published, and the plan for next month." },
    ],
    caption: "Illustrative report · made-up business and sample data",
  },
  limits: {
    eyebrow: "Honest limits",
    heading: "What we promise,",
    accent: "and what no one can.",
    lede: "AI tools decide for themselves. Anyone who guarantees you a spot in ChatGPT is guessing.",
    promise: {
      label: "We promise",
      items: [
        "Clear, true facts about you, in the places AI reads",
        "Nothing goes live until you approve it",
        "A report every month: which answers name you, and which do not",
        "No fake reviews, no spam, no tricks",
      ],
    },
    cannot: {
      label: "No one can promise",
      items: ["A fixed place in any AI answer", "Results by a set date", "The same answer every time: AI answers change"],
    },
    line: "No one controls what AI says. We give it clear, true reasons to name you, and show you every month what it said.",
  },
  ourselves: {
    eyebrow: "Proof on our own site",
    heading: "We do it on our own site first.",
    lede: "Before we work on your visibility, we do the same work on pixelkrafts.in. Anyone can check it.",
    file: "pixelkrafts.in/llms.txt",
    excerpt: "Excerpt · the opening line and section headings",
    // The opening lines of public/llms.txt, as published.
    lines: [
      "# PixelKrafts",
      "> PixelKrafts (PixelKrafts Software Solutions) is an AI-native software company in India, serving businesses in India, the UAE, Canada and the US…",
      "## Products",
      "## Services",
      "## Offices",
      "## Company facts",
    ],
    link: "Open our llms.txt",
    points: [
      "A public llms.txt that tells AI tools who we are",
      "Structured data on every page",
      "Plain answers to common questions on our main pages",
      "The same company facts on every page",
    ],
  },
  tracker: {
    eyebrow: "Service or product",
    heading: "The work, or the tracker.",
    service: { label: "This service", body: "We do the work for you: find the gaps, publish the fixes and report every month." },
    product: { label: "Our product" },
  },
  cta: {
    heading: "Free check: does ChatGPT recommend your business?",
    lede: "We ask ChatGPT and the other AI tools your buyers use the questions your buyers ask. You see which tools name you, which name your competitors, and what to fix first.",
  },
} as const;
