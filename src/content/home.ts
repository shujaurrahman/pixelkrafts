import { ctas, nextSteps } from "@/content/global";
import { offerings } from "@/content/offerings";
import { commonFaq } from "@/content/products/shared";
import { company } from "@/content/site";
import { allSolutions } from "@/content/solutions";
import type { CaseSlug, Cta, FaqItem, IconName, OfferingSlug, PageMeta, ProductSlug } from "@/content/types";

// The line drawing above each home figure.
export type StatArtName = "delivered" | "industries" | "clients" | "offerings";

type Pillar = { icon: IconName; eyebrow: string; title: string; body: string; links: readonly OfferingSlug[] };

export const homePage = {
  meta: {
    title: "AI agent and software development company",
    description:
      "PixelKrafts builds AI agents, ready-made AI products, websites, apps and custom software, and gets businesses named in AI search (AEO and GEO).",
  },
  hero: {
    eyebrow: "AI agents · products · websites · apps · AI search",
    heading: "The AI-native software company,",
    accent: "built to grow your business.",
    lede: "We build AI helpers, websites, apps and business software that save you time and bring you customers. Tell us the problem in plain words. We build the fix.",
    cta: ctas.primary,
    secondaryCta: ctas.call,
    // What we make, floating around the sphere; each links to its page.
    orbit: [
      "ai-agents",
      "whatsapp-agent",
      "web-platforms",
      "mobile-apps",
      "business-os",
      "ai-search-visibility",
    ] as const satisfies readonly OfferingSlug[],
    orbitLabel: "What we build",
    // Short names for the globe's labels, in the same order as the orbit.
    tags: ["AI agents", "WhatsApp Agent", "Websites", "Mobile apps", "Business OS", "AI search"],
    // Words the stage's plus marks reveal under the pointer: what we build, and for whom.
    words: [
      "AI agents",
      "WhatsApp Agent",
      "Lead Desk",
      "Business OS",
      "Store Engine",
      "Team Assistant",
      "Websites",
      "Web apps",
      "Mobile apps",
      "Custom software",
      "AI search",
      "Answer pages",
      "Automation",
      "Workflows",
      "Dashboards",
      "Integrations",
      "CRM",
      "Payments",
      "Retail",
      "Real estate",
      "Manufacturing",
      "Exports",
      "Education",
      "Healthcare",
      "Sales",
      "Support",
      "Operations",
      "Marketing",
      "White-label",
      "Launch",
    ],
    link: { label: "See our products", href: "/products" } satisfies Cta,
    sphereLabel: "A turning globe of dots, with a few lit in violet, standing for the systems we connect.",
  },
  stats: {
    label: `${company.name} in numbers`,
    // Antino-style figures, each from the owner's numbers in company.stats or
    // counted from our own content. Industries: the distinct sectors across
    // the delivered cases in src/content/work (12 when counted).
    items: [
      { art: "delivered", value: company.stats[0].value, label: "Delivered · 4 countries" },
      { art: "industries", value: "10+", label: "Industries served" },
      { art: "clients", value: company.stats[3].value, label: "Clients served" },
      { art: "offerings", value: String(offerings.length), label: "Offerings" },
    ] as const satisfies readonly { art: StatArtName; value: string; label: string }[],
  },

  problems: {
    eyebrow: "Sound familiar?",
    heading: "Every business has a few problems",
    accent: "that steal time and customers.",
    lede: "Find the one that sounds like you. Each has a fix we have already built for someone else.",
    labels: { problem: "The problem", fix: "Our fix" },
    items: [
      {
        problem: "Customers message at night, and nobody replies until morning.",
        fix: "A WhatsApp Agent answers in seconds, day and night, and calls a person for hard questions.",
        offering: "whatsapp-agent",
      },
      {
        problem: "Enquiries get lost across email, WhatsApp and phone calls.",
        fix: "Lead Desk puts every enquiry in one list. AI fills in the details and reminds you to follow up.",
        offering: "lead-desk",
      },
      {
        problem: "We run the business on spreadsheets that never match.",
        fix: "Business OS keeps quotes, orders, stock and invoices on one screen, always up to date.",
        offering: "business-os",
      },
      {
        problem: "People visit our website, then leave without calling.",
        fix: "A fast website that says what you do in one line and makes it easy to get in touch.",
        offering: "web-platforms",
      },
      {
        problem: "ChatGPT recommends our competitors, not us.",
        fix: "We publish the answers and facts AI tools look for, so they start naming you.",
        offering: "ai-search-visibility",
      },
      {
        problem: "My team copies the same data from one place to another all day.",
        fix: "An AI agent does the copying and typing. Your team checks and decides.",
        offering: "ai-agents",
      },
    ] as const satisfies readonly { problem: string; fix: string; offering: OfferingSlug }[],
  },
  pillars: {
    eyebrow: "What we do",
    heading: "Three ways we help",
    accent: "your business grow.",
    items: [
      {
        icon: "code",
        eyebrow: "01 · Build",
        title: "We build what you need",
        body: "Websites, online stores, mobile apps and business software, made around how you work.",
        links: ["web-platforms", "mobile-apps", "custom-software", "store-engine"],
      },
      {
        icon: "spark",
        eyebrow: "02 · Automate",
        title: "We hand boring work to AI",
        body: "AI helpers that answer customers, sort enquiries and find information, with people in charge.",
        links: ["ai-agents", "whatsapp-agent", "lead-desk", "team-assistant", "business-os"],
      },
      {
        icon: "ai-search",
        eyebrow: "03 · Get found",
        title: "We help customers find you",
        body: "When people ask ChatGPT, Gemini or Google AI for a business like yours, we work to get you named.",
        links: ["ai-search-visibility"],
      },
    ] as const satisfies readonly Pillar[],
  },
  products: {
    eyebrow: "Our products",
    heading: "Ready-made AI. Your part of the business.",
    note: "Take one or take them all. They work alone, and they work better together.",
    link: { label: "Compare all products", href: "/products" } satisfies Cta,
    // The home panel for each product, after Antino's: a name with a short
    // line under it, a sentence, and three points, each from the product page.
    items: [
      {
        slug: "whatsapp-agent",
        subtitle: "The front desk that never sleeps",
        body: "Answers customers on WhatsApp in seconds, day and night, from your own price list and policies.",
        points: [
          { title: "Instant answers", body: "Replies in seconds to the questions customers ask most." },
          { title: "A person when it matters", body: "Hard or large requests go to someone on your team, chat attached." },
          { title: "Broadcast updates", body: "New products, offers and reminders sent to opted-in customers." },
        ],
      },
      {
        slug: "voice-agent",
        subtitle: "The receptionist that picks up every call",
        body: "Answers your phone day and night in the caller's language, books visits, and sends you a note of every call.",
        points: [
          { title: "Every call answered", body: "On the number your customers already call, even when you are busy." },
          { title: "Books visits", body: "Finds a free slot in your diary and confirms it with the caller." },
          { title: "A note of every call", body: "A short summary and the transcript arrive on your WhatsApp." },
        ],
      },
      {
        slug: "lead-desk",
        subtitle: "Every enquiry, in one list",
        body: "Enquiries from email, forms, chat and voice notes land in one list, and AI types in the details.",
        points: [
          { title: "AI lead entry", body: "A model reads each message and fills in the lead record." },
          { title: "Owners and stages", body: "Each lead has a person and a stage, from new to won." },
          { title: "Follow-up reminders", body: "Nobody has to remember. The system nudges them." },
        ],
      },
      {
        slug: "business-os",
        subtitle: "Your whole business on one screen",
        body: "Quotes, orders, stock, invoices and payments in one system. Nothing is typed twice.",
        points: [
          { title: "Quotes in minutes", body: "Pick products, add a discount, send a clean PDF quote." },
          { title: "GST invoices", body: "Invoices with the right tax, made from the order, not retyped." },
          { title: "One catalogue", body: "Every product, price and photo in one place for every team." },
        ],
      },
      {
        slug: "store-engine",
        subtitle: "A store that sells while you sleep",
        body: "Your own online store, with safe payments, delivery, cart reminders and an admin you run yourself.",
        points: [
          { title: "Checkout and payments", body: "Razorpay for UPI, cards and wallets, tested before every release." },
          { title: "Cart reminders", body: "Emails that bring back people who left before paying." },
          { title: "Easy admin", body: "Orders, products, offers and customers in one place." },
        ],
      },
      {
        slug: "team-assistant",
        subtitle: "Answers from your own records",
        body: "Ask your company's records a question in plain words. Get a one-line answer, with the records behind it.",
        points: [
          { title: "Plain-word questions", body: "Ask the way you would ask a colleague. No special commands." },
          { title: "Sourced answers", body: "Every answer links to the records it came from." },
          { title: "Role-based access", body: "Sales sees sales data, accounts sees accounts." },
        ],
      },
    ] as const satisfies readonly { slug: ProductSlug; subtitle: string; body: string; points: readonly { title: string; body: string }[] }[],
  },
  aiSearch: {
    eyebrow: "New",
    eyebrowDetail: "AI search visibility · AEO & GEO",
    heading: "When customers ask AI,",
    accent: "will it name you?",
    lede: "More people now ask ChatGPT, Gemini and Google AI which business to choose, instead of scrolling through search results. If the AI does not know you, it names someone else.",
    // The engines the service page already says we check.
    engines: {
      label: "We check",
      items: ["ChatGPT", "Gemini", "Perplexity", "Claude", "Grok", "Google AI Overviews"],
    },
    // Four steps, played out in one chat with a made-up shop.
    demo: [
      { title: "A buyer asks AI", body: "Someone asks an AI tool the question your customers ask." },
      { title: "You are missing", body: "The answer names your competitors. Your business is not in it." },
      { title: "We publish", body: "Clear answer pages, product facts and listings, in your voice, after your approval." },
      { title: "AI can name you", body: "Now the AI has clear reasons to name you, with a link to your site." },
    ],
    note: "No one can promise a place in AI answers. We promise the work, and show you the results every month.",
    cta: { label: "How AI search visibility works", href: "/services/ai-search-visibility" } satisfies Cta,
    secondary: { label: "Ask what AI says about you", href: "/contact" } satisfies Cta,
  },
  // The AI search work as five stacked cards, after Cintra's "how it works".
  // Each card's screen acts out its step for the made-up shop in the demo above.
  aiPlaybook: {
    eyebrow: "How it works",
    eyebrowDetail: "Done for you",
    heading: "How we get your business",
    accent: "named by AI.",
    lede: "Five steps. We do the work, you approve anything that goes live, and you see the results every month.",
    steps: [
      {
        tag: "Learn",
        title: "We learn your business",
        body: "We read your website, products, reviews and Google listing, so we know what you sell, who buys it and how you talk.",
      },
      {
        tag: "Ask",
        title: "We ask AI what your buyers ask",
        body: "We put the real questions your customers ask to ChatGPT, Gemini, Perplexity, Claude and Google AI, and record who gets named.",
      },
      {
        tag: "Find gaps",
        title: "We find where you are missing",
        body: "For every question, we see which competitors AI names instead of you, and the reasons it gives.",
      },
      {
        tag: "Publish",
        title: "We publish what AI needs",
        body: "Answer pages, product facts, structured data and listings, written in your voice. Nothing goes live until you say yes.",
      },
      {
        tag: "Track",
        title: "We check again every month",
        body: "A simple monthly report: which questions now name you, in which AI tools, and what we will do next.",
      },
    ],
    caption: "Illustrative screen · made-up shop and sample data",
  },
  stack: {
    heading: "Our Technology",
    accent: "Stack",
    sub: "Engineering the systems growing businesses need to scale.",
    // Six layers, after Antino's. Every chip is something we already use or
    // claim elsewhere on this site, in the cases or the services.
    layers: [
      {
        title: "Agentic AI & Workflow Automation",
        tags: [
          "AI agents",
          "Tool calling",
          "WhatsApp agents",
          "Document reading (OCR)",
          "Human approval steps",
          "OpenAI · Gemini · DeepSeek",
        ],
      },
      {
        title: "AI Search Visibility (AEO & GEO)",
        tags: ["AI answer audits", "Schema markup", "llms.txt", "Answer-ready pages", "Monthly AI answer tracking"],
      },
      {
        title: "AI-Accelerated Engineering",
        tags: ["Spec to code", "AI-drafted tests and docs", "Code review by engineers", "Automated tests on every change"],
      },
      {
        title: "Websites, Apps & Custom Software",
        tags: ["Next.js & React", "Flutter & React Native", "ERP & CRM", "Online stores", "Custom admin panels"],
      },
      {
        title: "Connectors & Data",
        tags: ["WhatsApp Cloud API", "Razorpay payments", "REST APIs", "PostgreSQL & Supabase", "Firebase", "Backup AI models"],
      },
      {
        title: "Cloud, Security & Launch",
        tags: ["Vercel", "Bunny CDN", "Role-based access", "Security scans", "Backups and monitoring"],
      },
    ],
  },
  work: {
    eyebrow: "Proof",
    eyebrowDetail: "Case studies",
    heading: "Real work for real businesses",
    link: { label: "See all work", href: "/work" } satisfies Cta,
    slugs: ["material-matters", "powertrack", "whatsapp-assistant"] as const satisfies readonly CaseSlug[],
  },
  industries: {
    eyebrow: "Solutions",
    heading: "Made for your industry",
    accent: "and your team.",
    lede: "Pick yours to see the problem we hear most, and what we would build first.",
    link: { label: "See all solutions", href: "/solutions" } satisfies Cta,
    items: allSolutions.map(({ id, label, icon, problem }) => ({ id, label, icon, problem })),
  },
  process: {
    eyebrow: "How we work",
    heading: "Four simple steps,",
    accent: "no surprises.",
    items: [
      { title: "Tell us the problem", body: "In your own words. No technical terms needed." },
      { title: "Get a fixed plan and price", body: "What we will build, by when and what it costs, in writing." },
      { title: "See it working early", body: "You try real screens as we build, and tell us what to change." },
      { title: "Launch and grow", body: "We go live with you, then keep improving it if you want us to." },
    ],
    link: { label: "See how we work", href: "/process" } satisfies Cta,
  },
  faq: {
    eyebrow: "Simple answers",
    heading: "Questions, answered simply",
    lede: "No jargon. If something is still unclear, ask us.",
    items: [
      {
        q: "What does PixelKrafts do, in one line?",
        a: "We make software that helps businesses win more customers and spend less time on boring, repeated work.",
      },
      {
        q: "What is an AI agent?",
        a: "A computer helper that can read, write and fill in forms like a person, for jobs that repeat every day. It asks a real person before doing anything important.",
        link: { label: "AI agents & automation", href: "/services/ai-agents" } satisfies Cta,
      },
      {
        q: "What are AEO and GEO?",
        a: "More people now ask AI tools like ChatGPT for advice. AEO (answer engine optimisation) and GEO (generative engine optimisation) are the work that helps those tools find your business, trust it and mention it.",
        link: { label: "AI search visibility", href: "/services/ai-search-visibility" } satisfies Cta,
      },
      {
        q: "Should I pick a product or a service?",
        a: "Pick a product if your problem looks like one we have solved before: it is faster and costs less. Pick a service if you need something built just for you.",
        link: { label: "Compare products and services", href: "/products" } satisfies Cta,
      },
      commonFaq.tech,
      commonFaq.cost,
      commonFaq.ownership,
    ] as const satisfies readonly FaqItem[],
  },
  // The closing band: the same three steps as every page, in a bigger frame.
  closing: {
    eyebrow: nextSteps.eyebrow,
    heading: "Tell us what is slowing you down.",
    accent: "We reply within a day.",
    lede: "Plain words are fine. You do not need a brief or anything technical. If we are not the right fit, we say so in our first reply.",
    steps: nextSteps.items,
    cta: ctas.primary,
    secondaryCta: ctas.call,
  },
} as const satisfies { meta: PageMeta; [key: string]: unknown };
