import coverImage from "@/assets/work/abhimgaao/cover.webp";
import gallery1 from "@/assets/work/abhimgaao/gallery-1.webp";
import gallery2 from "@/assets/work/abhimgaao/gallery-2.webp";
import type { Figure } from "@/content/types";
import type { WorkCase } from "../case-page";

const cover = {
  image: coverImage,
  alt: "Two abhiMgaao phone screens on a pale green background: a product grid of spices, pulses and beverages with discount badges, and a shopping cart totaling 300 rupees.",
} satisfies Figure;

export const abhimgaao = {
  slug: "abhimgaao",
  featured: false,
  meta: {
    title: "abhiMgaao: a grocery app for a kirana store",
    description:
      "A Flutter grocery app for Kamal Ahmad Kirana Store in Moradabad, delivered in four weeks. 1K+ installs and a 4.8 rating on Google Play.",
  },
  title: "abhiMgaao: a neighborhood kirana store now takes orders on Android",
  client: "Kamal Ahmad Kirana Store",
  clientNote: "Neighborhood grocery store",
  industry: "Grocery retail",
  location: "Moradabad, Uttar Pradesh, India",
  services: ["Mobile apps"],
  platform: "Android app on Google Play",
  stack: ["Flutter", "Firebase", "Google Maps"],
  year: "October 2025, 4 weeks",
  status: "live",
  liveLink: {
    label: "View on Google Play",
    href: "https://play.google.com/store/apps/details?id=com.abhimgaao.abhiMgaao",
  },
  summary:
    "A grocery-ordering app for a neighborhood kirana store in Moradabad. Customers browse and search, check out with cash on delivery, and follow their order on a map. Delivered in four weeks.",
  problem:
    "How does a single neighborhood store let customers order from their phones and see where their delivery is?",
  approach: [
    {
      label: "Scope",
      title: "Four flows, nothing more",
      body: "Browse and search, cart, checkout with cash on delivery, and order tracking. Anything else waited for a later release.",
      signOff: "Store owner approves the scope",
    },
    {
      label: "Build",
      title: "Show every rupee",
      body: "The cart breaks the price into MRP total, platform charge, delivery fee and discount, so customers see the full amount before they order.",
      signOff: "Lead engineer reviews each build",
    },
    {
      label: "Release",
      title: "Publish under the client's name",
      body: "Released on Google Play under the client's own developer account, YF CodeLabs, four weeks after the start.",
      signOff: "Client approves the store listing",
    },
  ],
  whatWeBuilt: [
    { icon: "search", title: "Browse and search", body: "Category browsing with prices, discount badges and search" },
    { icon: "cart", title: "A clear cart", body: "Cart with a full price breakdown: MRP total, platform charge, delivery fee and discount" },
    { icon: "check", title: "Three-step checkout", body: "Three-step checkout (address, payment, review) with cash on delivery" },
    { icon: "truck", title: "Order tracking", body: "Order tracking with a Google map and a Placed-to-Delivered timeline" },
  ],
  outcomes: [
    { text: "1K+ installs on Google Play", selfReported: false },
    { text: "4.8 rating on Google Play", selfReported: false },
    { text: "Delivered in four weeks, October 2025", selfReported: false },
  ],
  card: { fact: "1K+ installs and a 4.8 rating on Google Play", image: cover },
  media: {
    cover,
    gallery: [
      {
        image: gallery1,
        alt: "abhiMgaao home screen with a search bar, category cards for spices, pulses and beverages with rupee prices and discount badges, and a cart bar.",
      },
      {
        image: gallery2,
        alt: "abhiMgaao cart with brown rice and arhar dal, quantity controls and a price breakdown totaling 300 rupees.",
      },
    ],
  },
  attribution:
    "Delivered by PixelKrafts; technical lead Shuja Ur Rahman. Published under the client's developer account, YF CodeLabs.",
} as const satisfies WorkCase;
