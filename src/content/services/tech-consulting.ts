import { commonFaq } from "@/content/products/shared";
import type { Service } from "./types";

export const techConsulting = {
  kind: "service",
  slug: "tech-consulting",
  name: "Tech consulting",
  icon: "compass",
  short: "Clear advice before you spend: architecture, AI, build or buy, cloud costs and security basics.",
  meta: {
    title: "Technology consulting for growing businesses",
    description:
      "Tech consulting from engineers who build every week: architecture reviews, AI readiness, build or buy, cloud costs, security basics and a written plan you own.",
  },
  hero: {
    eyebrow: "Service",
    heading: "Make the big tech decisions",
    accent: "with a clear plan.",
    lede: "Engineers who build software every week look at what you have, compare your options in plain words and write down what to do next. Build the plan with us, your own team or anyone else.",
  },
  screen: "consulting",
  problem: {
    heading: "Sound familiar?",
    items: [
      {
        icon: "rupee",
        title: "You are about to spend a lot",
        body: "A new system, a big quote or a new hire, and no one on your side to say if it is right.",
        fix: "A second opinion from people who build, before you sign.",
      },
      {
        icon: "layers",
        title: "Your software grew by accident",
        body: "Tools were added one at a time. Now things break, and nobody has the full picture.",
        fix: "A map of what you have, and what to fix first.",
      },
      {
        icon: "spark",
        title: "Everyone says \"use AI\"",
        body: "You hear it everywhere, but nobody shows where it would save you time or money.",
        fix: "AI ideas ranked by value, effort and risk.",
      },
    ],
  },
  plain: {
    heading: "In plain words",
    body: "Think of a check-up from a doctor who also does the surgery. We look at your software, your costs and your plans, tell you plainly what is fine and what is not, and write down the safest next steps. What happens after that is your call.",
    points: [
      "Advice from engineers who build and ship every week",
      "A written plan, not just a call",
      "Options compared honestly, including doing nothing",
      "No lock-in: build the plan with anyone",
    ],
  },
  ships: {
    heading: "What we advise on",
    lede: "Bring one question or the whole picture.",
    items: [
      { icon: "layers", title: "Architecture review", body: "How your systems fit together, what will not grow with you and what to fix first." },
      { icon: "spark", title: "AI readiness", body: "Where AI would really help, which idea to try first, and what data it needs." },
      { icon: "plug", title: "Build or buy", body: "Custom software, a ready-made tool or a mix of both, compared side by side." },
      { icon: "cloud", title: "Cloud and costs", body: "What you pay each month for hosting and tools, and where it can drop." },
      { icon: "shield", title: "Security basics", body: "Backups, logins, keys and access: the gaps that put your data at risk." },
      { icon: "search", title: "Tech due diligence", body: "A plain-words look at a product's code and team before you invest or buy." },
      { icon: "target", title: "Product roadmap", body: "What to build first, what can wait, and how to tell if it worked." },
    ],
  },
  steps: {
    heading: "How it works",
    lede: "Four steps, from your question to a plan you can act on.",
    items: [
      { when: "01 · Listen", title: "Talk it through", body: "Your goals, worries and deadlines, in your own words." },
      { when: "02 · Review", title: "Look under the hood", body: "Code, hosting, tools, bills and how your team works today." },
      { when: "03 · Compare", title: "Weigh the options", body: "Each option with its cost, risk and effort, side by side." },
      { when: "04 · Plan", title: "Hand you the plan", body: "A written plan and a walkthrough call. Yours to keep and share." },
    ],
  },
  flow: {
    heading: "What goes in, what comes out",
    lede: "You share what you have. We review it from four sides. You get a plan any good team can build from.",
    inputs: {
      label: "You share",
      items: [
        { icon: "chat", label: "Your goals and worries" },
        { icon: "key", label: "Access to code and tools" },
        { icon: "rupee", label: "Today's costs and bills" },
        { icon: "document", label: "Plans or quotes you have" },
      ],
    },
    core: {
      label: "Our review",
      title: "Four sides of one picture",
      tiles: [
        { icon: "layers", label: "Architecture" },
        { icon: "shield", label: "Security" },
        { icon: "cloud", label: "Costs" },
        { icon: "spark", label: "AI fit" },
      ],
    },
    outputs: {
      label: "You get",
      items: [
        { icon: "document", label: "A written report" },
        { icon: "chart", label: "Options compared" },
        { icon: "target", label: "A plan: now, next, later" },
        { icon: "code", label: "A brief any team can build from" },
      ],
    },
  },
  audience: {
    heading: "Who it is for",
    lede: "Businesses that need a senior technical opinion, without hiring one full time.",
    items: [
      { icon: "rupee", title: "Owners about to invest", body: "Before a big build, a new system or a large quote." },
      { icon: "users", title: "Teams without a tech lead", body: "A senior engineer on your side when you do not have one in-house." },
      { icon: "spark", title: "Businesses starting with AI", body: "Pick the first AI project that is worth the money." },
      { icon: "search", title: "Investors and buyers", body: "A plain-words look at a product before you commit." },
      { icon: "layers", title: "Companies that outgrew their tools", body: "When spreadsheets and old apps hold the business back." },
      { icon: "compass", title: "Founders with an idea", body: "Turn the idea into a first version you can afford to build." },
    ],
  },
  handover: {
    heading: "What you get at the end",
    lede: "Plain documents in your name. Share them with your team, your board or any vendor.",
    folder: "review/",
    tree: [
      { name: "report", description: "What we found, in plain words, biggest risks first" },
      { name: "architecture-map", description: "A diagram of your systems and how they connect" },
      { name: "options", description: "Each option with its cost, risk and effort" },
      { name: "roadmap", description: "What to do now, next and later" },
      { name: "build-brief", description: "A brief any good team can quote and build from" },
      { name: "cost-sheet", description: "Running costs today, and where they can drop" },
    ],
    list: [
      { title: "A walkthrough call to go through it together" },
      { title: "Plain words first, technical detail for your engineers after" },
      { title: "Yours to share with any team or vendor" },
    ],
  },
  engage: {
    heading: "Ways to work with us",
    lede: "Start small. Every option begins with a written scope and a fixed price.",
    items: [
      {
        name: "Focused review",
        term: "One question",
        for: "One decision, answered in writing: build or buy, a quote check or an AI idea.",
        points: ["A call to understand the question", "Options compared side by side", "A short written answer"],
      },
      {
        name: "Full tech review",
        term: "Whole picture",
        for: "Your systems, costs and security, reviewed end to end.",
        points: ["A map of your systems and their risks", "Cost and security review", "A plan for now, next and later"],
      },
      {
        name: "Ongoing advice",
        term: "On call",
        for: "A senior engineer to check decisions with as they come up.",
        points: ["Regular check-in calls", "Second opinions on quotes and hires", "Terms set in your quote"],
      },
    ],
    footnote: "Build the plan with us, with your own team or with anyone else.",
  },
  proof: [],
  faq: [
    {
      q: "What is tech consulting?",
      a: "Advice on your software decisions from people who build software. We review what you have, compare your options and write down a plan, in plain words.",
    },
    {
      q: "Do we have to build with you afterwards?",
      a: "No. The plan is yours. Build it with us, with your own team or with another company. We write it so any good team can follow it.",
    },
    {
      q: "Can you review a quote from another company?",
      a: "Yes. We check whether the scope, the technology and the plan make sense, and list the questions to ask before you sign.",
    },
    {
      q: "Can you help us start with AI?",
      a: "Yes. We list where AI could save time in your business, rank each idea by value, effort and risk, and suggest one small first project to try.",
      link: { label: "See AI agents & automation", href: "/services/ai-agents" },
    },
    {
      q: "What do you need from us?",
      a: "Time to explain your goals, and access to the code, hosting and tools we review. We can sign an NDA before you share anything.",
    },
    commonFaq.cost,
    commonFaq.tech,
  ],
  related: ["ai-agents", "custom-software", "ai-search-visibility"],
} as const satisfies Service;
