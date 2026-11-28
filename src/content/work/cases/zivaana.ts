import coverImage from "@/assets/work/zivaana/cover.webp";
import phoneImage from "@/assets/work/zivaana/phone.webp";
import gallery1Image from "@/assets/work/zivaana/gallery-1.webp";
import type { Figure } from "@/content/types";
import type { WorkCase } from "../case-page";

const cover = {
  image: coverImage,
  alt: "Zivaana Fashion store home page with a ZYNC Cotton'26 collection banner beside an embroidered cotton sleeve, under a menu of best sellers, new arrivals, flash sale and shop.",
} satisfies Figure;

const phone = {
  image: phoneImage,
  alt: "zivaanaofficial.com on a phone: a collection banner, Shop by Category, and the store, search, wishlist and account bar.",
} satisfies Figure;

const gallery1 = {
  image: gallery1Image,
  alt: "zivaanaofficial.com New Arrivals: category and price filters beside a grid of kurtas with their prices in rupees.",
} satisfies Figure;

export const zivaana = {
  slug: "zivaana",
  featured: false,
  meta: {
    title: "Zivaana: an online store for ethnic wear",
    description:
      "zivaanaofficial.com, Zivaana Fashion's WooCommerce store: women's and kids' ethnic wear, Razorpay and cash on delivery, and order tracking by order ID.",
  },
  title: "Zivaana: a label that began at UK markets now sells across India from its own store",
  client: "Zivaana Fashion",
  clientNote: "Women's and kids' ethnic-wear label, started in the UK",
  industry: "Ethnic wear, direct to consumer",
  location: "Pilibhit, Uttar Pradesh, India",
  services: ["Websites & web apps"],
  platform: "Online store on WordPress and WooCommerce",
  stack: ["WordPress", "WooCommerce", "Clotya theme", "Elementor", "Razorpay", "LiteSpeed on Hostinger"],
  year: "2026",
  status: "live",
  liveLink: { label: "Visit the store", href: "https://zivaanaofficial.com/" },
  summary:
    "Zivaana Fashion began in the UK, selling online and at markets around Birmingham, and now sells across India from Pilibhit. zivaanaofficial.com is its own store: shoppers browse by garment or by collection and pay with Razorpay or cash on delivery.",
  problem:
    "How does an ethnic-wear label let shoppers across India browse its collections, pay the way they choose and track their order, on its own website?",
  approach: [
    {
      label: "Scope",
      title: "Two ways to browse",
      body: "Products grouped by garment, from ready to wear and unstitched suits to co-ord sets, festive wear and kids' wear, and by named collection, such as ZYNC Cotton'26, Kacche Dhaage and Zeenat.",
      signOff: "Client approves the written scope",
    },
    {
      label: "Build",
      title: "A fashion store on WooCommerce",
      body: "WordPress and WooCommerce with the Clotya fashion theme. The home page, laid out in Elementor, opens on a collection slider, then shop by category, new arrivals, featured products and a kids' celebration-wear section.",
      signOff: "Lead engineer reviews each preview",
    },
    {
      label: "Release",
      title: "Checkout and after",
      body: "Razorpay and cash on delivery at checkout, prices in rupees, customer accounts with order history and a wishlist, and order tracking with just the order ID and billing email.",
      signOff: "Client approves go-live",
    },
  ],
  whatWeBuilt: [
    { icon: "cart", title: "WooCommerce store", body: "Online store on WordPress and WooCommerce, with the Clotya theme and Elementor" },
    { icon: "layers", title: "Collections", body: "Catalogue grouped by garment and by named collection, for women's and kids' wear" },
    { icon: "rupee", title: "Checkout", body: "Checkout with Razorpay and cash on delivery, with prices in rupees" },
    { icon: "users", title: "Customer accounts", body: "Customer accounts with login and registration pages, order history and a wishlist" },
    { icon: "truck", title: "Order tracking", body: "Order tracking with just the order ID and billing email" },
    { icon: "whatsapp", title: "Chat and social", body: "A WhatsApp chat button, the brand's Instagram feed, and shipping, returns and terms pages" },
    { icon: "phone", title: "A bar for phones", body: "A bottom bar on phones for the store, search, wishlist and account" },
  ],
  outcomes: [
    { text: "69 products in 21 categories (October 2026)", selfReported: true },
    { text: "Live at zivaanaofficial.com, selling across India", selfReported: false },
  ],
  card: { fact: "69 products in 21 categories, for women and kids", image: cover },
  screens: { phone },
  media: { cover, gallery: [gallery1] },
  attribution: "Store built by Shuja Ur Rahman, Co-Founder & Technical Lead.",
} as const satisfies WorkCase;
