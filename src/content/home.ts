import phoneMaterialMatters from "@/assets/home/phone-material-matters.webp";
import phonePowertrack from "@/assets/home/phone-powertrack.webp";
import phoneSaga from "@/assets/home/phone-saga.webp";
import phoneTheBoxCo from "@/assets/home/phone-the-box-co.webp";
import type { AiEngineId } from "@/components/brand/ai-engines";
import { ctas, nextSteps } from "@/content/global";
import { offerings } from "@/content/offerings";
import { commonFaq } from "@/content/products/shared";
import { company } from "@/content/site";
import { allSolutions } from "@/content/solutions";
import { industries } from "@/content/industries";
import type {
  CaseSlug,
  Cta,
  FaqItem,
  Figure,
  Href,
  IconName,
  OfferingSlug,
  PageMeta,
  ProductSlug,
  ServiceSlug,
} from "@/content/types";

const industryIds = new Set<string>(industries.map(({ slug }) => slug));

// The line drawing above each home figure.
export type StatArtName = "delivered" | "industries" | "clients" | "offerings";

// The small animated picture on each problem card.
export type ProblemScene = "night" | "scatter" | "sheets" | "bounce" | "rivals" | "copy";

// An offer with no page in the services index, numbered with the services.
type ExtraOffer = { name: string; icon: IconName; short: string; href: Href };

// A case in the showcase: its card and flagship figures come from the work content;
// phone is the same site captured at phone width, beside the browser view. Sites take
// the wide tile and apps the narrow one, so the order alternates them row by row.
type ShowcaseCase = { slug: CaseSlug; phone?: Figure };

// A practice we follow on every project, with the page that sets it out in full.
type Assurance = { icon: IconName; title: string; body: string; link?: Cta };

// The free AI check, offered in the hero and in the AI search band.
const aiCheck = { label: "Free check: does ChatGPT recommend you?", href: "/services/ai-search-visibility" } as const satisfies Cta;

