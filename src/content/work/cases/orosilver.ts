import shot1 from "@/assets/work/orosilver/gallery-1.webp";
import shot2 from "@/assets/work/orosilver/gallery-2.webp";
import desktop from "@/assets/work/orosilver/page.webp";
import phone from "@/assets/work/orosilver/page-phone.webp";
import type { WorkCase } from "../types";

export const orosilver = {
  slug: "orosilver",
  name: "OroSilver",
  type: "Online store",
  line: "A jewellery store with the offers up front.",
  client: "OroSilver, 92.5 silver and imitation jewellery",
  place: "India",
  year: "2025",
  kinds: ["stores"],
  services: ["web-platforms"],
  industries: ["retail"],
  live: { label: "Visit the store", href: "https://orosilver.in/" },
  look: {
    frame: "site",
    background: "linear-gradient(#5b0f1e, #86203a)",
    dark: true,
    address: "orosilver.in",
    alt: "The OroSilver store: offer banners and jewellery by category, in a browser and on a phone.",
    desktop,
  },
  phone,
  need: "A jewellery seller wanted shoppers to see the offers first and every piece up close.",
  made: "A store with offer banners, sale prices beside the old ones, close-up photos and a wishlist.",
  result: "Shoppers find a deal on the first screen and can save what they like.",
  figures: [],
  inside: ["Offer banners", "Sale prices", "Close-up photos", "Wishlist", "Product search"],
  shots: [
    { image: shot1, alt: "OroSilver's bracelets in a grid, each with its sale price beside the old one." },
    { image: shot2, alt: "A bracelet's page, with its photos, sale price and Add to cart button." },
  ],
  stack: ["WordPress", "WooCommerce", "Elementor"],
  credit: "Store built by Shuja Ur Rahman, Co-Founder & CEO.",
  meta: {
    title: "OroSilver: an online jewellery store",
    description: "An online store for sterling-silver and imitation jewellery in India, with offer banners, sale prices, close-up photos and a wishlist.",
  },
} as const satisfies WorkCase;
