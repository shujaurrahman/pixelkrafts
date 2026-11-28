import coverImage from "@/assets/work/malila/cover.webp";
import gallery1 from "@/assets/work/malila/gallery-1.webp";
import gallery2 from "@/assets/work/malila/gallery-2.webp";
import type { Figure } from "@/content/types";
import type { WorkCase } from "../case-page";

const cover = {
  image: coverImage,
  alt: "Title card from the Malila launch film: 'India eats by the katori.' beside a line drawing of a bowl.",
} satisfies Figure;

export const malila = {
  slug: "malila",
  featured: true,
  meta: {
    title: "Malila & Co.: a nutrition app for India",
    description:
      "An app prototype for a healthy restaurant brand in India: log meals in Indian portions, hit a step goal, earn food at its restaurants. Pre-launch, v0.9.",
  },
  title: "Malila & Co.: a nutrition app built for how India eats",
  client: "Malila & Co.",
  clientNote: "Healthy quick-service restaurant brand",
  industry: "Food and nutrition",
  location: "India",
  services: ["Mobile apps", "Websites & web apps"],
  platform:
    "Installable web app (PWA) for phone and desktop; iPhone and Android apps planned from the same code",
  stack: [
    "HTML",
    "CSS",
    "JavaScript",
    "Web App Manifest",
    "Service worker",
    "BarcodeDetector",
    "ZXing",
    "Open Food Facts API",
    "Web Speech API",
  ],
  year: "2026",
  status: "pre-launch",
  statusNote: "Working prototype (v0.9, sample data) and launch film. No launch date yet.",
  summary:
    "Malila is the nutrition app for Malila & Co., a healthy quick-service restaurant brand in India. People log the day's meals in Indian portions, walk toward a daily step goal, and earn food at Malila & Co. restaurants.",
  problem:
    "How do you make food logging fit how Indian families cook and eat, and reward it with real food?",
  approach: [
    {
      label: "Scope",
      title: "One daily loop",
      body: "The brand guidelines and product plan settle on a single loop: move, log, earn. Every screen in the prototype serves it.",
      signOff: "Client approves the product plan",
    },
    {
      label: "Build",
      title: "Prove the loop before the backend",
      body: "An installable v0.9 runs on sample data with no backend, so the loop can be tried on a real phone before production work starts.",
      signOff: "Lead engineer reviews each build",
    },
    {
      label: "Release",
      title: "Film first, launch when ready",
      body: "A launch film shows the experience. iPhone and Android apps are planned from the same code, and Malila & Co. sets the launch date.",
      signOff: "Client sets the launch date",
    },
  ],
  whatWeBuilt: [
    { icon: "heart", title: "Indian portions", body: "Meal logging in katori, roti and plate portions, as well as grams" },
    { icon: "chat", title: "Typed meals", body: "Typed meals in English or Hinglish, such as \"2 roti, 1 katori dal aur chaas\", read against the app's own food list with no AI needed" },
    { icon: "plus", title: "Tadka adjuster", body: "An oil and ghee (tadka) adjuster that adds the cooking fat a photo can't see" },
    { icon: "search", title: "Barcode scanning", body: "Barcode scanning for packaged food" },
    { icon: "book", title: "Home-cook mode", body: "Home-cook mode: recipes in Hindi with exact grams and numbered steps, read aloud in Hindi" },
    { icon: "cart", title: "Restaurant orders", body: "Restaurant orders that log themselves with the menu's macros" },
    { icon: "chart", title: "The Climb meter", body: "The Climb meter: three bars that echo the logo's M and become the app icon when the day is done" },
    { icon: "phone", title: "Works offline", body: "Offline app shell, install prompt, home-screen shortcuts, and light and dark modes" },
  ],
  outcomes: [
    {
      text: "Pre-launch: an installable prototype (v0.9, sample data) and a launch film. No launch date or usage figures yet.",
      selfReported: false,
    },
  ],
  card: { fact: "Pre-launch: installable prototype v0.9 and launch film", image: cover },
  media: {
    cover,
    // The muted loop cut: the full film stays off the site until the client signs off a
    // public cut.
    video: {
      label: "From the launch film",
      caption: "Some screens in the film differ from the current prototype.",
      loopSrc: "/media/malila-loop.mp4",
      poster: cover,
    },
    gallery: [
      {
        image: gallery1,
        alt: 'Film frame: "Same dal. Different tadka." with cards for four oil levels on a katori of dal.',
      },
      {
        image: gallery2,
        alt: 'Film frame: "Log it in Hinglish." with a typed meal read into separate food rows.',
      },
    ],
  },
  attribution: "PixelKrafts, for Malila & Co.",
} as const satisfies WorkCase;
