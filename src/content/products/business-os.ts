import type { ProductPage } from "./detail-types";
import { commonFaq } from "./shared";
import { accent, ink, muted } from "./story-shared";

export const businessOs = {
  kind: "product",
  slug: "business-os",
  name: "Business OS",
  descriptor: "Quotes-to-invoices system",
  icon: "layers",
  short: "Quotes, orders, stock, invoices and payments in one system your whole team uses.",
  meta: {
    title: "Business OS: quotes-to-invoices system and ERP with GST",
    description:
      "Business OS is a private quotes-to-invoices system: one catalogue, one ledger, GST invoices, purchase orders and verified payments, from enquiry to paid invoice.",
  },
  hero: {
    eyebrow: "Product",
    heading: "Run your whole business.",
    accent: "From one screen.",
    lede: "Business OS joins your quotes, orders, stock, invoices and payments in one place. No more copying numbers between spreadsheets, apps and WhatsApp.",
  },
  screen: "erp",
  problem: {
    heading: "Sound familiar?",
    items: [
      {
        title: "Ten tools that do not talk",
        body: "Quotes in Word, stock in Excel, invoices in another app. Every number gets typed twice.",
      },
      {
        title: "Nobody knows the real picture",
        body: "How much stock is left? Who has not paid? You find out by calling three people.",
      },
      {
        title: "Mistakes that cost money",
        body: "A wrong price on a quote or a missed invoice goes unnoticed until a customer complains.",
      },
    ],
  },
  plain: {
    heading: "In plain words",
    body: "Picture one big, shared notebook for your business. When a customer asks for a price, you write the quote there. When they say yes, the same page turns into an order, then an invoice, then a payment. Nothing is typed twice, and everyone sees the same page.",
    points: [
      "One list of products and prices for everyone",
      "A quote becomes an order, then an invoice, in one click",
      "GST invoices and vendor purchase orders built in",
      "Online payments checked automatically",
    ],
  },
  numbers: [
    { value: "917", label: "products in one shared catalogue", icon: "database" },
    { value: "1,371", label: "files moved across, with 0 failures", icon: "document" },
    { value: "1", label: "ledger from quote to cash", icon: "rupee" },
  ],
  ships: {
    heading: "What you get",
    items: [
      { icon: "document", title: "Quotes in minutes", body: "Pick products, add a discount, send a clean PDF quote." },
      { icon: "rupee", title: "GST invoices", body: "Invoices with the right tax, made from the order, not retyped." },
      { icon: "truck", title: "Purchase orders", body: "Order from vendors and track what is on the way." },
      { icon: "database", title: "One catalogue", body: "Every product, price and photo in one place for every team." },
      { icon: "shield", title: "Verified payments", body: "Online payments are checked before an order is marked paid." },
      { icon: "lock", title: "Roles and access", body: "Each person sees only what their job needs." },
    ],
  },
  steps: {
    heading: "How we set it up",
    items: [
      { when: "Step 1", title: "Walk us through a sale", body: "From enquiry to payment, we map how work moves today." },
      { when: "Step 2", title: "Move your data in", body: "Products, prices, customers and images come across safely." },
      { when: "Step 3", title: "Train your team", body: "Short sessions for each role, with real orders, not slides." },
      { when: "Step 4", title: "Switch over and improve", body: "Old tools retire one by one as the team settles in." },
    ],
  },
  worksWith: ["Razorpay", "GST invoicing", "Next.js", "PostgreSQL (Supabase)", "Clerk", "Vercel"],
  proof: ["material-matters"],
  faq: [
    {
      q: "Is this an off-the-shelf ERP like Tally or Zoho?",
      a: "No. It is built around how your business already works, so your team does not have to change everything to fit the software.",
    },
    {
      q: "Can you move our old data in?",
      a: "Yes. We move products, prices, customers and files from spreadsheets or old systems, and check them with you before switching over.",
    },
    commonFaq.tech,
    commonFaq.cost,
    commonFaq.ownership,
  ],
  related: ["team-assistant", "lead-desk", "custom-software"],
  // Example values in the story are sample data for a made-up business.
  story: {
    hero: {
      eyebrow: "Quotes become cash",
      heading: [ink("Business OS,"), muted("the quotes-to-invoices system."), accent("Your whole business on one screen.")],
    },
    workspace: {
      nav: [
        { icon: "document", label: "Quotes" },
        { icon: "cart", label: "Orders" },
        { icon: "database", label: "Stock" },
        { icon: "rupee", label: "Invoices" },
        { icon: "truck", label: "Purchases" },
      ],
      title: "Waiting on you",
      sub: "Quotes, orders and payments that need a person.",
      stats: [
        { label: "Open quotes", value: "7" },
        { label: "Orders to pack", value: "4" },
        { label: "Payments to check", value: "2" },
      ],
      list: {
        label: "Needs a person",
        meta: "Oldest first",
        rows: [
          {
            who: "NI",
            title: "Quote Q-1042 · Nova Interiors",
            note: "40 chairs · an 8% discount needs your OK",
            tag: { label: "Needs OK", tone: "brand" },
            action: "Approve",
          },
          {
            who: "RM",
            title: "Order SO-311 · Riya Mehta",
            note: "Paid by UPI · ready to pack",
            tag: { label: "Paid", tone: "ink" },
            action: "Pack",
          },
          {
            who: "KS",
            title: "Invoice INV-588 · Karan Shah",
            note: "GST invoice made from the order",
            tag: { label: "Sent", tone: "line" },
            action: "View",
          },
          {
            who: "ST",
            title: "Purchase order PO-77 · Steelworks",
            note: "120 steel frames · arriving Thursday",
            tag: { label: "On the way", tone: "line" },
            action: "Track",
          },
          {
            who: "DV",
            title: "Payment ₹18,400 · Dev Verma",
            note: "Matching it to an invoice",
            tag: { label: "Checking", tone: "brand" },
            action: "Check",
          },
        ],
      },
      panels: [
        {
          kind: "bars",
          label: "Stock · lowest first",
          items: [
            { label: "Office chair", value: 18, text: "9 left" },
            { label: "Oak shelf", value: 44, text: "22 left" },
            { label: "Desk lamp", value: 92, text: "46 left" },
          ],
        },
        {
          kind: "status",
          label: "Approvals",
          items: [
            { title: "Discount over 5%", note: "Q-1042 · Nova Interiors", status: "Waiting", tone: "brand" },
            { title: "New vendor", note: "Steelworks · bank details", status: "Checked", tone: "ink" },
            { title: "Price change", note: "Oak shelf · ₹4,200", status: "Approved", tone: "line" },
          ],
        },
      ],
      toast: "Q-1042 approved. Order created.",
    },
    origin: "First built for Material Matters · India",
    think: {
      heading: [
        muted("Think of the one person who knows every price, every order and who still has to pay."),
        ink("Business OS is that person, written down for the whole team."),
      ],
      aside: "Nothing is typed twice, and everyone sees the same numbers.",
      label: "Quote · Order · Invoice · Paid",
      rows: [
        [
          { icon: "document", label: "Quote", value: "Q-1042 · 12 items" },
          { icon: "check", label: "Approved", value: "Customer said yes", lit: true },
          { icon: "cart", label: "Order", value: "SO-881 from Q-1042" },
          { icon: "database", label: "Stock", value: "38 left in Pune" },
          { icon: "truck", label: "Purchase order", value: "PO-207 to vendor" },
          { icon: "rupee", label: "Invoice", value: "GST invoice made", lit: true },
          { icon: "users", label: "Customer", value: "Mehta Interiors" },
        ],
        [
          { icon: "rupee", label: "Payment", value: "Checked, then marked paid", lit: true },
          { icon: "clock", label: "Due", value: "Invoice due Friday" },
          { icon: "lock", label: "Access", value: "Accounts only" },
          { icon: "chart", label: "This month", value: "Sales by product" },
          { icon: "layers", label: "Catalogue", value: "One price for every team" },
          { icon: "document", label: "Receipt", value: "Sent as PDF" },
        ],
      ],
    },
    parts: {
      eyebrow: "What is inside",
      heading: [ink("Five parts."), muted("Each one sits on top of the last.")],
      items: [
        { title: "One catalogue", body: "Every product, price and photo in one place.", art: "docs" },
        { title: "Quotes", body: "Pick products, add a discount, send a clean PDF.", art: "rows" },
        { title: "Orders and stock", body: "A yes turns the quote into an order, and stock updates.", art: "graph" },
        { title: "Invoices and vendor orders", body: "GST invoices and purchase orders, made from the order.", art: "flow" },
        { title: "Payments", body: "Online payments are checked before an order is marked paid.", art: "curve" },
      ],
      statement: [
        muted("A spreadsheet remembers numbers."),
        ink("Business OS knows a quote becomes an order, then an invoice, then cash, and keeps every number in step."),
      ],
    },
    sees: { heading: [muted("In plain words:"), ink("one shared notebook for the whole business.")] },
    blocks: {
      heading: [ink("Six building blocks,"), muted("one Business OS.")],
      lede: "Every Business OS is made from the same six pieces, shaped around how your team already sells.",
      visuals: [
        {
          kind: "grid",
          label: "Quote Q-1042",
          items: ["Office chair × 40", "Desk lamp × 40", "8% off", "PDF ready"],
          picked: 4,
        },
        { kind: "scan", source: "Order SO-311", fields: ["Customer", "Items", "GST 18%", "Total"] },
        { kind: "notice", icon: "truck", title: "PO-77 · 120 steel frames", note: "Arriving Thursday", status: "On the way" },
        { kind: "flow", from: ["One catalogue"], to: ["Sales", "Warehouse", "Accounts"] },
        { kind: "track", stages: ["Customer pays", "Bank confirms", "Marked paid"] },
        { kind: "guard", allow: ["Sales: quotes and orders", "Accounts: invoices"], block: "Sales: bank details" },
      ],
    },
    watch: {
      heading: [muted("Five things you can"), ink("watch it do.")],
      chart: {
        label: "Fewer mistakes",
        heading: "Every fix makes the next month smoother.",
        axis: "Orders with no retyped numbers · 8 weeks",
        step: "Week",
        scale: ["50%", "75%", "100%"],
        points: [8, 15, 29, 41, 50, 63, 74, 84],
        notes: [
          { tag: "Week 2", text: "Add the freight line to every quote." },
          { tag: "Week 4", text: "Hold the order until stock is checked." },
          { tag: "Week 7", text: "Show unpaid invoices first." },
        ],
      },
      flow: {
        label: "Quote to cash",
        heading: "Draw the process once. Every order follows it.",
        nodes: [
          { icon: "document", title: "Quote", note: "Q-1042" },
          { icon: "cart", title: "Order", note: "Made from the quote" },
          { icon: "database", title: "Stock", note: "Reserved" },
          { icon: "users", title: "Approval", note: "Manager signs off" },
          { icon: "rupee", title: "Invoice", note: "GST, ready to send" },
        ],
        status: ["Quote approved", "38 left in stock", "Invoice waiting for sign-off"],
      },
      board: {
        label: "Orders",
        heading: "Every order, from quote to paid.",
        columns: [
          { title: "Quote", cards: [{ title: "Mehta Interiors", note: "12 items" }] },
          { title: "Order", cards: [{ title: "Studio Nine", note: "4 items" }] },
          { title: "Invoice", cards: [{ title: "Rao & Sons", note: "GST invoice" }] },
          { title: "Paid", cards: [{ title: "Green Homes", note: "Payment checked" }] },
        ],
        moving: { title: "Q-1042 · Mehta", note: "₹84,500" },
        approve: { title: "Discount approved", who: "Neha · Manager" },
      },
      ring: {
        label: "One place",
        heading: "Everything that used to live in ten tools.",
        sources: [
          { icon: "document", label: "Quotes" },
          { icon: "cart", label: "Orders" },
          { icon: "database", label: "Stock" },
          { icon: "rupee", label: "Invoices" },
          { icon: "truck", label: "Vendors" },
          { icon: "users", label: "Customers" },
          { icon: "chart", label: "Reports" },
          { icon: "layers", label: "Catalogue" },
        ],
        now: {
          title: "Old price sheet.xlsx",
          detail: "Moved across and checked with you",
          chips: ["checked with you", "no rows lost", "your account"],
        },
        kinds: ["Sheets", "Files", "Old apps"],
      },
      tools: {
        label: "Tools",
        heading: "Does the busywork. Every step on the record.",
        items: [
          { icon: "document", label: "Make quote" },
          { icon: "rupee", label: "GST invoice" },
          { icon: "truck", label: "Purchase order" },
          { icon: "database", label: "Update stock" },
          { icon: "shield", label: "Check payment" },
          { icon: "mail", label: "Send PDF" },
          { icon: "lock", label: "Check access" },
          { icon: "chart", label: "Month report" },
        ],
        calls: [
          'quote.create("Mehta", items: 12)',
          'order.fromQuote("Q-1042")',
          'stock.reserve("Pune", 38)',
          'invoice.gst("SO-881")',
          'payment.verify("pay_…")',
        ],
        models: ["Razorpay", "PostgreSQL", "Next.js"],
      },
    },
    start: {
      heading: [muted("We start with one sale."), ink("Then the rest of the business moves in.")],
      discover: { sub: "How does a sale move today?", items: ["Quotes", "Orders", "Stock", "Invoices"] },
      connect: { sub: "Your data, moved in safely", icons: ["document", "database", "rupee"], caption: "Checked with you before switching" },
      readout: {
        sub: "Where numbers get retyped",
        rows: [
          { label: "Tools you use today", value: "7" },
          { label: "Times a price is retyped", value: "4" },
        ],
      },
      trial: {
        sub: "Real orders, with your team",
        checks: ["Quote to order", "GST invoice right", "Stock goes down", "Payment checked"],
      },
      live: {
        sub: "Old tools retire one by one",
        switches: [
          { title: "Quotes and orders", note: "The sales team moves first" },
          { title: "Invoices and payments", note: "Accounts moves next" },
          { title: "Stock and vendors", note: "The old sheets retire" },
        ],
      },
    },
    changes: {
      heading: [muted("What changes"), ink("when everyone works from one screen.")],
      items: [
        {
          who: "Sales",
          title: "Quotes in minutes",
          before: "A quote typed in Word, with prices checked over the phone.",
          after: "Pick products from one catalogue and send a clean PDF.",
        },
        {
          who: "Accounts",
          title: "Nothing typed twice",
          before: "The same order typed again into the invoice app.",
          after: "The invoice is made from the order, with GST worked out.",
        },
        {
          who: "Owners",
          title: "The real picture, any time",
          before: "Three phone calls to learn who has paid and what is in stock.",
          after: "Stock, orders and payments, live on one screen.",
        },
      ],
    },
    safety: [
      {
        icon: "lock",
        title: "Each person sees their part",
        body: "Sales, accounts and stores each see only what their job needs.",
      },
      {
        icon: "shield",
        title: "Payments checked first",
        body: "An order is marked paid only after the payment is confirmed.",
      },
      {
        icon: "database",
        title: "One copy of every number",
        body: "Prices and stock live in one place, so two teams never see two answers.",
      },
    ],
    promise: {
      text: "A number is typed once. After that, the quote, the order, the invoice and the payment all agree.",
      note: "Built into every Business OS",
    },
    cta: {
      heading: [ink("Ready to run the business"), muted("from one screen?")],
      lede: "We start by walking through one sale with you. You own the code, the accounts and all your data.",
    },
  },
  detail: {
    problem: [
      { icon: "plug", label: "Tools that do not talk" },
      { icon: "eye", label: "No real picture" },
      { icon: "rupee", label: "Costly mistakes" },
    ],
    how: [
      { icon: "document", title: "A quote goes out", body: "Pick products, add a discount, send a clean PDF." },
      { icon: "check", title: "It becomes an order", body: "Once approved, with nothing typed twice." },
      { icon: "truck", title: "Stock moves", body: "Packed and dispatched, and reordered from vendors." },
      { icon: "rupee", title: "A GST invoice", body: "Made from the order, with the right tax." },
      { icon: "shield", title: "Payment checked", body: "Verified before the order is marked paid." },
    ],
    flow: {
      lede: "Enquiries, stock and payments come in. Business OS keeps every number in step. Your team and your accounts see the same thing.",
      inputs: [
        { icon: "inbox", label: "Enquiries and orders" },
        { icon: "layers", label: "One catalogue" },
        { icon: "truck", label: "Vendor deliveries" },
        { icon: "rupee", label: "Payments in" },
      ],
      outputs: [
        { icon: "document", label: "Quotes and GST invoices" },
        { icon: "truck", label: "Purchase orders" },
        { icon: "users", label: "Approvals for owners" },
        { icon: "chart", label: "One live picture" },
      ],
    },
    report: {
      heading: [muted("The month,"), ink("from one set of numbers.")],
      lede: "Quotes, orders, invoices and money owed, from the same records your team works in.",
      title: "Business overview",
      period: "November · sample business",
      stats: [
        { label: "Quotes sent", value: "64", note: "24 became orders" },
        { label: "GST invoices", value: "51", note: "Made from orders" },
        { label: "Payments to check", value: "2", note: "Before marked paid" },
      ],
      bars: {
        label: "Sales by category",
        items: [
          { label: "Tiles", value: 38, text: "38%" },
          { label: "Fittings", value: 27, text: "27%" },
          { label: "Panels", value: 21, text: "21%" },
          { label: "Other", value: 14, text: "14%" },
        ],
      },
      next: {
        label: "Waiting on you",
        items: ["Approve quote Q-1042 · Nova Interiors", "Check payment ₹18,400 · Dev Verma", "Sign off purchase order PO-77"],
      },
    },
    industries: [
      { id: "manufacturing", body: "Quotes, purchase orders and dispatch on one record." },
      { id: "retail", body: "Stock, orders and GST invoices in step across every shop." },
      { id: "exports", body: "Orders, invoices and payments for each buyer, in one ledger." },
      { id: "operations", body: "One catalogue and one ledger, so nothing is typed twice." },
    ],
    handover: {
      tree: [
        { name: "app/", description: "The full source code of your system" },
        { name: "database", description: "Your catalogue, orders and ledger" },
        { name: "templates/", description: "Quote, invoice and purchase order PDFs" },
        { name: "roles", description: "Who can see and approve what" },
        { name: "runbook.md", description: "How to add a product, a user or a tax rate" },
        { name: "credentials", description: "Database, hosting and payment keys, in your name" },
      ],
      accounts: ["Your database (Supabase)", "Your hosting (Vercel)", "Your Razorpay account"],
    },
  },
} as const satisfies ProductPage;