export const homePage = {
  meta: {
    title: "Sales, stock and invoices on WhatsApp and AI",
    description:
      "For traders, distributors and manufacturers in India: WhatsApp answers with your live stock and prices, quotes and GST invoices, and one screen for your team.",
  },
  // India first: the problem most of our buyers have. Agencies and businesses
  // abroad get their own way in, under the buttons.
  hero: {
    eyebrow: "For traders, distributors and manufacturers",
    heading: "Your sales, stock and invoices,",
    accent: "run on WhatsApp and AI.",
    lede: "Orders and questions come in on WhatsApp. The AI answers with your live stock and prices, makes the quote and the invoice, and your team sees it all on one screen. We build it around how you already work, and can link it to Tally or the billing software you use now.",
    cta: ctas.primary,
    secondaryCta: ctas.call,
    paths: [
      { label: "Agency? We build under your brand", href: "/white-label" },
      aiCheck,
    ] as const satisfies readonly Cta[],
    // What we make, floating around the sphere; each links to its page.
    orbit: [
      "whatsapp-agent",
      "business-os",
      "ai-agents",
      "web-platforms",
      "mobile-apps",
      "ai-search-visibility",
    ] as const satisfies readonly OfferingSlug[],
    orbitLabel: "What we build",
    // Short names for the globe's labels, in the same order as the orbit.
    tags: ["Chat OS", "Business OS", "AI agents", "Websites", "Mobile apps", "AI search"],
    // Words the stage's plus marks reveal under the pointer: what we build, and for whom.
    words: [
      "AI agents",
      "Visibility OS",
      "Chat OS",
      "Voice OS",
      "Lead OS",
      "Business OS",
      "Commerce OS",
      "Team Brain",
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

  // Each problem as a small animated picture, its name, and the fix as a link to the offer.
  problems: {
    eyebrow: "Sound familiar?",
    heading: "Orders on WhatsApp, stock in a register,",
    accent: "invoices typed by hand.",
    lede: "Find yours. Each one has a fix we have already built.",
    fixLabel: "Fix",
    items: [
      { scene: "night", title: "Orders on WhatsApp wait until morning", fix: "Chat OS answers in seconds, from your prices and stock", offering: "whatsapp-agent" },
      { scene: "sheets", title: "Stock counts that never match", fix: "Business OS keeps one count for everyone", offering: "business-os" },
      { scene: "copy", title: "Invoices typed by hand", fix: "Business OS makes the GST invoice from the order", offering: "business-os" },
      { scene: "scatter", title: "Enquiries lost across calls and chats", fix: "Lead OS keeps every enquiry in one list", offering: "lead-desk" },
      { scene: "bounce", title: "Visitors leave without calling", fix: "A fast site that makes calling easy", offering: "web-platforms" },
      { scene: "rivals", title: "ChatGPT names your competitors", fix: "We publish what AI looks for", offering: "ai-search-visibility" },
    ] as const satisfies readonly { scene: ProblemScene; title: string; fix: string; offering: OfferingSlug }[],
  },
  // Every service, then white-label work for agencies, numbered 01 to 07 after Antino's offerings.
  // Names, icons and lines come from each service's own page.
  offerings: {
    eyebrow: "What we do",
    eyebrowDetail: "Services",
    heading: "Seven ways we help,",
    accent: "from one team.",
    link: { label: "See all services", href: "/services" } satisfies Cta,
    services: [
      "ai-search-visibility",
      "ai-agents",
      "tech-consulting",
      "web-platforms",
      "mobile-apps",
      "custom-software",
    ] as const satisfies readonly ServiceSlug[],
    extra: {
      name: "White-label for agencies",
      icon: "handshake",
      short: "Agency? We build sites, apps and AI under your brand and NDA: one project, overflow work, or as your own team.",
      href: "/white-label",
    } satisfies ExtraOffer,
  },
  products: {
    eyebrow: "Our products",
    heading: "Ready-made AI. Your part of the business.",
    note: "Start with Chat OS and Business OS, or take them all. They work alone, and they work better together.",
    link: { label: "Compare all products", href: "/products" } satisfies Cta,
    // The home panel for each product, after Antino's: a name with a short
    // line under it, a sentence, and three points, each from the product page.
    items: [
      {
        slug: "whatsapp-agent",
        subtitle: "WhatsApp that does the paperwork",
        body: "Dealers order on WhatsApp. Chat OS checks your stock, sends a quote at their rate, books the order and raises the GST invoice.",
        points: [
          { title: "Live stock check", body: "Checks your real stock before it says yes." },
          { title: "Quotes at their rate", body: "Each dealer gets a quote from their own price list, as a PDF in the chat." },
          { title: "A person when needed", body: "Special rates, big orders and complaints go to your team with the full chat." },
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
        slug: "ai-visibility",
        subtitle: "See what AI tells your buyers",
        body: "Asks ChatGPT, Claude, Gemini, Perplexity and other AI assistants the questions your buyers ask, and shows who they name and why. Our team does the fixes.",
        points: [
          { title: "Seven AI assistants", body: "ChatGPT, Claude, Gemini, Perplexity, Google AI Overviews, Meta AI and DeepSeek." },
          { title: "Share of answers", body: "How often you are named, next to your competitors." },
          { title: "Fixes done for you", body: "Answer pages and listings, published after your OK, with a report every month." },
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
  // For businesses abroad as much as in India, after Cintra's hero: one question goes out
  // to the AI assistants, and the answers come back naming the shop or not.
  aiSearch: {
    eyebrow: "AI search visibility",
    eyebrowDetail: "AEO & GEO",
    // The heading reads "When customers ask AI, will it name you?"; on screen the
    // assistants' names turn in place of "AI".
    heading: "When customers ask",
    spoken: "AI",
    accent: "will it name you?",
    lede: "More buyers now ask AI which business to choose. If the AI does not know you, it names someone else.",
    // The assistants the service page says we check. Grok has no mark here, so it is named in text.
    engines: {
      label: "We check",
      marks: ["chatgpt", "gemini", "claude", "perplexity", "google-ai"] as const satisfies readonly AiEngineId[],
      more: ["Grok"],
    },
    // Four steps, played out for a made-up shop asked about in four assistants.
    demo: [
      { title: "A buyer asks", body: "One buyer's question goes to four AI assistants." },
      { title: "You are missing", body: "Every answer names a competitor. None of them names you." },
      { title: "We publish", body: "Answer pages, product facts and listings go live after you approve." },
      { title: "AI names you", body: "Three of the four answers now name the shop and link to it." },
    ],
    meter: "Share of answers",
    caption: "Illustrative screen · made-up shop and sample data",
    note: "No one can promise a place in AI answers. We promise the work, and show you the results every month.",
    cta: aiCheck,
    secondary: { label: "See the AI visibility tracker", href: "/products/ai-visibility" } satisfies Cta,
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
  // The strongest delivered work, each shown on a laptop screen and a phone, after Antino's
  // case rows. Names, lines, figures and links come from the work content.
  showcase: {
    eyebrow: "Proof",
    eyebrowDetail: "Case studies",
    heading: "Real work,",
    accent: "in daily use.",
    link: { label: "See all work", href: "/work" } satisfies Cta,
    readLabel: "Read the case",
    selfReported: "Self-reported",
    items: [
      {
        slug: "material-matters",
        phone: {
          image: phoneMaterialMatters,
          alt: "The materialmatters.in home page on a phone: “Build to Matter”, a product search and popular categories such as ergonomic chairs.",
        },
      },
      { slug: "whatsapp-assistant" },
      { slug: "abhimgaao" },
      {
        slug: "powertrack",
        phone: {
          image: phonePowertrack,
          alt: "The PowerTrack store on a phone: a lit power track under “Designed in UAE”, then “Power that moves with your space”.",
        },
      },
      {
        slug: "the-box-co",
        phone: {
          image: phoneTheBoxCo,
          alt: "The Box Co store on a phone: “Boxes cut to your size. And everything that fills them.”, with buttons to browse the catalogue or get a quote.",
        },
      },
      {
        slug: "saga",
        phone: {
          image: phoneSaga,
          alt: "The SAGA brand site on a phone: a film frame with the line “Designed in UAE to Empower the World”.",
        },
      },
    ] as const satisfies readonly ShowcaseCase[],
  },
  // Practices, not certificates: each is in our terms or policies, and links to them.
  assurance: {
    eyebrow: "Peace of mind",
    heading: "Practices we follow",
    accent: "on every project.",
    items: [
      {
        icon: "document",
        title: "NDA on request",
        body: "We sign a formal NDA before you share anything private.",
        link: { label: "NDA policy", href: "/nda" },
      },
      {
        icon: "lock",
        title: "Need-to-know access",
        body: "Only the people working on your project can see your data.",
        link: { label: "Security", href: "/security" },
      },
      {
        icon: "key",
        title: "You own the code",
        body: "The rights to the work move to you once you have paid in full.",
        link: { label: "Terms", href: "/terms" },
      },
      {
        icon: "shield",
        title: "Tested and reviewed",
        body: "Automated tests on every change, and a person reads it before it is accepted.",
        link: { label: "How we work", href: "/process" },
      },
      { icon: "building", title: company.msme.label, body: company.msme.number },
    ] as const satisfies readonly Assurance[],
  },
  industries: {
    eyebrow: "Industries",
    heading: "Made for your industry",
    accent: "and your team.",
    lede: "Pick yours to see the problem we hear most, and what we would build first.",
    link: { label: "See all industries", href: "/industries" } satisfies Cta,
    // An industry opens its own page; a team opens its card on the industries hub.
    items: allSolutions.map(({ id, label, icon, problem }) => ({
      id,
      label,
      icon,
      problem,
      href: (industryIds.has(id) ? `/industries/${id}` : `/industries#${id}`) as Href,
    })),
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
        a: "We run your sales, stock and invoices on WhatsApp and AI. We also build websites, apps and custom software.",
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
