import back from "@/assets/work/abhimgaao/card-back.webp";
import front from "@/assets/work/abhimgaao/card-front.webp";
import browse from "@/assets/work/abhimgaao/screen-browse.webp";
import cart from "@/assets/work/abhimgaao/screen-cart.webp";
import placed from "@/assets/work/abhimgaao/screen-placed.webp";
import track from "@/assets/work/abhimgaao/screen-track.webp";
import type { WorkCase } from "../types";

export const abhimgaao = {
  slug: "abhimgaao",
  name: "abhiMgaao",
  type: "Android app",
  line: "A grocery app for a neighbourhood store in Moradabad. Live on Google Play, rated 4.8.",
  client: "Kamal Ahmad Kirana Store",
  place: "Moradabad, India",
  year: "October 2025",
  kinds: ["apps"],
  services: ["mobile-apps"],
  industries: ["retail"],
  live: { label: "See it on Google Play", href: "https://play.google.com/store/apps/details?id=com.abhimgaao.abhiMgaao" },
  look: {
    frame: "scene",
    background:
      "radial-gradient(60% 45% at 76% 38%, rgb(108 168 148 / 0.45), transparent), linear-gradient(#17392f, #1f4a3d 50%, #2f6453)",
    dark: true,
    alt: "The abhiMgaao app on tilted phones: groceries with prices, and an order on the map.",
    back,
    front,
    clearLeft: true,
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
  screens: [
    { image: browse, alt: "Spices, pulses and drinks with their prices, and a cart button showing three items." },
    { image: cart, alt: "A cart with rice and dal, the price broken down, and free delivery." },
    { image: placed, alt: "The order placed, with what was bought and what to pay on delivery." },
    { image: track, alt: "The order on a map, with each step of the delivery below it." },
  ],
  shots: [],
  stack: ["Flutter", "Firebase", "Google Maps"],
  credit: "Delivered by PixelKrafts; technical lead Shuja Ur Rahman. Published under the client's developer account, YF CodeLabs.",
  meta: {
    title: "abhiMgaao: a grocery app for a local store",
    description: "An Android grocery app for a neighbourhood store in Moradabad, built in four weeks. 1K+ installs and a 4.8 rating on Google Play.",
  },
} as const satisfies WorkCase;
