import coverImage from "@/assets/work/material-matters-estore/cover.webp";
import gallery1 from "@/assets/work/material-matters-estore/gallery-1.webp";
import gallery2 from "@/assets/work/material-matters-estore/gallery-2.webp";
import phoneImage from "@/assets/work/material-matters-estore/phone.webp";
import type { Figure } from "@/content/types";
import type { WorkCase } from "../case-page";

const cover = {
  image: coverImage,
  alt: 'The Material Matters chair store home page, headed "Chairs that put in the hours", with a chair search box, browse buttons for task, executive, café and training chairs, and five office chairs on the right.',
} satisfies Figure;

const phone = {
  image: phoneImage,
  alt: "The eStore on a phone: \"Chairs that put in the hours\", with chair search and task, executive, café and training ranges.",
} satisfies Figure;

export const materialMattersEstore = {
  slug: "material-matters-estore",
  featured: false,
  meta: {
    title: "Material Matters eStore: office chairs online",
    description:
      "estore.materialmatters.in sells Material Matters' office chairs: GST prices, a GST invoice on every order, Razorpay checkout, installation and tracking.",
  },
  title: "Material Matters eStore: office chairs with GST prices, delivered and installed",
  client: "Material Matters",
  clientNote: "India distributor of SAGA",
  industry: "Office chairs, for businesses and homes",
  location: "New Delhi, India",
  services: ["Websites & web apps"],
  platform: "Online store for office chairs",
  stack: ["Next.js", "Supabase", "Clerk", "Razorpay", "Vercel"],
  year: "2026",
  status: "live",
  liveLink: { label: "Visit the store", href: "https://estore.materialmatters.in/" },
  summary:
    "estore.materialmatters.in is the online chair store of Material Matters, the client behind our Material Matters ERP case. It sells task, executive, café and training chairs to offices and homes across India. Every price includes GST, every order comes with a GST invoice, and every chair is delivered and installed.",
  problem:
    "How does a business that furnishes offices sell chairs online, with GST prices and a proper invoice, to buyers who expect them delivered and installed?",
  approach: [
    {
      label: "Scope",
      title: "Chairs grouped by how they are used",
      body: "Four collections: task, executive, side and café, and training chairs. Shoppers can also browse by budget, by back height or by the kind of room, and search the range.",
      signOff: "Client approves the written scope",
    },
    {
      label: "Build",
      title: "Business buying, built in",
      body: "Prices shown with GST, a field for the company's GSTIN at checkout, a delivery charge worked out from the pincode and the order's weight before payment, and Razorpay for UPI, cards, net banking and wallets.",
      signOff: "Lead engineer reviews each preview",
    },
    {
      label: "Release",
      title: "After the order",
      body: "Each order has its own page with its progress, the courier and tracking number once it ships, and its GST invoice. Larger buyers can ask for one quote for a whole office.",
      signOff: "Client approves go-live",
    },
  ],
  whatWeBuilt: [
    { icon: "cart", title: "The chair store", body: "An office chair store on Next.js, with sign-in, accounts, order history and a wishlist" },
    { icon: "search", title: "Collections and filters", body: "Collections for task, executive, side and café, and training chairs, with filters for collection, price and back height, and sorting by price or name" },
    { icon: "layers", title: "Configurable products", body: "Product pages with configurations, such as frame, seat and base, each with its own price" },
    { icon: "rupee", title: "GST and Razorpay", body: "Prices with GST, a GSTIN field at checkout, and Razorpay payment by UPI, card, net banking or wallet" },
    { icon: "truck", title: "Delivery by pincode", body: "Delivery charges worked out from the pincode and order weight, shown before payment" },
    { icon: "document", title: "Order tracking", body: "Order tracking by order link or order number, with the courier, tracking number and GST invoice" },
    { icon: "pin", title: "City pages and bulk orders", body: "Pages for buyers in 12 Indian cities, with delivery estimates, and a form for office and bulk orders" },
  ],
  outcomes: [{ text: "Live at estore.materialmatters.in", selfReported: false }],
  card: { fact: "Prices with GST, a GST invoice on every order, delivered and installed", image: cover },
  screens: { phone },
  media: {
    cover,
    gallery: [
      {
        image: gallery1,
        alt: "Product page for the Verta High Back executive chair: a photo gallery on the left, and on the right the price with GST, a mid back or high back choice and two base configurations.",
      },
      {
        image: gallery2,
        alt: 'The "All office chairs" listing: filters for collection, price with GST and back height on the left, a sort menu, and task chair cards with prices.',
      },
    ],
  },
  attribution: "Store built by Shuja Ur Rahman, Co-Founder & Technical Lead.",
} as const satisfies WorkCase;
