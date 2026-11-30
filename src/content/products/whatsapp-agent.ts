import type { ProductPage } from "./detail-types";
import { commonFaq } from "./shared";
import { accent, ink, muted } from "./story-shared";

export const whatsappAgent = {
  kind: "product",
  slug: "whatsapp-agent",
  name: "Chat OS",
  descriptor: "WhatsApp orders and invoices",
  icon: "whatsapp",
  short: "Takes orders on WhatsApp: checks stock, sends quotes and raises GST invoices.",
  meta: {
    title: "Chat OS: WhatsApp orders, stock and invoices",
    description:
      "Chat OS joins WhatsApp to your stock, price lists and billing. A dealer asks in the chat; it checks stock, sends a quote, books the order and raises the GST invoice.",
  },
  hero: {
    eyebrow: "Product",
    heading: "Your sales, stock and invoices,",
    accent: "run on WhatsApp.",
    lede: "Your dealers and customers already order on WhatsApp. Chat OS checks your stock, sends the quote, books the order and raises the GST invoice, right in the chat. Your team sees it all in one place.",
  },
  screen: "whatsapp",
  problem: {
    heading: "Sound familiar?",
    lede: "Orders already come in on WhatsApp. The work behind each chat is still done by hand.",
    items: [
      {
        title: "Orders get lost in chats",
        body: "An order sits in one person's phone, under fifty other messages. Nobody sees it until the dealer calls to ask.",
      },
      {
        title: "Stock is checked by phone",
        body: "To answer \"is it in stock?\", someone calls the warehouse and waits. The dealer waits too.",
      },
      {
        title: "Quotes and invoices typed by hand",
        body: "Each quote is typed from the price list, then typed again as an invoice. Mistakes creep in.",
      },
    ],
  },
  plain: {
    heading: "In plain words",
    body: "A bot that only chats is easy to get now. Chat OS is different: it is joined to your stock, your price lists and your billing. When a dealer asks on WhatsApp, it checks real stock, quotes their rate, books the order and raises the invoice. If something needs a person, it hands the chat to your team.",
    points: [
      "Checks your real stock before it answers",
      "Quotes from each dealer's own price list",
      "Books the order and raises the GST invoice",
      "Your team sees every chat, quote and order in one place",
      "Hands the chat to a person when one is needed",
    ],
  },
  ships: {
    heading: "What you get",
    lede: "We connect Chat OS for you to the records you already keep: Tally, your billing software or a spreadsheet. It runs on the official WhatsApp Cloud API, in accounts you own.",
    items: [
      { icon: "database", title: "Live stock check", body: "Checks your real stock before it says yes." },
      { icon: "rupee", title: "Quotes at their rate", body: "Each dealer gets a quote from their own price list, as a PDF in the chat." },
      { icon: "cart", title: "Orders taken in the chat", body: "The dealer says yes, and the order is booked. Nobody types it again." },
      { icon: "document", title: "GST invoice raised", body: "The invoice is made in your billing and sent on WhatsApp." },
      { icon: "chart", title: "One board for your team", body: "Every chat, quote, order and invoice in one place." },
      { icon: "users", title: "A person when needed", body: "Special rates, big orders and complaints go to your team with the full chat." },
    ],
  },
  steps: {
    heading: "How we set it up",
    items: [
      { when: "Step 1", title: "Show us how you sell", body: "We sit with your team and see how orders, price lists and invoices work today." },
      {
        when: "Step 2",
        title: "We connect your records",
        body: "We join Chat OS to your stock, price lists and billing, and put your number on the official WhatsApp Cloud API.",
      },
      { when: "Step 3", title: "Test with your team", body: "Your team sends sample orders and checks every quote and invoice before dealers see one." },
      { when: "Step 4", title: "Go live and improve", body: "It starts taking orders. We review real chats and make it better." },
    ],
  },
  worksWith: ["WhatsApp Cloud API", "OpenAI", "Gemini", "Your Tally or billing software", "Your spreadsheets"],
  proof: ["whatsapp-assistant"],
  faq: [
    {
      q: "Is this just a WhatsApp chatbot?",
      a: "No. A bot that only chats is easy to get now. Chat OS is joined to your stock, price lists and billing, so it can check stock, send a quote, book the order and raise the invoice, not just reply.",
    },
    {
      q: "Can you connect it to Tally or our billing software?",
      a: "That is the main job of the setup. We connect Chat OS to the records you already keep, such as Tally, other billing software or a spreadsheet. On the first call we look at your setup and tell you plainly how we would join them.",
    },
    {
      q: "Does each dealer get their own rate?",
      a: "Yes. It reads the price list set for that dealer or customer, so every quote uses their rate. It never makes up a discount.",
    },
    {
      q: "What if a dealer asks for something unusual?",
      a: "A special rate, a big order or a complaint goes to a person on your team, with the full chat attached. They reply from the same place.",
    },
    {
      q: "What if it gets something wrong?",
      a: "It only uses your records and says when it is not sure. Every chat, quote and invoice is saved. At the start your team checks every quote before it is sent.",
    },
    {
      q: "Do we need the WhatsApp Business API?",
      a: "Yes. Chat OS runs on the official WhatsApp Cloud API from Meta, on a number and an account that you own. We help you set it up.",
    },
    commonFaq.cost,
    commonFaq.ownership,
  ],
  related: ["business-os", "lead-desk", "ai-agents"],
  // Example values in the story are sample data for a made-up electrical distributor.
  story: {
    hero: {
      eyebrow: "Chats become orders",
      heading: [
        ink("Chat OS,"),
        muted("WhatsApp joined to your stock and billing."),
        accent("Stock, quotes, orders and invoices, in the chat."),
      ],
    },
    workspace: {
      nav: [
        { icon: "chat", label: "Chats" },
        { icon: "document", label: "Quotes" },
        { icon: "cart", label: "Orders" },
        { icon: "rupee", label: "Invoices" },
        { icon: "users", label: "Needs a person" },
      ],
      title: "Today's orders",
      sub: "Chat OS does the paperwork. You step in when it asks.",
      stats: [
        { label: "Chats today", value: "36" },
        { label: "Orders booked", value: "14" },
        { label: "Waiting for you", value: "3" },
      ],
      list: {
        label: "Chats",
        meta: "Newest first",
        rows: [
          {
            who: "SE",
            title: "Sharma Electricals · 40 LED panels",
            note: "Asks for a rate below their price list",
            tag: { label: "Needs you", tone: "brand" },
            action: "Approve",
          },
          {
            who: "GT",
            title: "Gupta Traders · 200 m of 1.5 mm wire",
            note: "In stock · quote Q-218 sent",
            tag: { label: "Quoted", tone: "line" },
            action: "View quote",
          },
          {
            who: "KE",
            title: "Kapoor Enterprises · said yes to Q-214",
            note: "Order SO-311 booked",
            tag: { label: "Ordered", tone: "ink" },
            action: "Open order",
          },
          {
            who: "MD",
            title: "Mehta Distributors · invoice for SO-309",
            note: "INV-0907 · GST added · sent",
            tag: { label: "Invoiced", tone: "line" },
            action: "View invoice",
          },
          {
            who: "AB",
            title: "Arora Builders · a damaged box",
            note: "Complaint · needs a person",
            tag: { label: "Needs you", tone: "brand" },
            action: "Reply",
          },
        ],
      },
      panels: [
        {
          kind: "chat",
          label: "Chat with Gupta Traders",
          messages: [
            { from: "them", text: "Do you have 200 m of 1.5 mm wire?" },
            { from: "us", text: "Yes, it is in stock. Quote Q-218 at your rate is attached." },
            { from: "them", text: "OK, book it." },
          ],
        },
        {
          kind: "status",
          label: "Paperwork",
          items: [
            { title: "INV-0907", note: "Mehta Distributors", status: "Sent", tone: "ink" },
            { title: "INV-0908", note: "Kapoor Enterprises · on dispatch", status: "Draft", tone: "line" },
            { title: "Special rate", note: "Sharma Electricals", status: "Waiting for your OK", tone: "brand" },
          ],
        },
      ],
      toast: "Rate approved. Quote sent to Sharma Electricals",
    },
    origin: "Grew from a WhatsApp assistant we built for The Sixty One · Dubai",
    think: {
      heading: [
        muted("Think of your best sales clerk. They know the stock, every dealer's rate, and when to call the boss."),
        ink("Chat OS is that clerk, on your WhatsApp number."),
      ],
      aside: "It checks before it answers, writes the paperwork, and never makes up a rate.",
      label: "Checks · Quotes · Books · Bills",
      rows: [
        [
          { icon: "chat", label: "Dealer asks", value: "200 m of 1.5 mm wire?" },
          { icon: "database", label: "Stock", value: "650 m in the warehouse" },
          { icon: "rupee", label: "Their rate", value: "From their own price list" },
          { icon: "document", label: "Quote", value: "Q-218 · PDF sent", lit: true },
          { icon: "cart", label: "Order", value: "SO-312 booked" },
          { icon: "document", label: "Invoice", value: "INV-0910 · GST added", lit: true },
          { icon: "truck", label: "Dispatch", value: "Tomorrow morning" },
        ],
        [
          { icon: "phone", label: "Dealer", value: "Gupta Traders · Jaipur" },
          { icon: "users", label: "Hand-off", value: "Special rate → Neha, sales", lit: true },
          { icon: "eye", label: "Not sure", value: "Asked a person first" },
          { icon: "star", label: "Most asked", value: "Stock of LED panels" },
          { icon: "repeat", label: "Corrected", value: "A box holds 4 panels, not 6" },
          { icon: "check", label: "Saved", value: "Every chat, quote and invoice" },
          { icon: "plug", label: "Connected to", value: "Your billing software" },
        ],
      ],
    },
    parts: {
      eyebrow: "What is inside",
      heading: [ink("Five parts."), muted("Each one sits on top of the last.")],
      items: [
        { title: "Your number", body: "The official WhatsApp line your dealers already use.", art: "chat" },
        { title: "Your records", body: "Stock, price lists and billing, from Tally, other software or a spreadsheet.", art: "docs" },
        { title: "Chat memory", body: "Every chat, quote and order saved, so nothing is lost.", art: "rows" },
        { title: "Quote, order, invoice", body: "Each step follows the last, the way your team already works.", art: "flow" },
        { title: "Getting better", body: "Your team corrects it once, and the next quote is right.", art: "curve" },
      ],
      statement: [
        muted("A chatbot only replies."),
        ink("Chat OS checks your stock, quotes the right rate, books the order and raises the invoice."),
      ],
    },
    sees: { heading: [muted("In plain words:"), ink("WhatsApp that does the paperwork.")] },
    blocks: {
      heading: [ink("Six building blocks,"), muted("one Chat OS.")],
      lede: "Every Chat OS is made from the same six pieces, joined to your stock, your price lists and your billing.",
      visuals: [
        { kind: "chat", ask: "Do you have 200 m of 1.5 mm wire?", reply: "Yes, it is in stock. Shall I send a quote at your rate?" },
        { kind: "scan", source: "Gupta Traders · price list", fields: ["Item", "Quantity", "Their rate", "GST"] },
        { kind: "track", stages: ["Quote sent", "Dealer says yes", "Order booked"] },
        { kind: "notice", icon: "document", title: "INV-0910 · Gupta Traders", note: "GST added · sent on WhatsApp", status: "Sent" },
        { kind: "flow", from: ["Chats", "Quotes", "Orders", "Invoices"], to: ["One board"] },
        { kind: "guard", allow: ["Rate from their price list", "Stock from your records"], block: "A discount nobody approved" },
      ],
    },
    watch: {
      heading: [muted("Five things you can"), ink("watch it do.")],
      chart: {
        label: "Gets better",
        heading: "Every correction makes the next quote better.",
        axis: "Quotes your team approved, first try · 8 weeks",
        step: "Week",
        scale: ["50%", "75%", "100%"],
        points: [6, 18, 27, 34, 49, 58, 68, 77],
        notes: [
          { tag: "Week 2", text: "A box holds 4 panels, not 6." },
          { tag: "Week 5", text: "Send orders over 100 boxes to sales." },
          { tag: "Week 7", text: "Never quote below the dealer's price list." },
        ],
      },
      flow: {
        label: "Hand-off",
        heading: "Routine orders go through. Unusual ones go to a person.",
        nodes: [
          { icon: "whatsapp", title: "Message in", note: "9:10 p.m." },
          { icon: "spark", title: "Chat OS", note: "Reads the order" },
          { icon: "database", title: "Your records", note: "Stock and rates" },
          { icon: "users", title: "Person check", note: "Only when needed" },
          { icon: "check", title: "Quote sent", note: "In the same chat" },
        ],
        status: ["Stock checked", "1 special rate waiting for you", "Every chat saved"],
      },
      board: {
        label: "Order board",
        heading: "Chats, quotes, orders and invoices. One board.",
        columns: [
          { title: "Asked", cards: [{ title: "200 m of wire?", note: "Gupta Traders" }] },
          { title: "Quoted", cards: [{ title: "Q-218", note: "At their rate" }] },
          { title: "Ordered", cards: [{ title: "SO-311", note: "Kapoor Enterprises" }] },
          { title: "Invoiced", cards: [{ title: "INV-0907", note: "GST added" }] },
        ],
        moving: { title: "40 LED panels, special rate", note: "Sharma Electricals" },
        approve: { title: "Rate approved", who: "Neha · Sales" },
      },
      ring: {
        label: "Reads your records",
        heading: "Answers from your own records. Nothing else.",
        sources: [
          { icon: "database", label: "Stock" },
          { icon: "rupee", label: "Dealer price lists" },
          { icon: "document", label: "Billing software" },
          { icon: "book", label: "Tally" },
          { icon: "cart", label: "Catalogue" },
          { icon: "users", label: "Dealer list" },
          { icon: "truck", label: "Dispatch dates" },
          { icon: "shield", label: "Your rules" },
        ],
        now: { title: "Dealer rates.xlsx", detail: "Read-only · updated this morning", chips: ["read-only", "48 dealers", "your account"] },
        kinds: ["Tally", "Billing software", "Sheets", "PDFs"],
      },
      tools: {
        label: "Tools",
        heading: "Uses your records the way your team does. Every step saved.",
        items: [
          { icon: "search", label: "Find item" },
          { icon: "database", label: "Check stock" },
          { icon: "rupee", label: "Dealer rate" },
          { icon: "document", label: "Make quote" },
          { icon: "cart", label: "Book order" },
          { icon: "pen", label: "Raise invoice" },
          { icon: "users", label: "Call a person" },
          { icon: "check", label: "Save chat" },
        ],
        calls: [
          'stock.check("WIRE-1.5")',
          'rates.get("Gupta Traders", "WIRE-1.5")',
          'quote.send(200, "m")',
          'order.book("Q-218")',
          'invoice.raise("SO-312", gst: true)',
        ],
        models: ["OpenAI", "Gemini"],
      },
    },
    start: {
      heading: [muted("We start with how you sell today."), ink("You see it work before your dealers do.")],
      discover: { sub: "What do dealers ask most?", items: ["Stock", "Rates", "Quotes", "Invoices"] },
      connect: { sub: "Your number and your records", icons: ["whatsapp", "database", "rupee"], caption: "Official WhatsApp Cloud API" },
      readout: {
        sub: "What dealers really ask",
        rows: [
          { label: "Questions you listed", value: "12" },
          { label: "Questions dealers ask", value: "31" },
        ],
      },
      trial: {
        sub: "Your team orders from it first",
        checks: ["Stock of 1.5 mm wire", "Quote at a dealer's rate", "Order → invoice", "Special rate → a person"],
      },
      live: {
        sub: "Three switches, one at a time",
        switches: [
          { title: "Team checks every quote", note: "Before it is sent" },
          { title: "Team checks big orders", note: "Routine ones go straight out" },
          { title: "Routine orders on its own", note: "Unusual ones still go to a person" },
        ],
      },
    },
    changes: {
      heading: [muted("What changes"), ink("when WhatsApp does the paperwork.")],
      items: [
        {
          who: "Dealers",
          title: "No waiting for a rate",
          before: "They ask for stock and a rate, then wait for someone to call back.",
          after: "They get stock and a quote at their rate, in the same chat.",
        },
        {
          who: "Your team",
          title: "No more typing twice",
          before: "Every quote is typed from the price list, then typed again as an invoice.",
          after: "Quotes and invoices are made for them. They check the unusual ones.",
        },
        {
          who: "Owners",
          title: "Every order in one place",
          before: "Orders hide in different phones, and nobody knows what was promised.",
          after: "Every chat, quote, order and invoice sits on one board.",
        },
      ],
    },
    safety: [
      {
        icon: "book",
        title: "Uses only your records",
        body: "It never makes up a rate, a stock count or a promise. When it is not sure, it asks a person.",
      },
      {
        icon: "document",
        title: "Every step is saved",
        body: "Read any chat, quote or invoice, word for word, and correct it in one place.",
      },
      {
        icon: "shield",
        title: "You choose what it can do",
        body: "Start with your team checking every quote. Let it do more only when you are happy.",
      },
    ],
    promise: {
      text: "It quotes from your records, or it asks a person. It never makes up a rate or a promise.",
      note: "Built into every Chat OS",
    },
    cta: {
      heading: [ink("Ready to take orders on WhatsApp"), muted("without typing them twice?")],
      lede: "We start with how you sell today and one number. You own the code, the accounts and every record.",
    },
  },
  detail: {
    problem: [
      { icon: "chat", label: "Order lost in a chat" },
      { icon: "phone", label: "Stock checked by phone" },
      { icon: "pen", label: "Typed twice by hand" },
    ],
    how: [
      { icon: "whatsapp", title: "A dealer asks", body: "On your own WhatsApp number, at any hour." },
      { icon: "database", title: "It checks stock", body: "From your real records, not a guess." },
      { icon: "document", title: "It sends the quote", body: "At that dealer's own rate, as a PDF in the chat." },
      { icon: "cart", title: "It books the order", body: "Then raises the GST invoice in your billing." },
      { icon: "users", title: "Your team sees it all", body: "Every chat, quote and order on one board. Unusual ones come to a person." },
    ],
    flow: {
      lede: "Orders come in on WhatsApp. Chat OS checks your records and does the paperwork. Your team sees everything and gets the chats that need a person.",
      inputs: [
        { icon: "whatsapp", label: "Dealer and customer chats" },
        { icon: "database", label: "Your stock" },
        { icon: "rupee", label: "Dealer price lists" },
        { icon: "document", label: "Tally or your billing software" },
      ],
      outputs: [
        { icon: "document", label: "Quotes in the chat" },
        { icon: "cart", label: "Orders booked" },
        { icon: "rupee", label: "GST invoices" },
        { icon: "users", label: "Hand-offs to your team" },
      ],
    },
    report: {
      heading: [muted("What dealers ordered,"), ink("and which chats needed you.")],
      lede: "A simple daily report: chats, quotes, orders and what is waiting for you.",
      title: "Daily order report",
      period: "Tuesday · sample business",
      stats: [
        { label: "Chats", value: "36", note: "Dealers and customers" },
        { label: "Quotes sent", value: "21", note: "At each dealer's rate" },
        { label: "Passed to your team", value: "3", note: "Chat attached" },
      ],
      bars: {
        label: "What dealers asked",
        items: [
          { label: "Stock", value: 14, text: "14" },
          { label: "Rates and quotes", value: 11, text: "11" },
          { label: "Order status", value: 7, text: "7" },
          { label: "Invoice copies", value: 4, text: "4" },
        ],
      },
      next: {
        label: "Waiting for you",
        items: ["Sharma Electricals · special rate on 40 panels", "Arora Builders · a damaged box", "Verma & Sons · a new dealer account"],
      },
    },
    industries: [
      { id: "manufacturing", body: "Dealers check stock, get a quote and place an order on WhatsApp, and the GST invoice is raised for you." },
      { id: "exports", body: "Traders get quotes and orders done in the chat their buyers already use." },
      { id: "sales", body: "Quotes go out from the chat at the right rate, without someone typing them." },
      { id: "operations", body: "Orders and invoices land on one board, not in ten different phones." },
    ],
    handover: {
      tree: [
        { name: "records/", description: "How we join your stock, rates and billing" },
        { name: "prompts/", description: "How it talks, and when it calls a person" },
        { name: "templates/", description: "Quote and message templates" },
        { name: "chats/", description: "Every chat, quote and order, saved for review" },
        { name: "runbook.md", description: "How to change a rule or add a product" },
        { name: "credentials", description: "WhatsApp, AI and billing keys, in your name" },
      ],
      accounts: ["Your WhatsApp Business account with Meta", "Your AI model keys", "Your code and hosting"],
    },
  },
} as const satisfies ProductPage;
