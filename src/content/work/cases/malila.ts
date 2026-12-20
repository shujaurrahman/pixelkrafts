import back from "@/assets/work/malila/card-back.webp";
import front from "@/assets/work/malila/card-front.webp";
import cover from "@/assets/work/malila/cover.webp";
import coach from "@/assets/work/malila/screen-coach.webp";
import eat from "@/assets/work/malila/screen-eat.webp";
import recipes from "@/assets/work/malila/screen-recipes.webp";
import rewards from "@/assets/work/malila/screen-rewards.webp";
import today from "@/assets/work/malila/screen-today.webp";
import type { WorkCase } from "../types";

export const malila = {
  slug: "malila",
  name: "Malila & Co.",
  type: "Food and fitness app",
  line: "A food and fitness app for Indian meals. A working prototype.",
  client: "Malila & Co., healthy restaurants",
  place: "India",
  year: "2026",
  kinds: ["apps", "ai"],
  services: ["mobile-apps", "web-platforms"],
  industries: ["restaurants", "healthcare"],
  status: "A working prototype, before launch.",
  look: {
    frame: "scene",
    background:
      "radial-gradient(60% 45% at 50% 36%, rgb(255 176 110 / 0.65), transparent), linear-gradient(#ff8f45, #ff741f 50%, #ee5a08)",
    alt: "Three screens of the Malila app: recipes, the day's steps and meals, and a score for the week.",
    back,
    front,
  },
  need: "A healthy restaurant brand wanted a reason for people to come back. And food apps count in cups, while Indian homes cook in katoris and rotis.",
  made: "An app that logs a meal typed in Hinglish, counts the day's steps and turns both into free bowls from Malila's kitchens.",
  result: "A brand with a working app and a film to show, before it opens.",
  figures: [],
  inside: ["Meals in katoris and rotis", "Log by typing, voice, photo or barcode", "AI coach", "Indian recipes", "Steps and streaks", "Free bowls to unlock", "Order for pickup", "Works offline"],
  screens: [
    { image: today, alt: "Today: 6,020 of 8,000 steps, two of three meals logged, and one free bowl ready to use." },
    { image: recipes, alt: "Recipes: egg bhurji, a fruit and curd bowl, idli and poha, with filters for diet and time." },
    { image: eat, alt: "Eat: a free bowl ready for pickup, and dishes that fit what is left of the day." },
    { image: coach, alt: "Coach: a question about dinner, answered with a meal that fits." },
    { image: rewards, alt: "Rewards: two of three free bowls this week, and points to spend." },
  ],
  shots: [],
  film: {
    label: "From the launch film",
    caption: "Some screens in the film differ from the current prototype.",
    loopSrc: "/media/malila-loop.mp4",
    poster: { image: cover, alt: "Title card from the launch film: India eats by the katori." },
  },
  stack: ["Next.js", "React", "TypeScript", "Supabase", "Dexie", "Service worker"],
  credit: "PixelKrafts, for Malila & Co.",
  photos: [
    { label: "Egg bhurji by Praveen, CC BY 2.0", href: "https://commons.wikimedia.org/wiki/File:Spicy_egg_bhurji_@_the_eggfactory.jpg" },
    { label: "Fruit and curd bowl by T.Tseng, CC BY 2.0", href: "https://commons.wikimedia.org/wiki/File:Yogurt,_fruit,_granola_bowl_(34999358091).jpg" },
    { label: "Idli by Soumya dey, CC BY-SA 3.0", href: "https://commons.wikimedia.org/wiki/File:Idli_Sambar.JPG" },
    { label: "Kanda poha by rovingI, CC BY 2.0", href: "https://www.flickr.com/photos/70522326@N00/305698269" },
    { label: "Peanuts by Sanjay Acharya, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Roasted_Peanuts_with_shell.jpg" },
    { label: "Soya curry by Keerthinellikkalaya, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Soya_chunks_takkali_curry.jpg" },
    { label: "Khichdi by Mrudit161187, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:MoongDal_Khichdi.jpg" },
  ],
  meta: {
    title: "Malila & Co.: a food and fitness app for Indian meals",
    description:
      "A food and fitness app for a healthy restaurant brand: log meals in katoris and Hinglish, walk, and unlock free bowls. A working prototype, before launch.",
  },
} as const satisfies WorkCase;
