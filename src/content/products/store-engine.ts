import type { ProductPage } from "./detail-types";
import { commonFaq } from "./shared";
import { accent, ink, muted } from "./story-shared";

export const storeEngine = {
  kind: "product",
  slug: "store-engine",
  name: "Commerce OS",
  descriptor: "Online store platform",
  icon: "cart",
  short: "An online store with payments, shipping, reminders and an admin you can run yourself.",
  meta: {
    title: "Commerce OS: a custom online store platform",
    description:
      "Commerce OS is an online store platform with checkout, payments, abandoned-cart emails, barcode labels, a Google Merchant feed and an admin your team runs.",
  },
  hero: {
    eyebrow: "Product",
    heading: "Your own online store.",
    accent: "That sells while you sleep.",
    lede: "Commerce OS is a fast, tested online store with payments, shipping and reminders built in, plus an admin your team can run without calling a developer.",
  },
  screen: "store",
  problem: {
    heading: "Sound familiar?",
    items: [
      {
        title: "Carts left behind",
        body: "People add products, then leave. Nobody reminds them, so the sale is lost.",
      },
      {
        title: "Checkout breaks at the worst time",
        body: "A payment fails during a sale and you only hear about it from an angry customer.",
      },
      {
        title: "Every change needs a developer",
        body: "Changing a price or a banner means waiting days for someone technical.",
      },
    ],
  },
  plain: {
    heading: "In plain words",
    body: "It is your own shop on the internet. Customers find a product, pay safely and get it delivered. If they forget something in their cart, the shop reminds them. You change prices, photos and offers yourself, from a simple admin.",
    points: [
      "Fast product pages that work on any phone",
      "Safe checkout with Indian and global payments",
      "Reminder emails for carts left behind",
      "Products listed on Google Shopping automatically",
    ],
  },
  numbers: [
    { value: "1,043", label: "automated tests guard the store", icon: "shield" },
    { value: "538", label: "of them check checkout and payments", icon: "rupee" },
    { value: "18", label: "admin screens for your team", icon: "browser" },
  ],
  ships: {
    heading: "What you get",
    items: [
      { icon: "cart", title: "Checkout and payments", body: "Razorpay checkout for UPI, cards and wallets, tested before every release." },
      { icon: "mail", title: "Cart reminders", body: "Emails that bring back people who left before paying." },
      { icon: "layers", title: "Bundle builder", body: "Let customers build their own pack or combo." },
      { icon: "browser", title: "Easy admin", body: "Orders, products, offers and customers in one place." },
      { icon: "truck", title: "Shipping and labels", body: "Print barcode labels and track every order." },
      { icon: "search", title: "Google Shopping feed", body: "Your products appear on Google with the right price." },
    ],
  },
  steps: {
    heading: "How we set it up",
    items: [
      { when: "Step 1", title: "Plan your store", body: "Products, payments, shipping and the pages you need." },
      { when: "Step 2", title: "Design and build", body: "You see working pages early and give feedback as we go." },
      { when: "Step 3", title: "Test every payment", body: "Automated tests check checkout before anything goes live." },
      { when: "Step 4", title: "Launch and grow", body: "Go live, connect Google Shopping and watch the orders." },
    ],
  },
  worksWith: ["Razorpay", "Google Merchant Center", "Next.js", "Sanity", "Clerk", "WooCommerce"],
  proof: ["powertrack", "zivaana", "sanatan-gifts"],
  faq: [
    {
      q: "Why not just use Shopify?",
      a: "Shopify is great for many shops, and we will tell you if it fits. Commerce OS suits stores that need custom bundles, B2B pricing or features Shopify apps cannot do well.",
    },
    {
      q: "Can I add and edit products myself?",
      a: "Yes. The admin is made for your team: add products, change prices, run offers and see orders without writing any code.",
    },
    commonFaq.cost,
    commonFaq.ownership,
  ],
  related: ["web-platforms", "ai-search-visibility", "whatsapp-agent"],
  // Example values in the story are sample data for a made-up shop.
  story: {
    hero: {
      eyebrow: "Visitors become orders",
      heading: [ink("Commerce OS,"), muted("the online store platform."), accent("Your own shop that sells while you sleep.")],
    },
    workspace: {
      nav: [
        { icon: "cart", label: "Orders" },
        { icon: "bag", label: "Products" },
        { icon: "layers", label: "Bundles" },
        { icon: "mail", label: "Reminders" },
        { icon: "users", label: "Customers" },
      ],
      title: "Orders",
      sub: "Paid orders to pack and ship today.",
      stats: [
        { label: "Orders today", value: "23" },
        { label: "To pack", value: "6" },
        { label: "Carts reminded", value: "9" },
      ],
      list: {
        label: "Today's orders",
        meta: "Newest first",
        rows: [
          {
            who: "AN",
            title: "#1093 · Ananya, Kochi",
            note: "2 items · paid by UPI",
            tag: { label: "Paid", tone: "brand" },
            action: "Print label",
          },
          {
            who: "RO",
            title: "#1092 · Rohit, Jaipur",
            note: "Bundle · pick any 3",
            tag: { label: "Packed", tone: "line" },
            action: "Ship",
          },
          {
            who: "FA",
            title: "#1091 · Fatima, Lucknow",
            note: "1 item · paid by card",
            tag: { label: "Shipped", tone: "ink" },
            action: "Track",
          },
          {
            who: "NI",
            title: "Cart · Nikhil, Indore",
            note: "Left 2 items · reminder sent",
            tag: { label: "Reminded", tone: "line" },
            action: "View",
          },
          {
            who: "SA",
            title: "#1090 · Sara, Goa",
            note: "3 items · paid by wallet",
            tag: { label: "Delivered", tone: "line" },
            action: "View",
          },
        ],
      },
      panels: [
        {
          kind: "bars",
          label: "Paid with · today",
          items: [
            { label: "UPI", value: 100, text: "14" },
            { label: "Cards", value: 43, text: "6" },
            { label: "Wallets", value: 21, text: "3" },
          ],
        },
        {
          kind: "status",
          label: "Low stock",
          items: [
            { title: "Steel bottle, 1 L", note: "4 left", status: "Reorder", tone: "brand" },
            { title: "Gift box", note: "12 left", status: "OK", tone: "line" },
            { title: "Bottle brush", note: "Back on Monday", status: "Ordered", tone: "ink" },
          ],
        },
      ],
      toast: "Label printed for #1093",
    },
    origin: "First built for SAGA's PowerTrack store · India",
    think: {
      heading: [
        muted("Think of your best shop: everything easy to find, a quick till, and someone who reminds people what they left behind."),
        ink("Commerce OS is that shop, open all night on every phone."),
      ],
      aside: "You change prices and photos yourself, without calling a developer.",
      label: "Browse · Pay · Ship · Remind",
      rows: [
        [
          { icon: "search", label: "Found on Google", value: "Steel bottle, 1 L" },
          { icon: "cart", label: "Added to cart", value: "2 items · ₹1,298" },
          { icon: "rupee", label: "Paid by", value: "UPI", lit: true },
          { icon: "truck", label: "Label printed", value: "Ships today" },
          { icon: "layers", label: "Bundle", value: "Pick any 3, save 10%" },
          { icon: "mail", label: "Reminder", value: "You left 2 items behind", lit: true },
          { icon: "browser", label: "Admin", value: "Price changed by you" },
        ],
        [
          { icon: "users", label: "Customer", value: "Ananya · Kochi" },
          { icon: "shield", label: "Checkout", value: "Tested before every release", lit: true },
          { icon: "pin", label: "Delivery", value: "Kochi in 4 days" },
          { icon: "chart", label: "Today", value: "Orders and sales" },
          { icon: "repeat", label: "Back again", value: "Came back from a reminder" },
          { icon: "document", label: "Invoice", value: "Sent with the order" },
        ],
      ],
    },
    parts: {
      eyebrow: "What is inside",
      heading: [ink("Five parts."), muted("Each one sits on top of the last.")],
      items: [
        { title: "Catalogue and admin", body: "Products, prices, offers and orders, run by your team.", art: "rows" },
        { title: "Product pages", body: "Fast pages that look right on any phone.", art: "docs" },
        { title: "Checkout", body: "UPI, cards and wallets, tested before every release.", art: "flow" },
        { title: "Shipping", body: "Barcode labels and tracking for every order.", art: "graph" },
        { title: "Reminders and Google", body: "Emails bring carts back. Products show on Google Shopping.", art: "curve" },
      ],
      statement: [
        muted("A website shows products."),
        ink("A store takes the payment, ships the order, and reminds people who forgot to finish."),
      ],
    },
    sees: { heading: [muted("In plain words:"), ink("your own shop on the internet.")] },
    blocks: {
      heading: [ink("Six building blocks,"), muted("one Commerce OS.")],
      lede: "Every Commerce OS is made from the same six pieces, set up with your products, your payments and your brand.",
      visuals: [
        { kind: "notice", icon: "rupee", title: "₹1,298 paid by UPI", note: "Order #1093 · checked with the bank", status: "Paid" },
        { kind: "track", stages: ["Left 2 items", "Reminder sent", "Came back"] },
        {
          kind: "grid",
          label: "Pick any 3, save 10%",
          items: ["Bottle", "Lid", "Brush", "Bag", "Sleeve", "Cup"],
          picked: 3,
        },
        { kind: "flow", from: ["Orders", "Products", "Offers", "Customers"], to: ["One admin"] },
        { kind: "scan", source: "Label for #1093", fields: ["Barcode", "Address", "Courier", "Tracking"] },
        { kind: "guard", allow: ["Today's price", "In stock"], block: "Last week's price" },
      ],
    },
    watch: {
      heading: [muted("Five things you can"), ink("watch it do.")],
      chart: {
        label: "Guarded",
        heading: "More tests every release. Fewer surprises at checkout.",
        axis: "Share of the store checked by automated tests",
        step: "Release",
        scale: ["0%", "50%", "100%"],
        points: [20, 31, 42, 50, 61, 70, 80, 88],
        notes: [
          { tag: "Release 2", text: "Checkout tests first." },
          { tag: "Release 4", text: "Coupons and bundles covered." },
          { tag: "Release 7", text: "Every payment path tested." },
        ],
      },
      flow: {
        label: "Checkout",
        heading: "A buyer pays. The order is checked, then shipped.",
        nodes: [
          { icon: "cart", title: "Cart", note: "2 items" },
          { icon: "rupee", title: "Pay", note: "UPI or card" },
          { icon: "shield", title: "Check payment", note: "Confirmed first" },
          { icon: "users", title: "Packed", note: "Your team checks" },
          { icon: "truck", title: "Shipped", note: "Label printed" },
        ],
        status: ["Payment confirmed", "Label printed", "Tracking sent to buyer"],
      },
      board: {
        label: "Orders",
        heading: "Every order, from paid to delivered.",
        columns: [
          { title: "Paid", cards: [{ title: "#1287 · Ananya", note: "2 items" }] },
          { title: "Packed", cards: [{ title: "#1284 · Dev", note: "Bundle of 3" }] },
          { title: "Shipped", cards: [{ title: "#1279 · Meera", note: "Label printed" }] },
          { title: "Delivered", cards: [{ title: "#1270 · Kabir", note: "Kochi" }] },
        ],
        moving: { title: "#1290 · Rohan", note: "₹1,298 · UPI" },
        approve: { title: "Packed and checked", who: "Store team" },
      },
      ring: {
        label: "Admin",
        heading: "Your team runs the store. No developer needed.",
        sources: [
          { icon: "bag", label: "Products" },
          { icon: "rupee", label: "Prices" },
          { icon: "star", label: "Offers" },
          { icon: "cart", label: "Orders" },
          { icon: "users", label: "Customers" },
          { icon: "truck", label: "Shipping" },
          { icon: "mail", label: "Reminders" },
          { icon: "search", label: "Google feed" },
        ],
        now: { title: "Google Shopping feed", detail: "Prices match the store", chips: ["auto-updated", "right price", "your account"] },
        kinds: ["Products", "Orders", "Offers", "Reports"],
      },
      tools: {
        label: "Tools",
        heading: "Does the jobs your team did by hand. Every step saved.",
        items: [
          { icon: "cart", label: "Checkout" },
          { icon: "rupee", label: "Take payment" },
          { icon: "truck", label: "Print label" },
          { icon: "mail", label: "Cart reminder" },
          { icon: "layers", label: "Build bundle" },
          { icon: "search", label: "Google feed" },
          { icon: "chart", label: "Sales report" },
          { icon: "shield", label: "Run tests" },
        ],
        calls: [
          'checkout.pay("upi", 1298)',
          'payment.verify("pay_…")',
          'label.print("#1290")',
          'reminder.send("cart", after: "1 day")',
          'feed.sync("google")',
        ],
        models: ["Razorpay", "Google Merchant Center"],
      },
    },
    start: {
      heading: [muted("We start with your best sellers."), ink("Then the whole shop opens.")],
      discover: { sub: "What sells, and how it ships", items: ["Products", "Payments", "Shipping", "Offers"] },
      connect: { sub: "Payments and shipping set up", icons: ["rupee", "truck", "search"], caption: "In accounts you own" },
      readout: {
        sub: "Where sales slip away",
        rows: [
          { label: "Carts started", value: "100" },
          { label: "Carts paid", value: "31" },
        ],
      },
      trial: {
        sub: "Every payment tested",
        checks: ["UPI payment", "Card payment", "Failed payment handled", "Coupon applied"],
      },
      live: {
        sub: "Switched on one by one",
        switches: [
          { title: "Store open", note: "Pay and ship" },
          { title: "Cart reminders", note: "Emails go out" },
          { title: "Google Shopping", note: "Products listed" },
        ],
      },
    },
    changes: {
      heading: [muted("What changes"), ink("when your shop never closes.")],
      items: [
        {
          who: "Shoppers",
          title: "A checkout that works",
          before: "A payment fails during a sale, and nobody notices.",
          after: "Checkout is tested before every release.",
        },
        {
          who: "Your team",
          title: "Changes without a developer",
          before: "A new price or banner waits days for someone technical.",
          after: "They change it in the admin, and it is live.",
        },
        {
          who: "Owners",
          title: "Left carts get a reminder",
          before: "People leave items in the cart, and nobody reminds them.",
          after: "A friendly email invites them back to finish.",
        },
      ],
    },
    safety: [
      {
        icon: "shield",
        title: "Checkout tested every release",
        body: "Automated tests check payments before any change goes live.",
      },
      {
        icon: "lock",
        title: "Admin by role",
        body: "Your team gets the screens their job needs, nothing more.",
      },
      {
        icon: "key",
        title: "Payments in your account",
        body: "Money goes to your own payment account, not ours.",
      },
    ],
    promise: {
      text: "Every release runs the checkout tests first. If one fails, the release waits, not your customers.",
      note: "Built into every Commerce OS",
    },
    cta: {
      heading: [ink("Ready to open a store"), muted("that sells while you sleep?")],
      lede: "We start with your best sellers and one payment method. You own the code, the accounts and every order.",
    },
  },
  detail: {
    problem: [
      { icon: "cart", label: "Carts left behind" },
      { icon: "shield", label: "Checkout breaks" },
      { icon: "code", label: "A developer for every change" },
    ],
    how: [
      { icon: "search", title: "A shopper finds you", body: "Fast pages, and your products on Google Shopping." },
      { icon: "cart", title: "They build an order", body: "Single items, bundles or their own combo." },
      { icon: "rupee", title: "They pay safely", body: "UPI, cards and wallets, through Razorpay." },
      { icon: "mail", title: "Carts come back", body: "Reminder emails for people who left before paying." },
      { icon: "truck", title: "You pack and ship", body: "Barcode labels and tracking for every order." },
    ],
    flow: {
      lede: "Shoppers arrive from Google and shared links. Commerce OS takes the order and the payment. Your team packs and ships from one admin.",
      inputs: [
        { icon: "search", label: "Google search" },
        { icon: "cart", label: "Google Shopping" },
        { icon: "whatsapp", label: "Links shared on WhatsApp" },
        { icon: "mail", label: "Cart reminders" },
      ],
      outputs: [
        { icon: "rupee", label: "Payments via Razorpay" },
        { icon: "layers", label: "Orders in your admin" },
        { icon: "truck", label: "Labels and tracking" },
        { icon: "document", label: "Order emails" },
      ],
    },
    report: {
      heading: [muted("Today's orders,"), ink("on one screen.")],
      lede: "What sold, what to pack and which carts were reminded, in your own admin.",
      title: "Store overview",
      period: "Today · sample store",
      stats: [
        { label: "Orders", value: "23", note: "6 to pack" },
        { label: "Carts reminded", value: "9", note: "By email" },
        { label: "Labels printed", value: "17", note: "Ready to ship" },
      ],
      bars: {
        label: "How shoppers paid",
        items: [
          { label: "UPI", value: 14, text: "14" },
          { label: "Cards", value: 6, text: "6" },
          { label: "Wallets", value: 3, text: "3" },
        ],
      },
      next: { label: "Pack next", items: ["#1093 · Ananya, Kochi", "#1092 · Rohit, Jaipur", "#1091 · Fatima, Lucknow"] },
    },
    industries: [
      { id: "retail", body: "Your own store with UPI checkout, bundles and cart reminders." },
      { id: "manufacturing", body: "Trade prices and bulk orders for dealers, beside your shop." },
      { id: "marketing", body: "A Google Shopping feed and fast product pages for every campaign." },
    ],
    handover: {
      tree: [
        { name: "store/", description: "The shop and admin, as source code" },
        { name: "products", description: "Your catalogue, in a CMS you edit" },
        { name: "checkout/", description: "Razorpay settings and payment tests" },
        { name: "emails/", description: "Cart and order email templates" },
        { name: "feed", description: "Your Google Merchant Center feed" },
        { name: "runbook.md", description: "How to add a product or an offer" },
      ],
      accounts: ["Your domain and hosting", "Your Razorpay account", "Your Google Merchant Center"],
    },
  },
} as const satisfies ProductPage;
