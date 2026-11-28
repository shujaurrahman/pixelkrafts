import { ctas, nextSteps } from "@/content/global";
import type {
  FaqItem,
  Handover,
  Hero,
  NextSteps,
  PageMeta,
  Section,
  Step,
  TitledItem,
  Week,
} from "@/content/types";

// A check a release must pass, and the role that signs it off.
type QualityGate = { title: string; check: string; owner: string };

// The line icon beside each way to carry on after handover.
export type SupportIcon = "watch" | "plan" | "releases" | "takeover";

export type ProcessPage = {
  meta: PageMeta;
  hero: Hero;
  week: Week;
  bring: Section<TitledItem>;
  handover: Handover;
  weekly: Section<Pick<Step, "title" | "body">>;
  gates: Section<QualityGate> & { labels: { check: string; owner: string } };
  support: Section<TitledItem & { icon: SupportIcon }>;
  faq: Section<FaqItem>;
  nextSteps: NextSteps;
};

// Above the page object so the hero's gate count is read from the gates themselves.
const gateItems = [
  { title: "Tests", check: "Automated tests on every change", owner: "Engineer" },
  {
    title: "AI checks",
    check: "AI features tested on your own examples",
    owner: "AI specialist",
  },
  {
    title: "Code review",
    check: "A person reads every change before it is accepted",
    owner: "Engineer",
  },
  {
    title: "Security checks",
    check: "Scans for known weaknesses and exposed keys",
    owner: "Lead engineer",
  },
  {
    title: "Page speed",
    check: "Pages load within an agreed time on a mid-range phone",
    owner: "Engineer",
  },
  {
    title: "Launch checklist",
    check: "Domain, backups, monitoring and access, checked before go-live",
    owner: "Lead engineer",
  },
] as const satisfies readonly QualityGate[];

