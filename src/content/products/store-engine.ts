import { commonFaq } from "@/content/common-faq";
import type { Product } from "@/content/types";

export const storeEngine = {
  kind: "product",
  slug: "store-engine",
  name: "Commerce OS",
  icon: "cart",
  screen: "store",
  short: "A fast online store with payments, shipping and reminders, and an admin you run yourself.",
  meta: {
    title: "Commerce OS: a custom online store platform",
    description: "A custom online store built for your brand, with checkout, payments, cart reminders, shipping labels and an admin your own team can run.",
  },
  hero: {
    heading: "Your own online store.",
    accent: "That sells while you sleep.",
    lede: "We build a store with payments, shipping and reminders inside, and an admin your team runs without a developer.",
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
  inside: [
    {
      title: "Checkout",
      body: "UPI, cards and wallets.",
      visual: { kind: "notice", icon: "rupee", title: "₹1,298 paid by UPI", note: "Order #1093 · checked with the bank", status: "Paid" },
    },
    {
      title: "Cart reminders",
      body: "Bring back people who left.",
      visual: { kind: "track", stages: ["Left 2 items", "Reminder sent", "Came back"] },
    },
    {
      title: "Bundles",
      body: "Let customers build their own pack.",
      visual: {
        kind: "grid",
        label: "Pick any 3, save 10%",
        items: ["Bottle", "Lid", "Brush", "Bag", "Sleeve", "Cup"],
        picked: 3,
      },
    },
    {
      title: "One simple admin",
      body: "Orders, products and offers together.",
      visual: { kind: "flow", from: ["Orders", "Products", "Offers", "Customers"], to: ["One admin"] },
    },
    {
      title: "Shipping labels",
      body: "Print, stick and track.",
      visual: { kind: "scan", source: "Label for #1093", fields: ["Barcode", "Address", "Courier", "Tracking"] },
    },
    {
      title: "On Google Shopping",
      body: "With today's price and stock.",
      visual: { kind: "guard", allow: ["Today's price", "In stock"], block: "Last week's price" },
    },
  ],
  proof: ["powertrack", "zivaana", "sanatan-gifts"],
  faq: [
    commonFaq.madeForYou,
    {
      q: "Why not just use Shopify?",
      a: "Shopify is right for many shops, and we will tell you if it fits. A custom store suits special bundles, dealer prices or features its apps do not do well.",
    },
    {
      q: "Can we add products ourselves?",
      a: "Yes. Add products, change prices and run offers without writing any code.",
    },
    commonFaq.cost,
  ],
} as const satisfies Product;
