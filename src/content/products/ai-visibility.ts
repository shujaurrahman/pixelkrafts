import type { ProductPage } from "./detail-types";
import { commonFaq } from "./shared";
import { accent, ink, muted } from "./story-shared";

// Every value in the story and the detail is sample data for a made-up
// kitchen maker in Pune, against made-up rivals called Brand A, B and C.
export const aiVisibility = {
  kind: "product",
  slug: "ai-visibility",
  name: "Visibility OS",
  descriptor: "AI visibility tracker",
  icon: "ai-search",
  short: "Shows how often ChatGPT, Gemini, Claude and other AI assistants name your business, and what to fix.",
  meta: {
    title: "Visibility OS: AI visibility tracker for business",
    description:
      "Visibility OS, our AI visibility tracker, checks what ChatGPT, Claude, Gemini and Perplexity tell your buyers and who they name. Our team does the fixes.",
  },
  hero: {
    eyebrow: "Product",
    heading: "See when AI names your business.",
    accent: "And what to fix when it doesn't.",
    lede: "Visibility OS asks ChatGPT, Claude, Gemini, Perplexity and other AI assistants the questions your buyers ask. It shows who they name, which sources they trust and what to fix. Our team does the fixes, and you get a report every month.",
  },
  screen: "visibility",
  problem: {
    heading: "Sound familiar?",
    lede: "More buyers ask an AI assistant before they choose a business. Most owners have no idea what it tells them.",
    items: [
      {
        title: "You cannot see the answers",
        body: "Google shows you rankings. Nothing shows you what ChatGPT or Gemini says when a buyer asks about your field.",
      },
      {
        title: "AI names your competitors",
        body: "It recommends the businesses it can read about and trust. Right now, that may be someone else.",
      },
      {
        title: "You do not know what to fix",
        body: "Is it your website, your listings or your reviews? Without the sources, every fix is a guess.",
      },
    ],
  },
  plain: {
    heading: "In plain words",
    body: "Imagine asking seven well-read friends the same question every month: \"Who makes the best kitchens in Pune?\" Visibility OS writes down who each friend names, and where they read it. Then our team fixes what the friends are missing about you.",
    points: [
      "The questions your buyers ask, asked again every month",
      "Seven AI assistants checked side by side",
      "The sources each answer cites, so you know where to act",
      "A monthly report, and our team does the fixes",
    ],
  },
  ships: {
    heading: "What you get",
    lede: "A tracker and a team. You never have to learn another tool.",
    items: [
      { icon: "search", title: "Question tracking", body: "The questions your buyers ask AI, asked again every month." },
      { icon: "eye", title: "Seven AI assistants", body: "ChatGPT, Claude, Gemini, Perplexity, Google AI Overviews, Meta AI and DeepSeek." },
      { icon: "chart", title: "Share of answers", body: "How often the answers name you, next to your competitors." },
      { icon: "globe", title: "Sources AI trusts", body: "The sites, listings and reviews the answers cite, and which ones miss you." },
      { icon: "pen", title: "Fixes, done for you", body: "Answer pages, structured facts and listings, published after your OK." },
      { icon: "document", title: "Monthly report", body: "What changed, what we fixed and what comes next, in plain words." },
    ],
  },
  steps: {
    heading: "How we set it up",
    items: [
      { when: "Step 1", title: "Pick the questions", body: "We list the questions your buyers ask AI, with you." },
      { when: "Step 2", title: "Run the first check", body: "We ask every AI assistant and record who it names and why." },
      { when: "Step 3", title: "Agree the fixes", body: "You see the gaps and approve the fixes we propose." },
      { when: "Step 4", title: "Track every month", body: "We ask again, publish the fixes and send you the report." },
    ],
  },
  // The AI assistants are what it checks (shown apart, as "Asks these AI assistants"), not partners.
  worksWith: ["Schema.org", "llms.txt", "Your website", "Your business listings"],
  proof: [],
  faq: [
    {
      q: "What does Visibility OS track?",
      a: "The questions your buyers ask AI assistants, such as \"best modular kitchens in Pune\". For each one it records which businesses each assistant names, in what order, and which sources it cites.",
    },
    {
      q: "Which AI assistants does it check?",
      a: "ChatGPT, Claude, Gemini, Perplexity, Google AI Overviews, Meta AI and DeepSeek. If your buyers use another one, we can add it.",
    },
    {
      q: "Can you promise AI will name us?",
      a: "No one can promise a place in AI answers, because each AI decides for itself. We promise the work: clear, true facts in the places AI reads, and a report every month that shows what changed.",
    },
    {
      q: "Is this the same as your AI search visibility service?",
      a: "They work together. Visibility OS is the tracker and the report. The AI search visibility service is the work our team does to close the gaps the tracker finds.",
      link: { label: "See the AI search visibility service", href: "/services/ai-search-visibility" },
    },
    {
      q: "Do we have to make the fixes ourselves?",
      a: "No. Our team writes and publishes them: answer pages, structured data and listings. Nothing goes live until you approve it.",
    },
    commonFaq.cost,
    commonFaq.ownership,
  ],
  related: ["ai-search-visibility", "whatsapp-agent", "web-platforms"],
  story: {
    hero: {
      eyebrow: "AI answers, tracked and fixed",
      heading: [ink("Visibility OS,"), muted("the AI visibility tracker."), accent("See who AI recommends. Close the gap.")],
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
    origin: "Our newest product · paired with the AI search visibility service",
    think: {
      heading: [
        muted("Think of a mystery shopper who asks seven AI assistants about your field every month."),
        ink("Visibility OS is that shopper, with a notebook."),
      ],
      aside: "It writes down every answer, every source and every rival named, so a fix is never a guess.",
      label: "Asks · Records · Compares",
      rows: [
        [
          { icon: "search", label: "Question", value: "Best modular kitchens in Pune" },
          { icon: "eye", label: "ChatGPT", value: "Names Brand A and Brand B" },
          { icon: "star", label: "Perplexity", value: "Names you, second", lit: true },
          { icon: "globe", label: "Cited source", value: "City business directory" },
          { icon: "target", label: "Gap", value: "No page on kitchen costs", lit: true },
          { icon: "pen", label: "Fix", value: "Answer page drafted" },
          { icon: "repeat", label: "Asked again", value: "Every month" },
        ],
        [
          { icon: "chart", label: "Share of answers", value: "You 22% · Brand A 46%", lit: true },
          { icon: "document", label: "Report", value: "Sent on the 1st" },
          { icon: "chat", label: "Forum thread", value: "Mentions Brand B twice" },
          { icon: "check", label: "Approved", value: "Hours fixed on maps" },
          { icon: "users", label: "Rivals", value: "Brand A, B and C" },
          { icon: "clock", label: "Answers saved", value: "Word for word" },
        ],
      ],
    },
    parts: {
      eyebrow: "What is inside",
      heading: [ink("Five parts."), muted("Each one sits on top of the last.")],
      items: [
        { title: "Your questions", body: "The questions your buyers ask AI, agreed with you.", art: "docs" },
        { title: "Seven engines", body: "Every question asked to every AI assistant, the same way each time.", art: "chat" },
        { title: "Answer log", body: "Every answer saved word for word, with the sources it cites.", art: "rows" },
        { title: "Gaps and fixes", body: "Where rivals are named and you are not, and the fix for each.", art: "flow" },
        { title: "Monthly report", body: "What changed, in plain words, with the next fixes.", art: "curve" },
      ],
      statement: [
        muted("A search ranking tells you where you sit on Google."),
        ink("Visibility OS tells you what AI says about you, and what to fix."),
      ],
    },
    sees: { heading: [muted("In plain words:"), ink("a mystery shopper for AI answers.")] },
    blocks: {
      heading: [ink("Six building blocks,"), muted("one Visibility OS.")],
      lede: "Every Visibility OS is made from the same six pieces, set up with your questions, your rivals and your rules.",
      visuals: [
        { kind: "chat", ask: "Best modular kitchens in Pune?", reply: "Top picks: Brand A, Brand B, and you." },
        { kind: "flow", from: ["Your question"], to: ["ChatGPT", "Gemini", "Perplexity"] },
        {
          kind: "bars",
          label: "Share of answers",
          items: [
            { label: "Brand A", value: 100 },
            { label: "Brand B", value: 67 },
            { label: "You", value: 48 },
            { label: "Brand C", value: 26 },
          ],
        },
        { kind: "scan", source: "Answer sources", fields: ["Directory", "Reviews", "Forum", "Guide"] },
        { kind: "track", stages: ["Gap found", "Fix drafted", "You approve"] },
        { kind: "notice", icon: "document", title: "Monthly report", note: "November · 40 questions", status: "Sent" },
      ],
    },
    watch: {
      heading: [muted("Five things you can"), ink("watch it do.")],
      chart: {
        label: "Gaps closed",
        heading: "Every month, more of the gaps it finds get fixed.",
        axis: "Gaps fixed, of the gaps found · 8 weeks",
        step: "Week",
        scale: ["50%", "75%", "100%"],
        points: [4, 12, 21, 30, 41, 52, 60, 71],
        notes: [
          { tag: "Week 2", text: "Answer page on kitchen costs published." },
          { tag: "Week 4", text: "Listing added to the city directory." },
          { tag: "Week 7", text: "Comparison page approved and live." },
        ],
      },
      flow: {
        label: "One question",
        heading: "Every question goes to every engine. Every answer is saved.",
        nodes: [
          { icon: "search", title: "Question", note: "Best kitchens in Pune" },
          { icon: "spark", title: "Seven engines", note: "Asked the same way" },
          { icon: "globe", title: "Sources", note: "What each answer cites" },
          { icon: "users", title: "Your OK", note: "Before any fix" },
          { icon: "check", title: "Fix live", note: "On your site" },
        ],
        status: ["Asked in 7 engines", "1 fix waiting for your OK", "Every answer saved"],
      },
      board: {
        label: "Fix board",
        heading: "Every gap becomes a fix you can follow.",
        columns: [
          { title: "Found", cards: [{ title: "No page on kitchen costs", note: "5 engines miss you" }] },
          { title: "Drafted", cards: [{ title: "FAQ in structured data", note: "Ready to review" }] },
          { title: "Waiting for you", cards: [{ title: "City directory listing", note: "Sent for your OK" }] },
          { title: "Live", cards: [{ title: "Opening hours fixed", note: "On your maps profile" }] },
        ],
        moving: { title: "Comparison page", note: "Gap found on 1 Nov" },
        approve: { title: "Fix approved", who: "You · Owner" },
      },
      ring: {
        label: "Reads the sources",
        heading: "Finds the sources AI trusts in your field.",
        sources: [
          { icon: "globe", label: "Directories" },
          { icon: "star", label: "Review sites" },
          { icon: "chat", label: "Forums" },
          { icon: "document", label: "Buying guides" },
          { icon: "browser", label: "Your website" },
          { icon: "pin", label: "Maps listing" },
          { icon: "book", label: "News and blogs" },
          { icon: "users", label: "Rival sites" },
        ],
        now: { title: "city-directory / kitchens", detail: "Cited in 14 answers · lists you", chips: ["14 cites", "lists you", "sample"] },
        kinds: ["Directories", "Reviews", "Forums", "Guides"],
      },
      tools: {
        label: "Tools",
        heading: "Uses tools the way our team does. Every step saved.",
        items: [
          { icon: "search", label: "Ask engines" },
          { icon: "eye", label: "Read answers" },
          { icon: "globe", label: "Check sources" },
          { icon: "target", label: "Find gaps" },
          { icon: "pen", label: "Draft fixes" },
          { icon: "code", label: "Structured data" },
          { icon: "users", label: "Ask for your OK" },
          { icon: "document", label: "Monthly report" },
        ],
        calls: [
          'engines.ask("best modular kitchens in Pune")',
          "answers.save(7)",
          'sources.check("city directory")',
          'gaps.find(rivals: ["Brand A", "Brand B"])',
          'report.send("1 Dec")',
        ],
        models: ["ChatGPT", "Claude", "Gemini", "Perplexity", "Google AI Overviews", "Meta AI", "DeepSeek"],
      },
    },
    start: {
      heading: [muted("We start with your top questions."), ink("You see the first check before we fix anything.")],
      discover: { sub: "What do buyers ask AI?", items: ["Best maker in my city", "Cost per foot", "Who fits fast", "Modular or custom"] },
      connect: { sub: "Your site and your listings", icons: ["browser", "pin", "star"], caption: "Website, maps listing and reviews" },
      readout: {
        sub: "What AI says today",
        rows: [
          { label: "Questions checked", value: "40" },
          { label: "Answers naming you", value: "22%" },
        ],
      },
      trial: {
        sub: "You review the first report",
        checks: ["Questions match your buyers", "Rivals named correctly", "Sources make sense", "Fixes agreed"],
      },
      live: {
        sub: "Three switches, one at a time",
        switches: [
          { title: "You approve every fix", note: "Before it goes live" },
          { title: "Monthly report", note: "Sent on the 1st" },
          { title: "New questions added", note: "When your buyers change" },
        ],
      },
    },
    changes: {
      heading: [muted("What changes"), ink("when you can see what AI says.")],
      items: [
        {
          who: "Owners",
          title: "No more guessing",
          before: "A customer mentions that ChatGPT suggested a rival.",
          after: "You see every answer, every month, side by side.",
        },
        {
          who: "Marketing",
          title: "Fixes with a reason",
          before: "Blog posts written in the hope that AI notices.",
          after: "Each fix closes a gap the tracker found.",
        },
        {
          who: "Sales",
          title: "Know what buyers heard",
          before: "Buyers arrive with a rival's name from an AI answer.",
          after: "You know what AI tells them, and answer it first.",
        },
      ],
    },
    safety: [
      {
        icon: "eye",
        title: "No promises we cannot keep",
        body: "No one can promise a place in AI answers. We promise the work, and show you the results every month.",
      },
      {
        icon: "users",
        title: "Nothing goes live without you",
        body: "Every page, listing and fix is shown to you first. You approve it, or it does not go out.",
      },
      {
        icon: "shield",
        title: "Only true facts",
        body: "Fixes use your real prices, hours and work. We never post fake reviews or made-up claims.",
      },
    ],
    promise: {
      text: "No one can promise a place in AI answers. We promise the work, and show you the results every month.",
      note: "Built into every Visibility OS report",
    },
    cta: {
      heading: [ink("Want to know what AI tells your buyers"), muted("about you?")],
      lede: "We start with your top questions and a first check. You own the reports, the pages and every fix.",
    },
  },
  detail: {
    problem: [
      { icon: "eye", label: "Answers you never see" },
      { icon: "users", label: "Rivals named first" },
      { icon: "target", label: "Fixes are guesses" },
    ],
    how: [
      { icon: "search", title: "Pick the questions", body: "We agree the questions your buyers ask AI, with you." },
      { icon: "spark", title: "Ask every engine", body: "Each question goes to seven AI assistants, the same way every time." },
      { icon: "chart", title: "Compare the answers", body: "Who is named, in what order, and how often you appear." },
      { icon: "globe", title: "Find the sources", body: "The sites and listings each answer leans on, and which miss you." },
      { icon: "pen", title: "Fix and report", body: "We publish the fixes after your OK, and report every month." },
    ],
    flow: {
      lede: "Your questions go in. Seven AI assistants answer. You get the gaps, the fixes and a report.",
      inputs: [
        { icon: "search", label: "Buyer questions" },
        { icon: "users", label: "Your rivals" },
        { icon: "browser", label: "Your website" },
        { icon: "pin", label: "Maps and listings" },
      ],
      outputs: [
        { icon: "chart", label: "Share of answers" },
        { icon: "target", label: "Gap list" },
        { icon: "pen", label: "Fixes, after your OK" },
        { icon: "document", label: "Monthly report" },
      ],
      engines: ["chatgpt", "claude", "gemini", "perplexity", "google-ai", "meta-ai", "deepseek"],
    },
    report: {
      heading: [muted("The report you get"), ink("on the first of every month.")],
      lede: "One page in plain words: what AI said, what changed and what we fix next.",
      title: "AI visibility report",
      period: "November · sample business",
      stats: [
        { label: "Answers naming you", value: "22%", note: "Of 280 answers" },
        { label: "Engines naming you", value: "3 of 7", note: "Claude, Perplexity, DeepSeek" },
        { label: "Fixes live", value: "6", note: "2 waiting for your OK" },
      ],
      bars: {
        label: "Share of answers, by brand",
        items: [
          { label: "Brand A", value: 46, text: "46%" },
          { label: "Brand B", value: 31, text: "31%" },
          { label: "You", value: 22, text: "22%", you: true },
          { label: "Brand C", value: 12, text: "12%" },
        ],
      },
      next: {
        label: "Next month",
        items: ["Publish the comparison page", "List you on two review sites", "Answer the cost question in your FAQ"],
      },
    },
    industries: [
      { id: "retail", body: "Get named when shoppers ask AI where to buy." },
      { id: "real-estate", body: "Be on the list when buyers ask AI for builders and interiors." },
      { id: "education", body: "Show up when parents ask AI which school or course to pick." },
      { id: "healthcare", body: "Keep your facts right when patients ask AI for a clinic." },
    ],
    handover: {
      tree: [
        { name: "reports/", description: "Every monthly report, as a PDF and a sheet" },
        { name: "questions.csv", description: "The questions we track, and why" },
        { name: "answers/", description: "Every AI answer, saved word for word" },
        { name: "fixes/", description: "Each page, listing and change we made" },
        { name: "schema/", description: "The structured data on your site" },
        { name: "dashboard", description: "Your login, in your name" },
      ],
      accounts: ["Your website and its pages", "Your maps and directory listings", "Every report and answer log"],
    },
  },
} as const satisfies ProductPage;
