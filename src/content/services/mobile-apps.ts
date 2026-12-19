import { commonFaq } from "@/content/common-faq";
import type { Service } from "@/content/types";

export const mobileApps = {
  kind: "service",
  slug: "mobile-apps",
  name: "Mobile apps",
  icon: "phone",
  screen: "mobile",
  short: "iPhone and Android apps, built once and tested on your own phone first.",
  meta: {
    title: "Mobile app development for iPhone and Android",
    description:
      "iPhone and Android apps built once with Flutter. You try a working build on your own phone early, and it goes to the stores when you approve.",
  },
  hero: {
    heading: "Your business in their pocket.",
    accent: "On iPhone and Android.",
    lede: "One app for both. You try it on your own phone before anyone else does.",
  },
  inside: [
    {
      title: "Ordering apps",
      body: "Browse, pay and track.",
      visual: { kind: "track", stages: ["Order placed", "Packed", "On the way"] },
    },
    {
      title: "Staff and field apps",
      body: "No more paper forms.",
      visual: { kind: "scan", source: "Site visit form", fields: ["Photo", "Location", "Signature"] },
    },
    {
      title: "Live maps",
      body: "See where every order is.",
      visual: { kind: "flow", from: ["The shop", "The rider"], to: ["One live map"] },
    },
    {
      title: "Notifications",
      body: "Bring customers back.",
      visual: { kind: "notice", icon: "bolt", title: "Your order is ready", note: "Tap to see the details", status: "Now" },
    },
    {
      title: "Logins and payments",
      body: "Safe sign-in and checkout.",
      visual: { kind: "grid", label: "Pay with", items: ["UPI", "Card", "Wallet", "Cash"], picked: 0 },
    },
    {
      title: "Store launch",
      body: "We handle both app stores.",
      visual: { kind: "flow", from: ["Your app"], to: ["App Store", "Google Play"] },
    },
  ],
  faq: [
    {
      q: "Do I need separate apps for iPhone and Android?",
      a: "No. We build one app that runs on both, which saves time and money.",
    },
    {
      q: "Who owns the app store accounts?",
      a: "You do. We set them up in your name and hand over the signing keys.",
    },
    commonFaq.cost,
  ],
} as const satisfies Service;
