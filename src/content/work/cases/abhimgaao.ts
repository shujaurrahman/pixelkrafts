import home from "@/assets/work/abhimgaao/gallery-1.webp";
import cart from "@/assets/work/abhimgaao/gallery-2.webp";
import type { WorkCase } from "../types";

export const abhimgaao = {
  slug: "abhimgaao",
  name: "abhiMgaao",
  type: "Android app",
  line: "A grocery app for a neighbourhood store in Moradabad.",
  client: "Kamal Ahmad Kirana Store",
  place: "Moradabad, India",
  year: "October 2025",
  kinds: ["apps"],
  services: ["mobile-apps"],
  industries: ["retail"],
  live: { label: "See it on Google Play", href: "https://play.google.com/store/apps/details?id=com.abhimgaao.abhiMgaao" },
  tint: "#cfe3da",
  look: {
    frame: "phones",
    alt: "Two screens of the abhiMgaao app: groceries with prices, and a cart.",
    screens: [home, cart],
  },
  need: "One local store wanted its customers to order from their phones and see where the delivery is.",
  made: "An Android app to browse, order in three steps, pay cash on delivery and follow the order on a map.",
  result: "From first call to Google Play in four weeks, and people rate it well.",
  figures: [
    { value: "1K+", label: "installs on Google Play" },
    { value: "4.8", label: "rating on Google Play" },
    { value: "4 weeks", label: "from start to launch" },
  ],
  inside: ["Browse and search", "Clear price breakdown", "Three-step checkout", "Cash on delivery", "Live order map"],
  shots: [],
  stack: ["Flutter", "Firebase", "Google Maps"],
  credit: "Delivered by PixelKrafts; technical lead Shuja Ur Rahman. Published under the client's developer account, YF CodeLabs.",
  meta: {
    title: "abhiMgaao: a grocery app for a local store",
    description: "An Android grocery app for a neighbourhood store in Moradabad, built in four weeks. 1K+ installs and a 4.8 rating on Google Play.",
  },
} as const satisfies WorkCase;
