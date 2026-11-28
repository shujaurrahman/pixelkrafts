import type { Offering } from "@/content/types";
import { commonFaq } from "@/content/products/shared";

export const mobileApps = {
  kind: "service",
  slug: "mobile-apps",
  name: "Mobile apps",
  icon: "phone",
  short: "iPhone and Android apps from one codebase, tested on your own phone first.",
  meta: {
    title: "Mobile apps for iPhone and Android, from one codebase",
    description:
      "iPhone and Android apps built once with Flutter. You try a working build on your own phone from Day 2, and it goes to the stores when you approve.",
  },
  hero: {
    eyebrow: "Service",
    heading: "Your business in their pocket.",
    accent: "On iPhone and Android.",
    lede: "We build one app that works on both iPhone and Android. You try it on your own phone early, and it goes to the App Store and Google Play only when you say yes.",
  },
  screen: "mobile",
  problem: {
    heading: "Sound familiar?",
    items: [
      {
        title: "Orders come in by phone and chat",
        body: "Customers call and message to order, and your team writes it all down by hand.",
      },
      {
        title: "Two apps cost twice as much",
        body: "Separate iPhone and Android apps mean double the building and double the fixing.",
      },
      {
        title: "Your last app never shipped",
        body: "Months went by and you never held a working app in your hand.",
      },
    ],
  },
  plain: {
    heading: "In plain words",
    body: "An app is a small shop or tool that lives on your customer's phone. We build it once, and it works on both iPhone and Android. You get a test version on your own phone in the first days, so you see real progress, not promises.",
    points: [
      "One codebase for iPhone and Android",
      "A test build on your own phone from Day 2",
      "Store accounts in your name, not ours",
      "Updates shipped safely after launch",
    ],
  },
  numbers: [
    { value: "1", label: "codebase for iPhone and Android", icon: "code" },
    { value: "Day 2", label: "first test build on your phone", icon: "phone" },
    { value: "4 weeks", label: "a grocery app, start to delivery", icon: "clock" },
  ],
  ships: {
    heading: "What we build",
    items: [
      { icon: "bag", title: "Ordering apps", body: "Customers browse, order, pay and track delivery." },
      { icon: "users", title: "Staff and field apps", body: "Replace paper forms for teams on the move." },
      { icon: "pin", title: "Maps and tracking", body: "Live order tracking and location features." },
      { icon: "bolt", title: "Notifications", body: "Reminders and offers that bring customers back." },
      { icon: "lock", title: "Logins and payments", body: "Safe sign-in and checkout built in." },
      { icon: "star", title: "Store launch", body: "We handle App Store and Google Play submission." },
    ],
  },
  steps: {
    heading: "How we build it",
    items: [
      { when: "Day 1", title: "Map the key screens", body: "What users must be able to do, screen by screen." },
      { when: "Days 2–5", title: "Build on one codebase", body: "A new test build on your phone as each part is ready." },
      { when: "Day 6", title: "Test on real phones", body: "We test on different iPhones and Android phones." },
      { when: "Day 7", title: "Hand over, then the stores", body: "Store submission when you approve, with accounts in your name." },
    ],
  },
  worksWith: ["Flutter", "React Native", "Firebase", "Supabase", "Razorpay", "Google Maps"],
  proof: ["abhimgaao", "malila"],
  faq: [
    {
      q: "Do I need separate apps for iPhone and Android?",
      a: "No. We build one app with Flutter that runs on both, which saves time and money.",
    },
    {
      q: "Who owns the App Store and Google Play accounts?",
      a: "You do. We set them up in your name and hand over the signing keys.",
    },
    commonFaq.tech,
    commonFaq.cost,
    commonFaq.ownership,
  ],
  related: ["web-platforms", "custom-software", "store-engine"],
} as const satisfies Offering;
