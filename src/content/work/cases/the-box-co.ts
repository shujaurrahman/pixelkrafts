import coverImage from "@/assets/work/the-box-co/cover.webp";
import gallery1 from "@/assets/work/the-box-co/gallery-1.webp";
import gallery2 from "@/assets/work/the-box-co/gallery-2.webp";
import type { CaseStudy, Figure } from "@/content/types";

const cover = {
  image: coverImage,
  alt: 'The Box Co home page, headed "Boxes cut to your size. And everything that fills them.", with a catalogue search bar, Browse the catalogue and Get a quote buttons, and two box photos set into the heading.',
} satisfies Figure;

export const theBoxCo = {
  slug: "the-box-co",
  featured: false,
  meta: {
    title: "The Box Co: a packaging factory's online store",
    description:
      "theboxco.co.in for The Box Co, a packaging maker in Girgaon, Mumbai: per-piece rates and minimums on every product, stock by size, Razorpay and quotes.",
  },
  title: "The Box Co: a packaging factory's rates and minimums, on every product page",
  client: "The Box Co",
  clientNote: "Packaging manufacturer in Girgaon, Mumbai, since 2001",
  industry: "Packaging for food and gifting brands",
  location: "Mumbai, India",
  services: ["Websites & web apps"],
  platform: "Online store and quote requests",
  stack: ["PHP", "Razorpay", "LiteSpeed on Hostinger"],
  year: "2026",
  status: "live",
  liveLink: { label: "Visit the store", href: "https://theboxco.co.in/" },
  summary:
    "The Box Co makes boxes, hampers and packaging in its own factory in Girgaon, Mumbai, for bakers, mithai shops, chocolatiers and gifting brands. theboxco.co.in shows every product with its per-piece rate and minimum order, takes orders online, and takes quote requests for custom printed work.",
  problem:
    "How does a packaging factory let buyers see real rates, minimums and stock for each size, and order online, without a phone call first?",
  approach: [
    {
      label: "Scope",
      title: "The whole catalogue, in ranges",
      body: "Six ranges, from bakery boxes and chocolate and mithai boxes to hampers, luxury boxes, jars and accessories, and a bespoke range, each split into smaller groups.",
      signOff: "Client approves the written scope",
    },
    {
      label: "Build",
      title: "Rates, minimums and stock on the page",
      body: "Each product shows its per-piece rate, minimum order and stock for every size, with options for colour, paper and finish, and a shipping estimate by weight before it goes in the cart.",
      signOff: "Lead engineer reviews each preview",
    },
    {
      label: "Release",
      title: "Order online, or ask for a quote",
      body: "Stock lines go through the cart and a Razorpay checkout. Custom printed work is quoted per job, through a quote form or WhatsApp.",
      signOff: "Client approves go-live",
    },
  ],
  whatWeBuilt: [
    "An online store in PHP, with accounts, orders, a wishlist and a cart",
    "A catalogue in six ranges, with filters for group, price per piece and stock, and sorting",
    "Product pages with a rate for every size, minimum order, stock count, and options for colour, paper and finish",
    "A shipping estimate by weight on each product page, by courier or by transport",
    "Search by name, size or cavity",
    "Checkout through Razorpay, with signed-in accounts",
    "A bespoke range quoted per job, with quote requests by form or WhatsApp",
  ],
  outcomes: [{ text: "Live at theboxco.co.in", selfReported: false }],
  card: { fact: "Per-piece rates, minimums and stock shown for every size", image: cover },
  media: {
    cover,
    gallery: [
      {
        image: gallery1,
        alt: "Product page for Collapsible Magnet Boxes: a photo of a green box with gold lotus print, the rate of ₹65.00 per piece before GST, 297 pieces in stock, and choices for size, colour, paper and finish.",
      },
      {
        image: gallery2,
        alt: "The Chocolate & Mithai range page: 60 lines from ₹9.00 per piece, group tabs, a filter for range and price per piece, and photos of printed sweet boxes.",
      },
    ],
  },
  attribution: "Store built by Shuja Ur Rahman, Co-Founder & Technical Lead.",
} as const satisfies CaseStudy;
