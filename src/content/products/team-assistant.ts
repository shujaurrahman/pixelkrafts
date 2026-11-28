import type { ProductPage } from "./detail-types";
import { commonFaq } from "./shared";
import { accent, ink, muted } from "./story-shared";

export const teamAssistant = {
  kind: "product",
  slug: "team-assistant",
  name: "Team Brain",
  descriptor: "AI assistant for your company records",
  icon: "book",
  short: "Ask your company's records a question in plain words and get an answer with its source.",
  meta: {
    title: "Team Brain: private AI assistant for company records",
    description:
      "Team Brain is a private AI assistant for your company records. It answers your team in plain words and shows where each answer came from.",
  },
  hero: {
    eyebrow: "Product",
    heading: "Ask your business anything.",
    accent: "Get answers with proof.",
    lede: "Team Brain reads your own records, like orders, products and invoices, and answers your team's questions in plain words, with a link to where the answer came from.",
  },
  screen: "assistant",
  problem: {
    heading: "Sound familiar?",
    items: [
      {
        title: "Answers live in people's heads",
        body: "Only one person knows where a file is. When they are away, work stops.",
      },
      {
        title: "Searching takes forever",
        body: "Finding one invoice or order means digging through folders, chats and emails.",
      },
      {
        title: "Chatbots make things up",
        body: "Public AI tools guess when they do not know, and they cannot see your private data.",
      },
    ],
  },
  plain: {
    heading: "In plain words",
    body: "It is like a librarian who has read every record in your company. You ask, \"Which orders from Pune are still unpaid?\" and it answers in a sentence, then shows you the exact records it used, so you can check.",
    points: [
      "Searches your own orders, products and documents",
      "Shows the source behind every answer",
      "Each person only sees what their role allows",
      "Uses more than one AI model, so it keeps working",
    ],
  },
  numbers: [
    { value: "10", label: "kinds of records it can search", icon: "database" },
    { value: "3", label: "AI models, with automatic backup", icon: "repeat" },
    { value: "3", label: "steps: search, filter by role, cite", icon: "document" },
  ],
  ships: {
    heading: "What you get",
    items: [
      { icon: "chat", title: "Plain-word questions", body: "Ask the way you would ask a colleague. No special commands." },
      { icon: "document", title: "Sourced answers", body: "Every answer links to the records it came from." },
      { icon: "lock", title: "Role-based access", body: "Sales sees sales data, accounts sees accounts. Nothing leaks." },
      { icon: "database", title: "Your data stays yours", body: "It reads your systems. Your data is not used to train public AI." },
      { icon: "repeat", title: "Backup AI models", body: "If one AI provider is slow or down, another answers." },
      { icon: "plug", title: "Fits your tools", body: "Works inside your ERP, CRM or a simple chat window." },
    ],
  },
  steps: {
    heading: "How we set it up",
    items: [
      { when: "Step 1", title: "Pick what it can read", body: "We agree which records and documents it may search." },
      { when: "Step 2", title: "Set who sees what", body: "Access follows the roles you already have." },
      { when: "Step 3", title: "Test with real questions", body: "Your team asks real questions and checks every answer." },
      { when: "Step 4", title: "Roll out", body: "It goes live for your team, and we watch how it is used." },
    ],
  },
  worksWith: ["Gemini", "OpenAI GPT", "DeepSeek", "PostgreSQL", "Keyword search (BM25)", "Your ERP or CRM"],
  proof: ["material-matters"],
  faq: [
    {
      q: "Will our private data be used to train ChatGPT?",
      a: "No. We use business AI plans where your data is not used for training, and the assistant only reads what you allow.",
    },
    {
      q: "What if it does not know the answer?",
      a: "It says so. It is built to answer only from your records and to show its source, so it does not guess.",
    },
    commonFaq.tech,
    commonFaq.cost,
    commonFaq.ownership,
  ],
  related: ["business-os", "ai-agents", "lead-desk"],
  // Example values in the story are sample data for a made-up business.
  story: {
    hero: {
      eyebrow: "Records become answers",
      heading: [ink("Team Brain,"), muted("the AI assistant for your company records."), accent("Ask anything. Get answers with proof.")],
    },
    workspace: {
      nav: [
        { icon: "chat", label: "Ask" },
        { icon: "document", label: "Sources" },
        { icon: "clock", label: "History" },
        { icon: "lock", label: "Access" },
        { icon: "plug", label: "Connected" },
      ],
      title: "Ask anything",
      sub: "Answers from your own records, with the source.",
      stats: [
        { label: "Asked today", value: "37" },
        { label: "Your role", value: "Sales" },
        { label: "AI models ready", value: "3" },
      ],
      list: {
        label: "Recent questions",
        meta: "Your team",
        rows: [
          {
            who: "PR",
            title: "Which Pune orders are still unpaid?",
            note: "3 orders · from Orders and Invoices",
            tag: { label: "Sourced", tone: "brand" },
            action: "See sources",
          },
          {
            who: "KS",
            title: "Who supplies our steel frames?",
            note: "Steelworks · from Purchase orders",
            tag: { label: "Sourced", tone: "brand" },
            action: "Open",
          },
          {
            who: "RM",
            title: "What did Nova Interiors order last?",
            note: "Quote Q-1042 · from Quotes",
            tag: { label: "Sourced", tone: "brand" },
            action: "Open",
          },
          {
            who: "DV",
            title: "What is Amit's salary?",
            note: "HR records are not shared with Sales",
            tag: { label: "Not your role", tone: "ink" },
            action: "Why?",
          },
          {
            who: "SP",
            title: "What is our refund rule for tiles?",
            note: "Not in your records, so it said so",
            tag: { label: "Not found", tone: "line" },
            action: "Add it",
          },
        ],
      },
      panels: [
        {
          kind: "chat",
          label: "Answer",
          messages: [
            { from: "them", text: "Which Pune orders are still unpaid?" },
            { from: "us", text: "Three: SO-298, SO-305 and SO-311, worth ₹46,200 in all." },
          ],
          sources: ["Orders", "Invoices"],
        },
        {
          kind: "status",
          label: "Connected",
          items: [
            { title: "Business OS", note: "Orders, invoices, stock", status: "Read-only", tone: "line" },
            { title: "Price list", note: "Google Sheet", status: "Read-only", tone: "line" },
            { title: "HR files", note: "Not shared with Sales", status: "Locked", tone: "ink" },
          ],
        },
      ],
      toast: "3 sources opened",
    },
    origin: "First built for Material Matters · India",
    think: {
      heading: [
        muted("Think of the colleague who knows where every file is, and always shows you the page they read it on."),
        ink("Team Brain is that colleague, for everyone on your team."),
      ],
      aside: "If it does not know, it says so. It never guesses.",
      label: "Searches · Checks access · Cites",
      rows: [
        [
          { icon: "chat", label: "Asked", value: "Which Pune orders are unpaid?" },
          { icon: "database", label: "Searched", value: "Orders · invoices" },
          { icon: "lock", label: "Access", value: "Accounts team only", lit: true },
          { icon: "document", label: "Answer", value: "3 orders, ₹2.1 lakh" },
          { icon: "eye", label: "Source", value: "Invoice INV-2207", lit: true },
          { icon: "clock", label: "Answered in", value: "4 seconds" },
          { icon: "users", label: "Asked by", value: "Kavya · Accounts" },
        ],
        [
          { icon: "search", label: "Found", value: "Product sheet, page 3" },
          { icon: "close", label: "Not found", value: "Said so, did not guess", lit: true },
          { icon: "repeat", label: "Backup AI", value: "Second model answered" },
          { icon: "chat", label: "Asked", value: "Who supplies the 2 m track?" },
          { icon: "book", label: "Read", value: "Vendor list" },
          { icon: "check", label: "Checked", value: "Answer matches source" },
        ],
      ],
    },
    parts: {
      eyebrow: "What is inside",
      heading: [ink("Five parts."), muted("Each one sits on top of the last.")],
      items: [
        { title: "Your records", body: "Orders, products, invoices and documents you choose.", art: "docs" },
        { title: "Search", body: "Finds the right records in seconds.", art: "graph" },
        { title: "Access rules", body: "Each person only sees what their role allows.", art: "flow" },
        { title: "The answer", body: "A plain-word reply, written by AI from those records.", art: "chat" },
        { title: "Sources", body: "A link to every record it used, so you can check.", art: "rows" },
      ],
      statement: [
        muted("A search box finds files."),
        ink("Team Brain reads them, answers in a sentence, and shows you exactly where the answer came from."),
      ],
    },
    sees: { heading: [muted("In plain words:"), ink("a librarian who has read every record.")] },
    blocks: {
      heading: [ink("Six building blocks,"), muted("one Team Brain.")],
      lede: "Every Team Brain is made from the same six pieces, set up with your records and your team's roles.",
      visuals: [
        { kind: "chat", ask: "Which Pune orders are unpaid?", reply: "Three: SO-298, SO-305 and SO-311." },
        { kind: "scan", source: "Sources for this answer", fields: ["SO-298", "INV-571", "INV-588"] },
        { kind: "guard", allow: ["Sales sees orders", "Accounts sees invoices"], block: "Sales opens salaries" },
        { kind: "notice", icon: "lock", title: "Stays in your account", note: "Not used to train public AI", status: "Private" },
        { kind: "failover", ask: "Your question", first: "Gemini", second: "OpenAI GPT" },
        { kind: "flow", from: ["Team Brain"], to: ["Your ERP", "Your CRM", "Chat window"] },
      ],
    },
    watch: {
      heading: [muted("Five things you can"), ink("watch it do.")],
      chart: {
        label: "Gets better",
        heading: "Every check makes the next answer more useful.",
        axis: "Answers your team marked right · 8 weeks",
        step: "Week",
        scale: ["50%", "75%", "100%"],
        points: [12, 20, 33, 45, 52, 64, 71, 79],
        notes: [
          { tag: "Week 2", text: "Unpaid means past the due date." },
          { tag: "Week 4", text: "Search vendor files too." },
          { tag: "Week 6", text: "Show amounts in lakh." },
        ],
      },
      flow: {
        label: "Answer flow",
        heading: "A question goes in. A checked answer comes out.",
        nodes: [
          { icon: "chat", title: "Question", note: "From Kavya" },
          { icon: "search", title: "Search", note: "Orders, invoices" },
          { icon: "database", title: "Records", note: "3 found" },
          { icon: "lock", title: "Access check", note: "Accounts role" },
          { icon: "document", title: "Answer", note: "With 3 sources" },
        ],
        status: ["3 records found", "Access: accounts only", "Answer with sources"],
      },
      board: {
        label: "Questions",
        heading: "Questions from the whole team. One place to see them.",
        columns: [
          { title: "Asked", cards: [{ title: "Stock of 2 m track", note: "Stores" }] },
          { title: "Searching", cards: [{ title: "Unpaid Pune orders", note: "Accounts" }] },
          { title: "Not found", cards: [{ title: "Old 2019 prices", note: "Said so" }] },
          { title: "Answered", cards: [{ title: "Vendor for brackets", note: "2 sources" }] },
        ],
        moving: { title: "Last month's top seller", note: "Sales" },
        approve: { title: "Answer checked", who: "Kavya · Accounts" },
      },
      ring: {
        label: "Reads your records",
        heading: "Reads what you already run. Nothing moves.",
        sources: [
          { icon: "cart", label: "Orders" },
          { icon: "rupee", label: "Invoices" },
          { icon: "layers", label: "Products" },
          { icon: "database", label: "Stock" },
          { icon: "truck", label: "Vendors" },
          { icon: "users", label: "Customers" },
          { icon: "document", label: "Documents" },
          { icon: "chart", label: "Reports" },
        ],
        now: { title: "ERP · orders", detail: "Read-only · access by role", chips: ["read-only", "by role", "your account"] },
        kinds: ["ERP", "CRM", "Documents", "Sheets"],
      },
      tools: {
        label: "Tools",
        heading: "Looks things up the way your team does. On the record.",
        items: [
          { icon: "search", label: "Search records" },
          { icon: "cart", label: "Read orders" },
          { icon: "rupee", label: "Read invoices" },
          { icon: "document", label: "Open file" },
          { icon: "lock", label: "Check access" },
          { icon: "repeat", label: "Switch model" },
          { icon: "eye", label: "Show source" },
          { icon: "chart", label: "Add up figures" },
        ],
        calls: [
          'search("unpaid", city: "Pune")',
          'access.check("accounts")',
          "orders.read(3)",
          'answer.cite("INV-2207")',
        ],
        models: ["Gemini", "OpenAI GPT", "DeepSeek"],
      },
    },
    start: {
      heading: [muted("We start with one question."), ink("Then we open up more records.")],
      discover: { sub: "What does your team ask most?", items: ["Unpaid orders", "Stock", "Prices", "Vendors"] },
      connect: { sub: "Read-only, by role", icons: ["database", "document", "lock"], caption: "Read-only to start" },
      readout: {
        sub: "Where answers hide",
        rows: [
          { label: "Questions only one person can answer", value: "18" },
          { label: "Of those, answered from records", value: "15" },
        ],
      },
      trial: {
        sub: "Real questions, checked by your team",
        checks: ["Answer matches source", "Access rules hold", "Says when it does not know", "Backup model answers"],
      },
      live: {
        sub: "Team by team",
        switches: [
          { title: "Accounts", note: "First team live" },
          { title: "Sales", note: "Next" },
          { title: "Stores", note: "Then the rest" },
        ],
      },
    },
    changes: {
      heading: [muted("What changes"), ink("when every answer shows its proof.")],
      items: [
        {
          who: "Your team",
          title: "No more asking around",
          before: "Only one person knows where the file is.",
          after: "Anyone asks in plain words and gets the answer.",
        },
        {
          who: "Managers",
          title: "Answers you can check",
          before: "Public chatbots guess, and cannot see your records.",
          after: "Every answer links to the records it came from.",
        },
        {
          who: "Owners",
          title: "Private stays private",
          before: "Worry that a tool shows salaries or prices to the wrong person.",
          after: "Each person sees only what their role allows.",
        },
      ],
    },
    safety: [
      {
        icon: "lock",
        title: "Role-based access",
        body: "Sales sees sales data, accounts sees accounts. The assistant follows the same rules.",
      },
      {
        icon: "eye",
        title: "Every answer shows its source",
        body: "Click through to the exact record, and check it yourself.",
      },
      {
        icon: "shield",
        title: "Business AI plans",
        body: "We set it up on AI plans whose terms say your data is not used to train public models.",
      },
    ],
    promise: {
      text: "It answers from your records and shows where each answer came from. If it does not know, it says so.",
      note: "Built into every Team Brain",
    },
    cta: {
      heading: [ink("Ready to ask your business"), muted("anything?")],
      lede: "We start with your team's most asked questions. You own the code, the accounts and all your data.",
    },
  },
  detail: {
    problem: [
      { icon: "users", label: "In people's heads" },
      { icon: "search", label: "Slow to find" },
      { icon: "close", label: "Made-up answers" },
    ],
    how: [
      { icon: "chat", title: "Someone asks", body: "In plain words, the way they would ask a colleague." },
      { icon: "lock", title: "It checks their role", body: "They only see what their job allows." },
      { icon: "database", title: "It searches your records", body: "Orders, products, invoices and documents." },
      { icon: "spark", title: "It answers in a line", body: "Short and plain. If it does not know, it says so." },
      { icon: "document", title: "It shows the source", body: "Every answer links to the records behind it." },
    ],
    flow: {
      lede: "Your records stay where they are. Team Brain reads only what you allow, and each person gets the answers their role may see.",
      inputs: [
        { icon: "layers", label: "Your ERP or CRM" },
        { icon: "document", label: "Documents and PDFs" },
        { icon: "book", label: "Price lists and policies" },
        { icon: "lock", label: "Your team's roles" },
      ],
      outputs: [
        { icon: "chat", label: "Answers in plain words" },
        { icon: "document", label: "The source of each answer" },
        { icon: "browser", label: "In a chat window or your tools" },
        { icon: "shield", label: "Nothing outside a role" },
      ],
    },
    report: {
      heading: [muted("What your team asked,"), ink("and where the answers came from.")],
      lede: "A sample week: the questions, the records behind the answers, and when it said it did not know.",
      title: "Questions this week",
      period: "This week · sample business",
      stats: [
        { label: "Questions", value: "186", note: "From 14 people" },
        { label: "Answered with a source", value: "171", note: "Linked to records" },
        { label: "Said it did not know", value: "15", note: "Never guessed" },
      ],
      bars: {
        label: "Asked about",
        items: [
          { label: "Orders", value: 64, text: "64" },
          { label: "Products", value: 51, text: "51" },
          { label: "Suppliers", value: 38, text: "38" },
          { label: "Policies", value: 33, text: "33" },
        ],
      },
      next: {
        label: "Asked most",
        items: ["Which Pune orders are still unpaid?", "Who supplies our steel frames?", "What did Nova Interiors order last?"],
      },
    },
    industries: [
      { id: "manufacturing", body: "Ask about stock, suppliers and orders without digging through files." },
      { id: "education", body: "Staff ask about rules, fees and records, and see only their part." },
      { id: "support", body: "Your support team finds the right answer, with the record to prove it." },
      { id: "operations", body: "Answers from your own ERP, not from someone's memory." },
    ],
    handover: {
      tree: [
        { name: "app/", description: "The assistant and its chat window, as source code" },
        { name: "sources", description: "Which records and documents it may read" },
        { name: "roles", description: "Who can see what, following your roles" },
        { name: "prompts/", description: "How it answers, and when it says it does not know" },
        { name: "runbook.md", description: "How to add a source or a role" },
        { name: "credentials", description: "AI model and database keys, in your name" },
      ],
      accounts: ["Your AI model keys, on business plans", "Your database and hosting", "Your access rules"],
    },
  },
} as const satisfies ProductPage;
