import type { ProductPage } from "./detail-types";
import { commonFaq } from "./shared";
import { accent, ink, muted } from "./story-shared";

export const whatsappAgent = {
  kind: "product",
  slug: "whatsapp-agent",
  name: "Chat OS",
  descriptor: "WhatsApp AI agent",
  icon: "whatsapp",
  short: "Answers your customers on WhatsApp, day and night, and sends them updates.",
  meta: {
    title: "Chat OS: WhatsApp AI agent for business",
    description:
      "Chat OS is a WhatsApp AI agent on the official WhatsApp Cloud API. It answers common questions, sends product updates and hands hard chats to your team.",
  },
  hero: {
    eyebrow: "Product",
    heading: "Answer every WhatsApp message.",
    accent: "Even at 2 a.m.",
    lede: "An AI agent that replies to your customers on WhatsApp in seconds, sends them updates, and passes the tricky chats to a person on your team.",
  },
  screen: "whatsapp",
  problem: {
    heading: "Sound familiar?",
    lede: "Customers expect a reply on WhatsApp right away. Most teams cannot keep up.",
    items: [
      {
        title: "The same questions, all day",
        body: "Price? Delivery date? Is it in stock? Your team types the same answers again and again.",
      },
      {
        title: "Messages wait overnight",
        body: "A customer asks at 10 p.m. and hears back the next afternoon. By then they bought elsewhere.",
      },
      {
        title: "Updates never reach people",
        body: "New products and offers sit on your website, because messaging everyone by hand takes days.",
      },
    ],
  },
  plain: {
    heading: "In plain words",
    body: "Think of a helper who has read everything about your business and never sleeps. When someone messages you on WhatsApp, the helper answers straight away. If it is not sure, it says so and calls a person on your team.",
    points: [
      "Answers from your own price lists, FAQs and policies",
      "Sends updates to customers who agreed to receive them",
      "Hands a chat to your team when a person is needed",
      "Every message is saved, so you can check what it said",
    ],
  },
  numbers: [
    { value: "1,000+", label: "people reached a day", selfReported: true, icon: "users" },
    { value: "78%", label: "of updates opened", selfReported: true, icon: "eye" },
    { value: "60%", label: "less manual support work", selfReported: true, icon: "clock" },
  ],
  ships: {
    heading: "What you get",
    lede: "Everything runs on the official WhatsApp Cloud API, in accounts you own.",
    items: [
      { icon: "chat", title: "Instant answers", body: "Replies in seconds to the questions customers ask most." },
      { icon: "mail", title: "Broadcast updates", body: "New products, offers and reminders sent to opted-in customers." },
      { icon: "users", title: "Hand-off to a person", body: "Hard or angry chats go to your team with the full history." },
      { icon: "book", title: "Learns your business", body: "Uses your documents, so answers match what you actually sell." },
      { icon: "chart", title: "Simple reports", body: "See what people ask, how fast they got answers and what sold." },
      { icon: "shield", title: "Safe by design", body: "It never makes up prices or promises. When unsure, it asks." },
    ],
  },
  steps: {
    heading: "How we set it up",
    items: [
      { when: "Step 1", title: "Tell us your top questions", body: "We collect your FAQs, prices and policies in one short session." },
      { when: "Step 2", title: "We connect WhatsApp", body: "Your business number goes on the official WhatsApp Cloud API." },
      { when: "Step 3", title: "Test with your team", body: "You chat with the agent and correct anything before customers see it." },
      { when: "Step 4", title: "Go live and improve", body: "It starts answering. We review real chats and make it better." },
    ],
  },
  worksWith: ["WhatsApp Cloud API", "OpenAI", "Gemini", "Your CRM"],
  proof: ["whatsapp-assistant"],
  faq: [
    {
      q: "Is this the same as a WhatsApp chatbot?",
      a: "Not quite. An old chatbot only follows fixed menus and buttons. A WhatsApp AI agent for business understands what customers type in their own words, answers from your facts, and hands the chat to a person when it should.",
    },
    {
      q: "Do we need the WhatsApp Business API?",
      a: "Yes. The agent runs on the official WhatsApp Cloud API from Meta, on a number and an account that you own. We help you set it up.",
    },
    {
      q: "Will customers know they are talking to an AI?",
      a: "Yes, if you want. We recommend saying so in the first message. Customers can always ask for a person.",
    },
    {
      q: "What if it gives a wrong answer?",
      a: "It only answers from your documents and says when it does not know. Every chat is saved, so your team can review and correct it.",
    },
    {
      q: "Can it message people who did not ask?",
      a: "No. WhatsApp rules only allow updates to people who agreed to hear from you, and we follow them.",
    },
    commonFaq.cost,
    commonFaq.ownership,
  ],
  related: ["voice-agent", "lead-desk", "ai-agents"],
  // Example values in the story are sample data for a made-up shop.
  story: {
    hero: {
      eyebrow: "Messages become answers",
      heading: [ink("Chat OS,"), muted("the WhatsApp AI agent."), accent("Answers every message, even at 2 a.m.")],
    },
    workspace: {
      nav: [
        { icon: "chat", label: "Chats" },
        { icon: "users", label: "Needs a person" },
        { icon: "mail", label: "Updates" },
        { icon: "book", label: "Your facts" },
        { icon: "chart", label: "Reports" },
      ],
      title: "Today's chats",
      sub: "The agent answers. You step in when it asks.",
      stats: [
        { label: "Chats today", value: "48" },
        { label: "Answered by the agent", value: "45" },
        { label: "Waiting for you", value: "3" },
      ],
      list: {
        label: "Chats",
        meta: "Newest first",
        rows: [
          {
            who: "RK",
            title: "Rahul · price for 200 bottles",
            note: "A bulk price is not on the list",
            tag: { label: "Needs you", tone: "brand" },
            action: "Reply",
          },
          {
            who: "AN",
            title: "Ananya · is the 1 L bottle in stock?",
            note: "Answered from the stock sheet",
            tag: { label: "Answered", tone: "line" },
            action: "Read chat",
          },
          {
            who: "IM",
            title: "Imran · change my address",
            note: "Order #2041 · needs a person",
            tag: { label: "Needs you", tone: "brand" },
            action: "Open",
          },
          {
            who: "ME",
            title: "Meera · return a cracked lid",
            note: "Answered from the return policy",
            tag: { label: "Answered", tone: "line" },
            action: "Read chat",
          },
          {
            who: "AR",
            title: "Arjun · a custom colour",
            note: "Not sure, so it asked Priya",
            tag: { label: "With sales", tone: "ink" },
            action: "Open",
          },
        ],
      },
      panels: [
        {
          kind: "chat",
          label: "Chat with Rahul",
          messages: [
            { from: "them", text: "Hi, what is the price for 200 steel bottles?" },
            { from: "us", text: "Bulk prices come from our sales team. I have asked Priya to reply within the hour." },
            { from: "them", text: "Great, thanks!" },
          ],
        },
        {
          kind: "status",
          label: "Updates",
          items: [
            { title: "New colours", note: "To customers who said yes", status: "Sent", tone: "ink" },
            { title: "Weekend offer", note: "Friday, 10 a.m.", status: "Scheduled", tone: "line" },
            { title: "Back in stock", note: "Waiting for your OK", status: "Draft", tone: "brand" },
          ],
        },
      ],
      toast: "Reply sent to Rahul",
    },
    origin: "First built for The Sixty One · Dubai",
    think: {
      heading: [
        muted("Think of your best shop assistant. They know every price, every rule, and when to call the manager."),
        ink("Chat OS is that assistant, on your WhatsApp number."),
      ],
      aside: "It never sleeps, never forgets a fact, and never makes up an answer.",
      label: "Reads · Answers · Hands over",
      rows: [
        [
          { icon: "chat", label: "Asked at 2 a.m.", value: "Is the steel bottle in stock?" },
          { icon: "rupee", label: "Price list", value: "Steel bottle, 1 L · ₹649" },
          { icon: "truck", label: "Delivery", value: "Pune in 3–4 days" },
          { icon: "users", label: "Hand-off", value: "Bulk order → Priya, sales", lit: true },
          { icon: "book", label: "Policy", value: "Returns within 7 days" },
          { icon: "clock", label: "Replied in", value: "6 seconds", lit: true },
          { icon: "mail", label: "Update sent", value: "New colours · opted-in only" },
        ],
        [
          { icon: "phone", label: "Customer", value: "Rahul · Pune" },
          { icon: "document", label: "Answer from", value: "FAQ · page 2" },
          { icon: "eye", label: "Not sure", value: "Asked a person first", lit: true },
          { icon: "star", label: "Most asked", value: "Delivery dates" },
          { icon: "repeat", label: "Corrected", value: "Wholesale price wording" },
          { icon: "check", label: "Saved", value: "Every chat, word for word" },
        ],
      ],
    },
    parts: {
      eyebrow: "What is inside",
      heading: [ink("Five parts."), muted("Each one sits on top of the last.")],
      items: [
        { title: "Your number", body: "The official WhatsApp line your customers already use.", art: "chat" },
        { title: "Your facts", body: "Prices, FAQs and policies it reads before it answers.", art: "docs" },
        { title: "Chat memory", body: "Every chat saved, word for word, so nothing is lost.", art: "rows" },
        { title: "Answer or hand over", body: "Simple questions get an answer. Hard ones go to a person.", art: "flow" },
        { title: "Getting better", body: "Your team corrects an answer once, and the next one is right.", art: "curve" },
      ],
      statement: [
        muted("A phone number takes messages."),
        ink("Chat OS reads them, answers from your own facts, and calls a person when it is not sure."),
      ],
    },
    sees: { heading: [muted("In plain words:"), ink("a helper that never sleeps.")] },
    blocks: {
      heading: [ink("Six building blocks,"), muted("one Chat OS.")],
      lede: "Every Chat OS is made from the same six pieces, set up with your facts, your number and your rules.",
      visuals: [
        { kind: "chat", ask: "Is the 1 L bottle in stock?", reply: "Yes, 24 left. Pune delivery takes 3 to 4 days." },
        { kind: "flow", from: ["New colours"], to: ["Ananya", "Rahul", "Meera"] },
        { kind: "track", stages: ["Customer asks", "Agent is not sure", "Priya replies"] },
        { kind: "scan", source: "Your FAQ.pdf", fields: ["Prices", "Delivery", "Returns", "Stock"] },
        {
          kind: "bars",
          label: "Most asked this week",
          items: [
            { label: "Delivery", value: 100 },
            { label: "Price", value: 72 },
            { label: "Stock", value: 48 },
            { label: "Returns", value: 30 },
          ],
        },
        { kind: "guard", allow: ["Price from your list", "Answer from your FAQ"], block: "A made-up discount" },
      ],
    },
    watch: {
      heading: [muted("Five things you can"), ink("watch it do.")],
      chart: {
        label: "Gets better",
        heading: "Every correction makes the next answer better.",
        axis: "Answers your team approved, first try · 8 weeks",
        step: "Week",
        scale: ["50%", "75%", "100%"],
        points: [6, 18, 27, 34, 49, 58, 68, 77],
        notes: [
          { tag: "Week 2", text: "Say delivery takes 3 to 4 days, not 3." },
          { tag: "Week 5", text: "Send bulk orders to sales." },
          { tag: "Week 7", text: "Never quote a price that is not on the list." },
        ],
      },
      flow: {
        label: "Hand-off",
        heading: "Easy questions get answered. Hard ones go to a person.",
        nodes: [
          { icon: "whatsapp", title: "Message in", note: "10:42 p.m." },
          { icon: "spark", title: "AI agent", note: "Reads the question" },
          { icon: "book", title: "Your facts", note: "Price list, FAQ" },
          { icon: "users", title: "Person check", note: "Only when unsure" },
          { icon: "check", title: "Reply sent", note: "In seconds" },
        ],
        status: ["Answered from the FAQ", "1 chat waiting for a person", "Every chat saved"],
      },
      board: {
        label: "Chat board",
        heading: "AI and your team. One list of chats.",
        columns: [
          { title: "New", cards: [{ title: "Delivery to Pune?", note: "2 min ago" }] },
          { title: "AI answered", cards: [{ title: "Return policy", note: "From the FAQ" }] },
          { title: "Needs a person", cards: [{ title: "Bulk order, 200 units", note: "Sent to sales" }] },
          { title: "Done", cards: [{ title: "Price of steel bottle", note: "Answered" }] },
        ],
        moving: { title: "Custom colour order", note: "Asked at 11:15 p.m." },
        approve: { title: "Reply checked", who: "Priya · Sales" },
      },
      ring: {
        label: "Reads your facts",
        heading: "Answers from your own facts. Nothing else.",
        sources: [
          { icon: "rupee", label: "Price list" },
          { icon: "book", label: "FAQ" },
          { icon: "document", label: "Policies" },
          { icon: "cart", label: "Catalogue" },
          { icon: "database", label: "Stock sheet" },
          { icon: "users", label: "Your CRM" },
          { icon: "truck", label: "Delivery times" },
          { icon: "mail", label: "Offers" },
        ],
        now: { title: "Price list.xlsx", detail: "Read-only · updated this morning", chips: ["read-only", "312 rows", "your account"] },
        kinds: ["Sheets", "PDFs", "Web pages", "CRM"],
      },
      tools: {
        label: "Tools",
        heading: "Uses tools the way your team does. Every step saved.",
        items: [
          { icon: "search", label: "Search FAQ" },
          { icon: "rupee", label: "Check price" },
          { icon: "database", label: "Check stock" },
          { icon: "truck", label: "Delivery date" },
          { icon: "users", label: "Call a person" },
          { icon: "mail", label: "Send update" },
          { icon: "document", label: "Save chat" },
          { icon: "chart", label: "Weekly report" },
        ],
        calls: [
          'faq.search("delivery to Pune")',
          'prices.get("steel bottle 1L")',
          'stock.check("SB-1L")',
          'handoff("sales", reason: "bulk order")',
          "chat.save()",
        ],
        models: ["OpenAI", "Gemini"],
      },
    },
    start: {
      heading: [muted("We start with your top questions."), ink("You see it work before your customers do.")],
      discover: { sub: "Which questions come most?", items: ["Prices", "Delivery dates", "Stock", "Returns"] },
      connect: { sub: "Your number and your facts", icons: ["whatsapp", "book", "rupee"], caption: "Official WhatsApp Cloud API" },
      readout: {
        sub: "What customers really ask",
        rows: [
          { label: "Questions you listed", value: "12" },
          { label: "Questions customers ask", value: "31" },
        ],
      },
      trial: {
        sub: "Your team chats with it first",
        checks: ["Delivery to Pune", "Return policy", "Bulk order → a person", "Unknown question → asks"],
      },
      live: {
        sub: "Three switches, one at a time",
        switches: [
          { title: "Team checks every reply", note: "Before it is sent" },
          { title: "Team checks hard ones", note: "Simple replies go straight out" },
          { title: "Answers simple questions alone", note: "Hard ones still go to a person" },
        ],
      },
    },
    changes: {
      heading: [muted("What changes"), ink("when every message gets an answer.")],
      items: [
        {
          who: "Customers",
          title: "No message waits",
          before: "A question sent at 10 p.m. waits until the next afternoon.",
          after: "It gets an answer in seconds, from your own facts.",
        },
        {
          who: "Your team",
          title: "No more copy-paste replies",
          before: "The same five answers, typed again and again all day.",
          after: "They spend their time on the chats that need a person.",
        },
        {
          who: "Owners",
          title: "Updates really go out",
          before: "Offers sit on the website, because messaging people by hand takes days.",
          after: "Updates reach everyone who said yes, in one go.",
        },
      ],
    },
    safety: [
      {
        icon: "book",
        title: "Answers only from your facts",
        body: "It never makes up a price or a promise. When it is not sure, it asks a person.",
      },
      {
        icon: "document",
        title: "Every chat is saved",
        body: "Read any conversation, word for word, and correct an answer in one place.",
      },
      {
        icon: "shield",
        title: "Only people who said yes",
        body: "Updates go only to customers who agreed to hear from you, as WhatsApp rules require.",
      },
    ],
    promise: {
      text: "It answers from your facts, or it asks a person. It never makes up a price or a promise.",
      note: "Built into every Chat OS",
    },
    cta: {
      heading: [ink("Ready to answer every message,"), muted("even at 2 a.m.?")],
      lede: "We start with your top questions and one number. You own the code, the accounts and every chat.",
    },
  },
  detail: {
    problem: [
      { icon: "repeat", label: "Same question, again" },
      { icon: "clock", label: "Seen next morning" },
      { icon: "mail", label: "Updates go unread" },
    ],
    how: [
      { icon: "whatsapp", title: "A customer writes", body: "On your own WhatsApp number, at any hour." },
      { icon: "book", title: "It checks your facts", body: "Your prices, stock and policies. Nothing made up." },
      { icon: "chat", title: "It replies in seconds", body: "In the customer's words and your tone." },
      { icon: "users", title: "A person when needed", body: "Hard or large requests go to your team, chat attached." },
      { icon: "chart", title: "You see the day", body: "What people asked, how fast they got answers and what sold." },
    ],
    flow: {
      lede: "Messages come in on WhatsApp. Chat OS answers from your own facts. Your team gets the chats that need a person.",
      inputs: [
        { icon: "whatsapp", label: "Customer messages" },
        { icon: "document", label: "Your price list" },
        { icon: "database", label: "Stock and orders" },
        { icon: "shield", label: "Your policies" },
      ],
      outputs: [
        { icon: "chat", label: "Replies in seconds" },
        { icon: "users", label: "Hand-offs to your team" },
        { icon: "bolt", label: "Updates to opted-in customers" },
        { icon: "chart", label: "Reports on what people ask" },
      ],
    },
    report: {
      heading: [muted("What people asked,"), ink("and which chats needed you.")],
      lede: "A simple report: what customers asked, how fast they got answers and what sold.",
      title: "Chat report",
      period: "Tuesday · sample business",
      stats: [
        { label: "Chats", value: "48", note: "Day and night" },
        { label: "Answered by Chat OS", value: "45", note: "Without a person" },
        { label: "Passed to your team", value: "3", note: "Chat attached" },
      ],
      bars: {
        label: "What people asked",
        items: [
          { label: "Price and bulk orders", value: 14, text: "14" },
          { label: "Stock", value: 11, text: "11" },
          { label: "Delivery", value: 9, text: "9" },
          { label: "Returns", value: 6, text: "6" },
        ],
      },
      next: { label: "Waiting for you", items: ["Rahul · price for 200 bottles", "Meera · return a cracked lid", "Arjun · a custom colour"] },
    },
    industries: [
      { id: "retail", body: "Answer price, stock and delivery questions, and send offers to opted-in shoppers." },
      { id: "exports", body: "Reply to overseas buyers on WhatsApp while your team sleeps." },
      { id: "healthcare", body: "Answer timings and fees, and pass anything medical to your staff." },
      { id: "support", body: "Clear the common questions so your team can take the hard ones." },
    ],
    handover: {
      tree: [
        { name: "knowledge/", description: "Your prices, policies and answers, in plain files" },
        { name: "prompts/", description: "How it talks, and when it calls a person" },
        { name: "broadcasts/", description: "Update templates and opt-in lists" },
        { name: "chats/", description: "Every chat, saved for review" },
        { name: "runbook.md", description: "How to change an answer or add a question" },
        { name: "credentials", description: "WhatsApp and AI keys, in your name" },
      ],
      accounts: ["Your WhatsApp Business account with Meta", "Your AI model keys", "Your code and hosting"],
    },
  },
} as const satisfies ProductPage;
