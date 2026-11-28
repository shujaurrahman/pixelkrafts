import type { ProductPage } from "./detail-types";
import { commonFaq } from "./shared";
import { accent, ink, muted } from "./story-shared";

export const leadDesk = {
  kind: "product",
  slug: "lead-desk",
  name: "Lead OS",
  descriptor: "AI lead inbox",
  icon: "inbox",
  short: "Every enquiry from email, chat and calls in one list, typed in by AI.",
  meta: {
    title: "Lead OS: AI lead inbox and lead management CRM",
    description:
      "Lead OS is an AI lead inbox. AI reads every email, chat and voice message and fills in the lead for you, so your sales team never loses an enquiry.",
  },
  hero: {
    eyebrow: "Product",
    heading: "Never lose a lead again.",
    accent: "AI does the typing.",
    lede: "Enquiries arrive by email, chat and voice notes. Lead OS reads each one, fills in the details and puts it in one list, so your sales team just follows up.",
  },
  screen: "leads",
  problem: {
    heading: "Sound familiar?",
    items: [
      {
        title: "Leads hide in inboxes",
        body: "An enquiry sits in someone's email or WhatsApp and nobody else knows it exists.",
      },
      {
        title: "Hours of copy and paste",
        body: "Your team retypes names, numbers and needs into a spreadsheet, and mistakes creep in.",
      },
      {
        title: "Nobody follows up",
        body: "Without a reminder, a hot lead goes cold in two days, and you never find out why.",
      },
    ],
  },
  plain: {
    heading: "In plain words",
    body: "Imagine every message from a possible customer landing in one tidy notebook, with their name, phone and what they want already written down. Lead OS is that notebook, and AI does the writing.",
    points: [
      "Reads emails, chats and voice messages",
      "Fills in name, contact, product and budget",
      "Shows every lead in one shared list",
      "Reminds the right person to follow up",
    ],
  },
  numbers: [
    { value: "3", label: "brands working from one CRM", icon: "building" },
    { value: "3", label: "ways leads arrive: email, chat, voice", icon: "inbox" },
    { value: "2", label: "AI providers, so it keeps working", icon: "repeat" },
  ],
  ships: {
    heading: "What you get",
    items: [
      { icon: "spark", title: "AI lead entry", body: "A model reads each message and fills in the lead record." },
      { icon: "inbox", title: "One list for all", body: "Email, website forms, chat and voice notes land in one place." },
      { icon: "users", title: "Owners and stages", body: "Each lead has a person and a stage, from new to won." },
      { icon: "clock", title: "Follow-up reminders", body: "Nobody has to remember. The system nudges them." },
      { icon: "building", title: "Many brands, one desk", body: "Run several brands or branches from the same system." },
      { icon: "repeat", title: "Backup AI", body: "If one AI provider fails, another takes over automatically." },
    ],
  },
  steps: {
    heading: "How we set it up",
    items: [
      { when: "Step 1", title: "Map where leads come from", body: "Email, website, WhatsApp, calls: we list every door." },
      { when: "Step 2", title: "Connect each channel", body: "Messages start flowing into Lead OS automatically." },
      { when: "Step 3", title: "Check the AI on real leads", body: "Your team confirms the details are filled in correctly." },
      { when: "Step 4", title: "Go live", body: "Your team works from one list. We keep improving it." },
    ],
  },
  worksWith: ["Email inboxes", "Website forms", "WhatsApp", "Gemini", "Hugging Face", "Next.js"],
  proof: ["enquires-crm"],
  faq: [
    {
      q: "Can it work with the CRM we already have?",
      a: "Often, yes. Lead OS can fill in your existing CRM instead of replacing it, if your CRM can accept data from other tools.",
    },
    {
      q: "What happens if the AI reads a message wrong?",
      a: "Your team can edit any field, and we test the AI on your real enquiries before launch so mistakes are rare.",
    },
    commonFaq.tech,
    commonFaq.cost,
    commonFaq.ownership,
  ],
  related: ["whatsapp-agent", "business-os", "ai-agents"],
  // Example values in the story are sample data for a made-up business.
  story: {
    hero: {
      eyebrow: "Messages become leads",
      heading: [ink("Lead OS,"), muted("the AI lead inbox."), accent("Every enquiry in one list. AI does the typing.")],
    },
    workspace: {
      nav: [
        { icon: "inbox", label: "All leads" },
        { icon: "users", label: "My leads" },
        { icon: "clock", label: "Follow-ups" },
        { icon: "building", label: "Brands" },
        { icon: "chart", label: "Reports" },
      ],
      title: "New leads",
      sub: "AI filled in the details. Your team follows up.",
      stats: [
        { label: "New today", value: "14" },
        { label: "Follow-ups due", value: "6" },
        { label: "Quotes sent", value: "3" },
      ],
      list: {
        label: "Leads",
        meta: "Newest first",
        rows: [
          {
            who: "AK",
            title: "Ahmed Khan · Nova Interiors",
            note: "Email · wants 40 office chairs",
            tag: { label: "New", tone: "brand" },
            action: "Call",
          },
          {
            who: "RM",
            title: "Riya Mehta",
            note: "Voice note · kitchen tiles, Pune",
            tag: { label: "Contacted", tone: "line" },
            action: "Open",
          },
          {
            who: "KS",
            title: "Karan Shah",
            note: "Web form · price for 12 doors",
            tag: { label: "Quote sent", tone: "ink" },
            action: "Follow up",
          },
          {
            who: "SP",
            title: "Sana Patel",
            note: "WhatsApp · oak flooring sample",
            tag: { label: "New", tone: "brand" },
            action: "Open",
          },
          {
            who: "DV",
            title: "Dev Verma",
            note: "Email · same order as March",
            tag: { label: "Contacted", tone: "line" },
            action: "Open",
          },
        ],
      },
      panels: [
        {
          kind: "bars",
          label: "Where today's leads came from",
          items: [
            { label: "Email", value: 100, text: "6" },
            { label: "WhatsApp", value: 83, text: "5" },
            { label: "Voice notes", value: 33, text: "2" },
            { label: "Web form", value: 17, text: "1" },
          ],
        },
        {
          kind: "status",
          label: "Reminders",
          items: [
            { title: "Call Karan Shah", note: "Quote sent 2 days ago", status: "Today", tone: "brand" },
            { title: "Send Riya a price", note: "Asked on Monday", status: "Tomorrow", tone: "line" },
            { title: "Check in with Dev", note: "Reorder due", status: "Friday", tone: "line" },
          ],
        },
      ],
      toast: "Ahmed moved to Contacted",
    },
    origin: "First built for Eubiq India, SAGA and GLER",
    think: {
      heading: [
        muted("Think of a sharp sales assistant. They read every email, note every name and number, and remind you to call back."),
        ink("Lead OS is that assistant, for your whole team."),
      ],
      aside: "No enquiry waits in a private inbox, and nobody retypes a thing.",
      label: "Reads · Fills in · Reminds",
      rows: [
        [
          { icon: "mail", label: "Email", value: "Need 40 units by June" },
          { icon: "whatsapp", label: "WhatsApp", value: "Price for the black finish?" },
          { icon: "spark", label: "AI filled in", value: "Name, phone, product", lit: true },
          { icon: "phone", label: "Voice note", value: "Call me after 5 p.m." },
          { icon: "rupee", label: "Budget", value: "About ₹1.2 lakh" },
          { icon: "building", label: "Brand", value: "Sent to brand B" },
          { icon: "pin", label: "City", value: "Jaipur" },
        ],
        [
          { icon: "users", label: "Owner", value: "Arjun · Sales" },
          { icon: "clock", label: "Follow up", value: "Tomorrow, 11 a.m.", lit: true },
          { icon: "target", label: "Stage", value: "Quote sent" },
          { icon: "browser", label: "Website form", value: "Showroom visit request" },
          { icon: "repeat", label: "Backup AI", value: "Second AI took over", lit: true },
          { icon: "check", label: "Won", value: "Order confirmed" },
        ],
      ],
    },
    parts: {
      eyebrow: "What is inside",
      heading: [ink("Five parts."), muted("Each one sits on top of the last.")],
      items: [
        { title: "Every door", body: "Email, website forms, WhatsApp and voice notes all flow in.", art: "chat" },
        { title: "AI reading", body: "AI reads each message and fills in the lead for you.", art: "docs" },
        { title: "One list", body: "Every lead in one shared list, with a name and a stage.", art: "rows" },
        { title: "Reminders", body: "The right person gets a nudge before a lead goes cold.", art: "flow" },
        { title: "Backup AI", body: "If one AI service stops, a second one carries on.", art: "graph" },
      ],
      statement: [
        muted("An inbox collects messages."),
        ink("Lead OS turns each one into a lead, gives it an owner, and makes sure someone follows up."),
      ],
    },
    sees: { heading: [muted("In plain words:"), ink("one tidy notebook for every lead.")] },
    blocks: {
      heading: [ink("Six building blocks,"), muted("one Lead OS.")],
      lede: "Every Lead OS is made from the same six pieces, set up for your channels, your team and your brands.",
      visuals: [
        { kind: "scan", source: "Email from Ahmed Khan", fields: ["Name", "Phone", "40 chairs", "Dubai"] },
        { kind: "flow", from: ["Email", "WhatsApp", "Voice note", "Web form"], to: ["One list"] },
        { kind: "track", stages: ["New", "Contacted", "Quote sent"] },
        { kind: "notice", icon: "clock", title: "Call Karan Shah today", note: "Quote sent 2 days ago", status: "Reminder" },
        { kind: "grid", label: "Brands on this desk", items: ["Oakline", "Tilecraft", "Brightlamp"], picked: 1 },
        { kind: "failover", ask: "New email", first: "Gemini", second: "Hugging Face" },
      ],
    },
    watch: {
      heading: [muted("Five things you can"), ink("watch it do.")],
      chart: {
        label: "Gets better",
        heading: "Every fix makes the next lead more accurate.",
        axis: "Lead fields filled in right, first try · 8 weeks",
        step: "Week",
        scale: ["50%", "75%", "100%"],
        points: [10, 22, 36, 44, 55, 66, 73, 81],
        notes: [
          { tag: "Week 2", text: "Budget can be in lakh or rupees." },
          { tag: "Week 4", text: "Showroom visits are a separate stage." },
          { tag: "Week 6", text: "Brand B leads go to Arjun." },
        ],
      },
      flow: {
        label: "Lead entry",
        heading: "A message comes in. A lead comes out.",
        nodes: [
          { icon: "mail", title: "Email in", note: "9:12 a.m." },
          { icon: "spark", title: "AI reads", note: "Name, need, budget" },
          { icon: "database", title: "Lead list", note: "Checks for repeats" },
          { icon: "users", title: "Owner check", note: "Confirms the details" },
          { icon: "clock", title: "Reminder set", note: "Follow up tomorrow" },
        ],
        status: ["Lead filled in by AI", "Owner: Arjun", "Reminder set for 11 a.m."],
      },
      board: {
        label: "Pipeline",
        heading: "Every lead moves forward. None get lost.",
        columns: [
          { title: "New", cards: [{ title: "Showroom visit", note: "Website form" }] },
          { title: "Contacted", cards: [{ title: "40 units by June", note: "Email" }] },
          { title: "Quote sent", cards: [{ title: "Black finish price", note: "WhatsApp" }] },
          { title: "Won", cards: [{ title: "Office fit-out", note: "Order confirmed" }] },
        ],
        moving: { title: "Call after 5 p.m.", note: "Voice note" },
        approve: { title: "Quote approved", who: "Arjun · Sales" },
      },
      ring: {
        label: "Every door",
        heading: "Leads arrive everywhere. They land in one place.",
        sources: [
          { icon: "mail", label: "Email" },
          { icon: "browser", label: "Website form" },
          { icon: "whatsapp", label: "WhatsApp" },
          { icon: "phone", label: "Voice notes" },
          { icon: "chat", label: "Chat" },
          { icon: "building", label: "Brand A" },
          { icon: "building", label: "Brand B" },
          { icon: "pen", label: "Typed by hand" },
        ],
        now: { title: "sales@ inbox", detail: "New emails every few minutes", chips: ["read-only", "3 brands", "your account"] },
        kinds: ["Email", "Forms", "WhatsApp", "Voice"],
      },
      tools: {
        label: "Tools",
        heading: "Does the typing your team used to do. Every step saved.",
        items: [
          { icon: "spark", label: "Read message" },
          { icon: "document", label: "Fill in lead" },
          { icon: "search", label: "Find repeats" },
          { icon: "users", label: "Pick owner" },
          { icon: "clock", label: "Set reminder" },
          { icon: "target", label: "Move stage" },
          { icon: "repeat", label: "Switch AI" },
          { icon: "chart", label: "Weekly report" },
        ],
        calls: [
          'mail.read("sales@")',
          "lead.fill(name, phone, need)",
          'leads.findRepeat("+91 98…")',
          'assign("Arjun")',
          'remind(tomorrow, "11:00")',
        ],
        models: ["Gemini", "Hugging Face"],
      },
    },
    start: {
      heading: [muted("We start with one inbox."), ink("Then we add every other door.")],
      discover: { sub: "Where do leads come from?", items: ["Email", "Website form", "WhatsApp", "Calls"] },
      connect: { sub: "One channel at a time", icons: ["mail", "browser", "whatsapp"], caption: "Messages flow in on their own" },
      readout: {
        sub: "What was slipping through",
        rows: [
          { label: "Leads you thought you had", value: "40 a week" },
          { label: "Leads that really came in", value: "57 a week" },
        ],
      },
      trial: {
        sub: "Checked on your real enquiries",
        checks: ["Name and phone right", "Budget read correctly", "Repeat lead caught", "Right owner picked"],
      },
      live: {
        sub: "Three switches, one at a time",
        switches: [
          { title: "Team checks every lead", note: "AI fills, people confirm" },
          { title: "Team checks unclear ones", note: "Clear leads go straight in" },
          { title: "Reminders on", note: "Nobody forgets to call back" },
        ],
      },
    },
    changes: {
      heading: [muted("What changes"), ink("when no lead slips away.")],
      items: [
        {
          who: "Sales teams",
          title: "No more retyping",
          before: "Names and numbers copied from emails into a sheet, with mistakes.",
          after: "AI fills in the lead. They just pick up the phone.",
        },
        {
          who: "Managers",
          title: "One list, not ten inboxes",
          before: "Enquiries hide in someone's email or phone.",
          after: "Every lead, its owner and its stage, in one place.",
        },
        {
          who: "Customers",
          title: "Someone always calls back",
          before: "A hot lead goes cold because nobody remembered.",
          after: "A reminder tells the right person when to follow up.",
        },
      ],
    },
    safety: [
      {
        icon: "lock",
        title: "Each person sees their leads",
        body: "Owners and roles decide who sees what, brand by brand.",
      },
      {
        icon: "pen",
        title: "Your team has the last word",
        body: "Any field the AI filled in can be checked and changed.",
      },
      {
        icon: "repeat",
        title: "Keeps working",
        body: "If one AI service is down, a second one reads the messages.",
      },
    ],
    promise: {
      text: "Every enquiry lands in one list with a person's name on it. Nothing waits in a private inbox.",
      note: "Built into every Lead OS",
    },
    cta: {
      heading: [ink("Ready to stop"), muted("losing leads?")],
      lede: "We start with your busiest inbox. You own the code, the accounts and every lead.",
    },
  },
  detail: {
    problem: [
      { icon: "inbox", label: "Lost in inboxes" },
      { icon: "pen", label: "Typed in by hand" },
      { icon: "clock", label: "Never followed up" },
    ],
    how: [
      { icon: "mail", title: "An enquiry arrives", body: "By email, website form, chat or voice note." },
      { icon: "spark", title: "AI reads it", body: "Name, phone, company and what they want, filled in." },
      { icon: "users", title: "It gets an owner", body: "And a stage, from new to won." },
      { icon: "clock", title: "Reminders follow up", body: "Nobody has to remember. The system nudges them." },
      { icon: "chart", title: "You see the pipeline", body: "Every lead and every brand, in one list." },
    ],
    flow: {
      lede: "Enquiries come in from every door. Lead OS types them in. Your sales team follows up from one list.",
      inputs: [
        { icon: "mail", label: "Email inboxes" },
        { icon: "browser", label: "Website forms" },
        { icon: "whatsapp", label: "WhatsApp chats" },
        { icon: "mic", label: "Voice notes" },
      ],
      outputs: [
        { icon: "inbox", label: "One lead list" },
        { icon: "users", label: "An owner for each lead" },
        { icon: "clock", label: "Follow-up reminders" },
        { icon: "database", label: "Your CRM, filled in" },
      ],
    },
    report: {
      heading: [muted("Your pipeline,"), ink("on one screen.")],
      lede: "Where leads came from, who owns them and what is due today.",
      title: "Lead pipeline",
      period: "This week · sample business",
      stats: [
        { label: "New leads", value: "58", note: "Typed in by AI" },
        { label: "Follow-ups due", value: "6", note: "Today" },
        { label: "Quotes sent", value: "11", note: "This week" },
      ],
      bars: {
        label: "Where leads came from",
        items: [
          { label: "Email", value: 22, text: "22" },
          { label: "Website forms", value: 17, text: "17" },
          { label: "WhatsApp", value: 13, text: "13" },
          { label: "Voice notes", value: 6, text: "6" },
        ],
      },
      next: { label: "Due today", items: ["Call Karan Shah", "Send Riya a price", "Check in with Dev"] },
    },
    industries: [
      { id: "real-estate", body: "Site-visit enquiries from every portal and form, in one list." },
      { id: "manufacturing", body: "Dealer and bulk enquiries typed in and given an owner." },
      { id: "education", body: "Admission enquiries from forms, calls and chats, followed up on time." },
      { id: "sales", body: "Every lead with an owner and a next step, so none goes cold." },
    ],
    handover: {
      tree: [
        { name: "app/", description: "The lead list and admin, as source code" },
        { name: "channels/", description: "Which inbox and form feeds which brand" },
        { name: "prompts/", description: "How the AI reads a message" },
        { name: "database", description: "Every lead, in your own database" },
        { name: "runbook.md", description: "How to add a channel or a stage" },
        { name: "credentials", description: "Inbox and AI keys, in your name" },
      ],
      accounts: ["Your email and form connections", "Your database and hosting", "Your AI model keys"],
    },
  },
} as const satisfies ProductPage;
