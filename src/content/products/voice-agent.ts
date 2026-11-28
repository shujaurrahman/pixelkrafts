import type { ProductPage } from "./detail-types";
import { commonFaq } from "./shared";
import { accent, ink, muted } from "./story-shared";

// A new product, not yet run for a client: no client name, no results, no
// case study. The numbers below say what it is built to do, not what it did.
export const voiceAgent = {
  kind: "product",
  slug: "voice-agent",
  name: "Voice OS",
  descriptor: "AI phone receptionist",
  icon: "call",
  short: "Answers your phone calls day and night, books visits and sends you a note of each call.",
  meta: {
    title: "Voice OS: AI phone receptionist and voice agent",
    description:
      "Voice OS is an AI phone receptionist. It answers business calls day and night in Hindi, English and more, books visits and passes hard calls to your team.",
  },
  hero: {
    eyebrow: "Product",
    heading: "Answer every phone call.",
    accent: "Even after closing time.",
    lede: "An AI receptionist that picks up your business calls day and night. It talks in Hindi, English or another language you choose, books visits, answers common questions and passes tricky calls to a person on your team.",
  },
  screen: "voice",
  problem: {
    heading: "Sound familiar?",
    lede: "When people want something fast, they still pick up the phone. Many of those calls never get answered.",
    items: [
      {
        title: "Calls ring out when you are busy",
        body: "You are with a customer, on another call or closed for the night. The caller hangs up and tries someone else.",
      },
      {
        title: "The same questions, call after call",
        body: "What time do you open? Where are you? How much does it cost? Your team says it all day.",
      },
      {
        title: "Nobody writes the call down",
        body: "A caller asks for a booking or a call back, and the note gets lost on a scrap of paper.",
      },
    ],
  },
  plain: {
    heading: "In plain words",
    body: "Think of a receptionist who has learned everything about your business and never takes a break. When the phone rings, it picks up, listens and talks back in a friendly voice. If the caller needs a real person, it passes the call on. After every call, it sends you a short note of what was said.",
    points: [
      "Picks up every call, day and night",
      "Talks in Hindi, English and the languages you choose",
      "Books visits and takes messages",
      "Sends you a summary and a transcript of each call",
    ],
  },
  // What it is built to do, not results from a client.
  numbers: [
    { value: "24/7", label: "picks up, nights and holidays too", icon: "clock" },
    { value: "1", label: "short note on WhatsApp after every call", icon: "whatsapp" },
    { value: "3", label: "ways a call ends: answered, booked or passed on", icon: "check" },
  ],
  ships: {
    heading: "What you get",
    lede: "It runs on your own business number and in accounts you own.",
    items: [
      { icon: "call", title: "Picks up every call", body: "Answers straight away, day or night, on the number your customers already call." },
      { icon: "globe", title: "Speaks the caller's language", body: "Hindi, English or another language you choose. It replies in the language the caller uses." },
      { icon: "clock", title: "Books visits", body: "Finds a free slot in your diary, books it and sends the caller a confirmation." },
      { icon: "users", title: "Passes calls to a person", body: "Upset callers, big orders or anything unclear go to your team, with a note of what was said." },
      { icon: "document", title: "Writes up every call", body: "A short summary and the full transcript go to WhatsApp, email or your CRM." },
      { icon: "shield", title: "Never makes things up", body: "It answers only from your facts. When it does not know, it says so and takes a message." },
    ],
  },
  steps: {
    heading: "How we set it up",
    items: [
      { when: "Step 1", title: "Tell us why people call", body: "We list your hours, prices, services and booking rules in one short session." },
      { when: "Step 2", title: "We set up your line", body: "Calls are forwarded to the agent, so your phone number stays the same." },
      { when: "Step 3", title: "Test with your team", body: "You call it, ask hard questions and correct anything before customers hear it." },
      { when: "Step 4", title: "Go live and improve", body: "It starts answering. We read real call notes with you and make it better." },
    ],
  },
  worksWith: ["Your business number", "OpenAI", "Gemini", "Your calendar", "WhatsApp", "Your CRM"],
  proof: [],
  faq: [
    {
      q: "Will callers know they are talking to an AI?",
      a: "Yes, if you want. We recommend it says so when it picks up. Callers can ask for a person at any time, and it passes the call on.",
    },
    {
      q: "Do I need a new phone number?",
      a: "No. Calls can be forwarded from the number you already have. If you would like a new number for it, we can set that up instead.",
    },
    {
      q: "What if it cannot understand the caller?",
      a: "It asks them to say it again, the way a person would. If it still cannot help, it takes a message or passes the call to your team.",
    },
    {
      q: "Which tools can it work with?",
      a: "It can connect to phone providers such as Twilio or Exotel, to calendars such as Google Calendar, and to WhatsApp, email or your CRM for call notes. We check what you use on the first call.",
    },
    {
      q: "Are calls recorded?",
      a: "Only if you want them to be. Each call can be saved as a summary and a transcript, and the agent can tell callers this when it picks up.",
    },
    commonFaq.cost,
    commonFaq.ownership,
  ],
  related: ["whatsapp-agent", "lead-desk", "ai-agents"],
  // Example values in the story are sample data for a made-up clinic.
  story: {
    hero: {
      eyebrow: "Calls become bookings",
      heading: [ink("Voice OS,"), muted("the AI phone receptionist."), accent("Answers every call, even after closing time.")],
    },
    workspace: {
      nav: [
        { icon: "call", label: "Calls" },
        { icon: "users", label: "Call back" },
        { icon: "clock", label: "Bookings" },
        { icon: "book", label: "Your facts" },
        { icon: "chart", label: "Reports" },
      ],
      title: "Today's calls",
      sub: "The agent answers. You call back when it asks.",
      stats: [
        { label: "Calls today", value: "36" },
        { label: "Handled by the agent", value: "33" },
        { label: "Call back", value: "3" },
      ],
      list: {
        label: "Calls",
        meta: "Newest first",
        rows: [
          {
            who: "VK",
            title: "Vikram · price for braces",
            note: "Needs a check-up first",
            tag: { label: "Call back", tone: "brand" },
            action: "Call back",
          },
          {
            who: "NS",
            title: "Neha · book a cleaning",
            note: "Booked for Friday, 6 p.m.",
            tag: { label: "Booked", tone: "line" },
            action: "Read note",
          },
          {
            who: "FK",
            title: "Fatima · move my visit",
            note: "Moved to Monday, 11 a.m.",
            tag: { label: "Booked", tone: "line" },
            action: "Read note",
          },
          {
            who: "RJ",
            title: "Rohit · a question about a bill",
            note: "Passed to Pooja at the front desk",
            tag: { label: "With your team", tone: "ink" },
            action: "Open",
          },
          {
            who: "··",
            title: "Unknown number · open on Sunday?",
            note: "Answered from your hours",
            tag: { label: "Answered", tone: "line" },
            action: "Read note",
          },
        ],
      },
      panels: [
        {
          kind: "chat",
          label: "Call with Vikram",
          messages: [
            { from: "them", text: "How much do braces cost?" },
            { from: "us", text: "The price depends on a check-up. I have asked the clinic to call you back today." },
            { from: "them", text: "Okay, thank you." },
          ],
        },
        {
          kind: "status",
          label: "Bookings",
          items: [
            { title: "Neha · cleaning", note: "Friday, 6 p.m.", status: "Booked", tone: "ink" },
            { title: "Fatima · check-up", note: "Monday, 11 a.m.", status: "Moved", tone: "line" },
            { title: "Vikram · braces", note: "Waiting for a call back", status: "Call back", tone: "brand" },
          ],
        },
      ],
      toast: "Call back added for Vikram",
    },
    origin: "New in 2026 · Set up with your facts, your number and your rules",
    think: {
      heading: [
        muted("Think of your best receptionist. They know your hours, your prices and your diary, and they know when to fetch the manager."),
        ink("Voice OS is that receptionist, on your phone line."),
      ],
      aside: "It never misses a call, never forgets a detail, and never makes up an answer.",
      label: "Listens · Answers · Books · Hands over",
      rows: [
        [
          { icon: "call", label: "Call at 9:40 p.m.", value: "Are you open on Sunday?" },
          { icon: "clock", label: "Hours", value: "Sunday, 10 a.m. to 2 p.m." },
          { icon: "globe", label: "Language", value: "Caller spoke Hindi", lit: true },
          { icon: "pin", label: "Address", value: "Near Baner Road, Pune" },
          { icon: "check", label: "Booked", value: "Friday, 6 p.m.", lit: true },
          { icon: "rupee", label: "Price list", value: "Check-up · ₹500" },
          { icon: "mic", label: "Picked up", value: "On the first ring" },
        ],
        [
          { icon: "users", label: "Hand-off", value: "Bill question → Pooja", lit: true },
          { icon: "document", label: "Call note", value: "Wants a Friday slot" },
          { icon: "whatsapp", label: "Sent to", value: "Your WhatsApp" },
          { icon: "eye", label: "Not sure", value: "Took a message", lit: true },
          { icon: "repeat", label: "Corrected", value: "Parking is free on Sundays" },
          { icon: "star", label: "Most asked", value: "Opening hours" },
        ],
      ],
    },
    parts: {
      eyebrow: "What is inside",
      heading: [ink("Five parts."), muted("Each one sits on top of the last.")],
      items: [
        { title: "Your number", body: "The phone number your customers already call.", art: "chat" },
        { title: "Your facts", body: "Hours, prices, services and booking rules it learns first.", art: "docs" },
        { title: "Listen and talk", body: "It hears the caller, understands them and answers in their language.", art: "graph" },
        { title: "Book or hand over", body: "Easy calls get answered or booked. Hard ones go to a person.", art: "flow" },
        { title: "Call notes", body: "A summary and transcript of every call, sent where you work.", art: "rows" },
      ],
      statement: [
        muted("A phone line rings."),
        ink("Voice OS picks up, answers from your own facts, books the visit and tells you what was said."),
      ],
    },
    sees: { heading: [muted("In plain words:"), ink("a receptionist that never misses a call.")] },
    blocks: {
      heading: [ink("Six building blocks,"), muted("one Voice OS.")],
      lede: "Every Voice OS is made from the same six pieces, set up with your facts, your number and your rules.",
      visuals: [
        { kind: "notice", icon: "call", title: "Incoming call", note: "9:40 p.m. · after closing time", status: "Answered" },
        { kind: "grid", label: "Languages on this line", items: ["English", "Hindi", "Marathi"], picked: 1 },
        { kind: "track", stages: ["Caller asks", "Free slot found", "Visit booked"] },
        { kind: "chat", ask: "Can I talk to someone about my bill?", reply: "Of course. I am passing you to Pooja now, with a note of what you asked." },
        { kind: "scan", source: "Call with Neha · 2 min", fields: ["Name", "Reason", "Booked slot", "Call back?"] },
        { kind: "guard", allow: ["Price from your list", "Slot from your diary"], block: "A made-up discount" },
      ],
    },
    watch: {
      heading: [muted("Five things you can"), ink("watch it do.")],
      chart: {
        label: "Gets better",
        heading: "Every correction makes the next call go better.",
        axis: "Calls your team did not need to correct · 8 weeks",
        step: "Week",
        scale: ["50%", "75%", "100%"],
        points: [10, 19, 30, 38, 50, 60, 69, 78],
        notes: [
          { tag: "Week 2", text: "Say we close at 2 p.m. on Sundays." },
          { tag: "Week 4", text: "Braces need a check-up before a price." },
          { tag: "Week 7", text: "Send bill questions to Pooja." },
        ],
      },
      flow: {
        label: "Hand-off",
        heading: "Easy calls get answered. Hard ones go to a person.",
        nodes: [
          { icon: "call", title: "Call in", note: "9:40 p.m." },
          { icon: "spark", title: "AI agent", note: "Listens and replies" },
          { icon: "book", title: "Your facts", note: "Hours, prices, diary" },
          { icon: "users", title: "Person check", note: "Only when needed" },
          { icon: "whatsapp", title: "Note sent", note: "Right after the call" },
        ],
        status: ["Booked for Friday, 6 p.m.", "1 call back for your team", "Every call written up"],
      },
      board: {
        label: "Call board",
        heading: "AI and your team. One list of calls.",
        columns: [
          { title: "New", cards: [{ title: "Open on Sunday?", note: "Just now" }] },
          { title: "AI answered", cards: [{ title: "Where to park", note: "From your facts" }] },
          { title: "Needs a person", cards: [{ title: "Price for braces", note: "Call back today" }] },
          { title: "Done", cards: [{ title: "Cleaning booked", note: "Friday, 6 p.m." }] },
        ],
        moving: { title: "Move my visit", note: "Called at 8:05 a.m." },
        approve: { title: "Call back done", who: "Pooja · Front desk" },
      },
      ring: {
        label: "Reads your facts",
        heading: "Answers from your own facts. Nothing else.",
        sources: [
          { icon: "clock", label: "Opening hours" },
          { icon: "rupee", label: "Price list" },
          { icon: "book", label: "FAQ" },
          { icon: "document", label: "Services" },
          { icon: "pin", label: "Address" },
          { icon: "database", label: "Your diary" },
          { icon: "users", label: "Who does what" },
          { icon: "shield", label: "Your rules" },
        ],
        now: { title: "Diary · this week", detail: "Checked before every booking", chips: ["free slots", "your calendar", "your account"] },
        kinds: ["Calendars", "Sheets", "PDFs", "CRM"],
      },
      tools: {
        label: "Tools",
        heading: "Uses tools the way your front desk does. Every step saved.",
        items: [
          { icon: "search", label: "Search facts" },
          { icon: "clock", label: "Find a slot" },
          { icon: "check", label: "Book a visit" },
          { icon: "mail", label: "Confirm it" },
          { icon: "users", label: "Pass to a person" },
          { icon: "pen", label: "Take a message" },
          { icon: "document", label: "Write a note" },
          { icon: "whatsapp", label: "Send to WhatsApp" },
        ],
        calls: [
          'facts.search("open on Sunday")',
          'diary.freeSlots("Friday")',
          'booking.create("Neha", "Fri 18:00")',
          'handoff("front desk", reason: "bill")',
          "call.summary()",
        ],
        models: ["OpenAI", "Gemini"],
      },
    },
    start: {
      heading: [muted("We start with why people call you."), ink("You hear it work before your customers do.")],
      discover: { sub: "Why do people call?", items: ["Bookings", "Opening hours", "Prices", "Directions"] },
      connect: { sub: "Your number and your facts", icons: ["call", "book", "clock"], caption: "Calls forwarded from your number" },
      readout: {
        sub: "What callers really ask",
        rows: [
          { label: "Reasons you listed", value: "6" },
          { label: "Reasons callers give", value: "14" },
        ],
      },
      trial: {
        sub: "Your team calls it first",
        checks: ["Sunday hours", "Book Friday, 6 p.m.", "Bill question → a person", "Unknown question → takes a message"],
      },
      live: {
        sub: "Three switches, one at a time",
        switches: [
          { title: "Only after hours", note: "Your team takes day calls" },
          { title: "When the line is busy", note: "No caller is left ringing" },
          { title: "Every call", note: "Hard ones still go to a person" },
        ],
      },
    },
    changes: {
      heading: [muted("What changes"), ink("when every call gets an answer.")],
      items: [
        {
          who: "Callers",
          title: "No call rings out",
          before: "A call after closing time goes to voicemail, or nowhere.",
          after: "A friendly voice picks up and helps, day or night.",
        },
        {
          who: "Your team",
          title: "No more repeat answers",
          before: "The same hours, prices and directions, said again and again.",
          after: "They spend their time on the callers who need a person.",
        },
        {
          who: "Owners",
          title: "Every call is written down",
          before: "Bookings and call-back requests get lost on scraps of paper.",
          after: "A short note of every call lands on your WhatsApp.",
        },
      ],
    },
    safety: [
      {
        icon: "book",
        title: "Answers only from your facts",
        body: "It never makes up a price or a promise. When it is not sure, it takes a message for your team.",
      },
      {
        icon: "users",
        title: "A person is one step away",
        body: "Callers can ask for a person at any time, and it passes the call on with a note.",
      },
      {
        icon: "lock",
        title: "Call notes stay private",
        body: "Summaries and transcripts are saved in accounts you own. Only people you choose can read them.",
      },
    ],
    promise: {
      text: "It answers from your facts, or it passes the call to a person. It never makes up a price or a promise.",
      note: "Built into every Voice OS",
    },
    cta: {
      heading: [ink("Ready to answer every call,"), muted("even after closing time?")],
      lede: "We start with why people call you and one phone number. You own the code, the accounts and every call note.",
    },
  },
  detail: {
    problem: [
      { icon: "call", label: "Rings out" },
      { icon: "repeat", label: "Same question, again" },
      { icon: "document", label: "Nothing written down" },
    ],
    how: [
      { icon: "call", title: "A customer calls", body: "The number they already know, at any hour." },
      { icon: "mic", title: "It listens", body: "In Hindi, English or another language you choose." },
      { icon: "book", title: "It answers from your facts", body: "Hours, prices and services. When unsure, it says so." },
      { icon: "clock", title: "It books the visit", body: "Finds a free slot in your diary and confirms it." },
      { icon: "whatsapp", title: "You get a note", body: "A summary and the transcript, on WhatsApp or email." },
    ],
    flow: {
      lede: "Calls come in on your number. Voice OS answers from your facts. Your diary, your team and your notes stay in step.",
      inputs: [
        { icon: "call", label: "Calls to your number" },
        { icon: "clock", label: "After-hours calls" },
        { icon: "book", label: "Your hours and prices" },
        { icon: "document", label: "Your booking rules" },
      ],
      outputs: [
        { icon: "clock", label: "Visits in your diary" },
        { icon: "users", label: "Calls passed to a person" },
        { icon: "whatsapp", label: "Call notes on WhatsApp" },
        { icon: "database", label: "Notes in your CRM" },
      ],
    },
    report: {
      heading: [muted("Every call,"), ink("written down for you.")],
      lede: "Who called, why, and what was booked. The calls that need you sit at the top.",
      title: "Call log",
      period: "Monday · sample clinic",
      stats: [
        { label: "Calls", value: "36", note: "Day and night" },
        { label: "Handled by Voice OS", value: "33", note: "Answered or booked" },
        { label: "Call back", value: "3", note: "With a note of each" },
      ],
      bars: {
        label: "Why people called",
        items: [
          { label: "Book a visit", value: 14, text: "14" },
          { label: "Prices", value: 9, text: "9" },
          { label: "Timings", value: 7, text: "7" },
          { label: "Bills", value: 4, text: "4" },
        ],
      },
      next: { label: "Call back today", items: ["Vikram · price for braces", "Rohit · a question about a bill", "Unknown number · open on Sunday?"] },
    },
    industries: [
      { id: "healthcare", body: "Book visits and answer timings and fees. Anything medical goes to your staff." },
      { id: "real-estate", body: "Pick up every call from a listing, even at night, and book the site visit." },
      { id: "education", body: "Answer admission and fee calls in the parent's language." },
      { id: "support", body: "Answer the common calls so your team can take the hard ones." },
    ],
    handover: {
      tree: [
        { name: "knowledge/", description: "Your hours, prices and services, in plain files" },
        { name: "prompts/", description: "How it speaks, and when it passes a call on" },
        { name: "booking/", description: "Your diary link and booking rules" },
        { name: "call-notes/", description: "Summaries and transcripts, if you keep them" },
        { name: "runbook.md", description: "How to change an answer or a rule" },
        { name: "credentials", description: "Phone line and AI keys, in your name" },
      ],
      accounts: ["Your phone number and call provider", "Your calendar and CRM links", "Your AI model keys"],
    },
  },
} as const satisfies ProductPage;