export const processPage = {
  meta: {
    title: "How we ship: the 7-day build, day by day",
    description:
      "What happens each day of a 7-day build, what you provide, what you own at handover, and how larger systems ship in weekly releases.",
  },
  hero: {
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "How we ship", href: "/process" },
    ],
    eyebrow: "How we ship",
    heading: "The 7-day build, day by day.",
    accent: "A link to try it, every build day.",
    lede: "From kickoff to handover in as little as 7 days. Bigger systems get a new release every week.",
    cta: ctas.primary,
    secondaryCta: ctas.call,
    keyFacts: [
      { prefix: "As little as", value: "7 days", label: "Kickoff to handover" },
      { value: "48 hours", label: "Brief to fixed scope and quote" },
      { value: `${gateItems.length} gates`, label: "Each approved by a named person" },
    ],
  },
  week: {
    variant: "detailed",
    heading: "Who does what, each day",
    lede: "What you provide, what you get, and what is locked each day.",
    labels: {
      youProvide: "You provide",
      youGet: "You get",
      weDo: "We do",
      agentsDo: "Agents do",
      locked: "Locked",
    },
    items: [
      {
        day: "Day 0",
        title: "Brief and fixed quote",
        youProvide: "Your goal, users, deadline and links",
        youGet: "A fixed quote and one-page scope within 48 hours",
        weDo: "Read the brief; ask what matters",
        agentsDo: "Map your current site, docs or API",
        locked: "The price, once you accept",
      },
      {
        day: "Day 1",
        title: "Scope locked",
        youProvide: "One decision-maker and account access",
        youGet: "Scope, screen list and daily plan",
        weDo: "Kickoff call; code and hosting set up in your accounts",
        agentsDo: "Set up the project and draft tests",
        locked: "What ships on Day 7",
      },
      {
        day: "Days 2–5",
        title: "Build, with daily previews",
        youProvide: "Feedback on each preview, the same day",
        youGet: "A new preview link every evening",
        weDo: "Build, and review every change",
        agentsDo: "Draft code, tests and docs",
        locked: "New ideas go to the next release",
      },
      {
        day: "Day 6",
        title: "Testing and launch",
        subtitle: "AI features are tested on your own examples.",
        youProvide: "Final content and the go-ahead",
        youGet: "Your software live, or a build on your phone",
        weDo: "Test on real devices; approve the release",
        agentsDo: "Run tests, AI checks and security scans",
        locked: "The release; only fixes from here",
      },
      {
        day: "Day 7",
        title: "Handover",
        youProvide: "The people who will own it",
        youGet: "Everything in the handover list below",
        weDo: "Walk your team through it",
        agentsDo: "Draft docs and the changelog for review",
        locked: "Ownership, on full payment",
      },
    ],
  },
  bring: {
    heading: "What to bring on Day 0",
    lede: "Rough notes are fine.",
    items: [
      { title: "What to build, and why" },
      { title: "Who will use it, and on which devices" },
      { title: "Links to anything that exists", body: "Site, app, designs or documents" },
      { title: "Systems to connect", body: "Such as payments, CRM or WhatsApp" },
      { title: "Your deadline, and what depends on it" },
      { title: "For AI features: real example questions or tasks" },
      { title: "Who signs off" },
    ],
  },
  handover: {
    heading: "What you own on Day 7",
    lede: "All of it in your accounts and your name. Rights transfer to you on full payment.",
    tree: [
      { name: "repository/", description: "Full source code and its history" },
      { name: "app", description: "Live in your hosting" },
      { name: "docs/", description: "How it works, how to run and change it" },
      { name: "tests/", description: "Automated tests and the AI checks" },
      { name: "credentials", description: "Every login and key, moved to you" },
      { name: "runbook", description: "What to check if something breaks" },
    ],
    list: [
      { title: "A walkthrough call with your team" },
      { title: "A changelog of everything that shipped" },
      { title: "Test results, including the AI checks" },
    ],
  },
  weekly: {
    heading: "How larger systems ship",
    lede: "In weekly releases. Every week runs the same cycle.",
    items: [
      { title: "Plan", body: "Agree the week's goal and what ships." },
      { title: "Build", body: "Daily previews, reviewed by your named lead." },
      { title: "Check", body: "Tests, AI checks and a security scan." },
      { title: "Release", body: "Approved by the lead engineer, then live." },
      { title: "Report", body: "What shipped, what is next, any risks." },
    ],
    footnote: "The same named lead runs every week.",
  },
  // The footer links here as /process#gates.
  gates: {
    heading: "Where people sign off",
    lede: "Agents run the checks. A named person approves each gate.",
    labels: { check: "What is checked", owner: "Signed off by" },
    items: gateItems,
    footnote: "A person signs off anything that spends money, sends messages or cannot be undone.",
  },
  support: {
    heading: "After handover",
    lede: "Pick what fits. Terms are set in your quote.",
    items: [
      {
        title: "Launch watch",
        body: "We watch errors and speed for an agreed period after launch.",
        icon: "watch",
      },
      { title: "Support plan", body: "Fixes, updates and security patches.", icon: "plan" },
      { title: "Weekly releases", body: "The same team keeps shipping.", icon: "releases" },
      {
        title: "Your team takes over",
        body: "With the docs, the runbook and a walkthrough.",
        icon: "takeover",
      },
    ],
  },
  faq: {
    heading: "Questions about the week",
    items: [
      {
        q: "What fits in a 7-day build?",
        a: "One clear goal: an agent doing one job, a site, an app build or one module. Your fixed quote says exactly what fits.",
      },
      {
        q: "What do you need from us during the week?",
        a: "One person who can make decisions, and a short review of each evening's preview.",
      },
      {
        q: "What if a check fails on launch day?",
        a: "We do not ship it. We fix it and run the checks again, or launch without that feature and ship it next release.",
      },
      {
        q: "Do you build in our accounts?",
        a: "Yes. Code, hosting and keys sit in your accounts from Day 1, so handover needs no migration.",
      },
      {
        q: "What does support cost?",
        a: "It depends on what you need. Support is optional and quoted with your build.",
      },
    ],
  },
  nextSteps,
} as const satisfies ProcessPage;
