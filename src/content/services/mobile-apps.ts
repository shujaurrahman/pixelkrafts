import { commonFaq } from "@/content/products/shared";
import { buildEngage, handoverBase } from "./shared";
import type { Service } from "./types";

export const mobileApps = {
  kind: "service",
  slug: "mobile-apps",
  name: "Mobile apps",
  icon: "phone",
  short: "iPhone and Android apps from one codebase, tested on your own phone first.",
  meta: {
    title: "Mobile app development for iPhone and Android",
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
        icon: "chat",
        title: "Orders come in by phone and chat",
        body: "Customers call and message to order, and your team writes it all down by hand.",
        fix: "An app where customers order, pay and track on their own.",
      },
      {
        icon: "layers",
        title: "Two apps cost twice as much",
        body: "Separate iPhone and Android apps mean double the building and double the fixing.",
        fix: "One Flutter codebase that runs on iPhone and Android.",
      },
      {
        icon: "clock",
        title: "Your last app never shipped",
        body: "Months went by and you never held a working app in your hand.",
        fix: "A test build on your own phone from Day 2.",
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
  flow: {
    heading: "How the app connects to your business",
    lede: "One app on both kinds of phone, talking to one backend that your team runs.",
    inputs: {
      label: "Who uses it",
      items: [
        { icon: "phone", label: "Customers on iPhone" },
        { icon: "phone", label: "Customers on Android" },
        { icon: "users", label: "Staff in the field" },
      ],
    },
    core: {
      label: "Your app",
      title: "One codebase, both stores",
      tiles: [
        { icon: "lock", label: "Sign-in and payments" },
        { icon: "pin", label: "Maps and tracking" },
        { icon: "bolt", label: "Notifications" },
        { icon: "database", label: "One backend" },
      ],
    },
    outputs: {
      label: "What you get",
      items: [
        { icon: "cart", label: "Orders in your admin" },
        { icon: "truck", label: "Delivery status for customers" },
        { icon: "mail", label: "Offers and reminders sent" },
        { icon: "chart", label: "Sales on one screen" },
      ],
    },
  },
  audience: {
    heading: "Who it is for",
    lede: "Businesses whose customers or teams live on their phones.",
    items: [
      { icon: "bag", title: "Shops and D2C brands", body: "Repeat orders, offers and loyalty in your own app." },
      { icon: "users", title: "Field and sales teams", body: "Visits, orders and photos captured on the move." },
      { icon: "graduation", title: "Schools and coaching", body: "Classes, homework and notices for students and parents." },
      { icon: "heart", title: "Clinics and wellness", body: "Bookings, reports and reminders for patients." },
      { icon: "truck", title: "Logistics and delivery", body: "Driver apps with routes, proof of delivery and status." },
      { icon: "compass", title: "Founders with an app idea", body: "A first version you can put in the stores and test." },
    ],
  },
  handover: {
    ...handoverBase,
    tree: [
      { name: "repository/", description: "One codebase for iPhone and Android" },
      { name: "app-store", description: "Your listing, in your Apple developer account" },
      { name: "google-play", description: "Your listing, in your Google Play account" },
      { name: "signing-keys", description: "The keys that publish updates, moved to you" },
      { name: "backend", description: "Running on hosting in your name" },
      { name: "docs/", description: "How to build, test and release an update" },
    ],
    list: [
      { title: "Store submission handled for you" },
      { title: "Test results on iPhone and Android phones" },
      { title: "A walkthrough of the admin for your team" },
    ],
  },
  engage: buildEngage,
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
} as const satisfies Service;
