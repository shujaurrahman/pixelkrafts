import coverImage from "@/assets/work/zivaana/cover.webp";
import type { CaseStudy, Figure } from "@/content/types";

const cover = {
  image: coverImage,
  alt: "Zivaana Fashion store home page with a ZYNC Cotton'26 collection banner beside an embroidered cotton sleeve, under a menu of best sellers, new arrivals, flash sale and shop.",
} satisfies Figure;

export const zivaana = {
  slug: "zivaana",
  featured: false,
  meta: {
    title: "Zivaana: an online store for an ethnic-wear label",
    description:
      "zivaanaofficial.com, the WooCommerce store of Zivaana Fashion: women's and kids' ethnic wear, Razorpay and cash on delivery, and order tracking by order ID.",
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
    "Online store on WordPress and WooCommerce, with the Clotya theme and Elementor",
    "Catalogue grouped by garment and by named collection, for women's and kids' wear",
    "Checkout with Razorpay and cash on delivery, with prices in rupees",
    "Customer accounts with login and registration pages, order history and a wishlist",
    "Order tracking with just the order ID and billing email",
    "A WhatsApp chat button, the brand's Instagram feed, and shipping, returns and terms pages",
    "A bottom bar on phones for the store, search, wishlist and account",
  ],
  outcomes: [
    { text: "69 products in 21 categories (October 2026)", selfReported: true },
    { text: "Live at zivaanaofficial.com, selling across India", selfReported: false },
  ],
  card: { fact: "69 products in 21 categories, for women and kids", image: cover },
  media: { cover, gallery: [] },
  attribution: "Store built by Shuja Ur Rahman, Co-Founder & Technical Lead.",
} as const satisfies CaseStudy;
