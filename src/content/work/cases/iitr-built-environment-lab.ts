import cover from "@/assets/work/iitr-built-environment-lab/cover.webp";
import shot1 from "@/assets/work/iitr-built-environment-lab/gallery-1.webp";
import type { WorkCase } from "../types";

export const iitrBuiltEnvironmentLab = {
  slug: "iitr-built-environment-lab",
  name: "IIT Roorkee lab",
  type: "Website and AI research",
  line: "A lab's website, and research that spots tiredness from eye blinks.",
  client: "Built Environment Lab, IIT Roorkee",
  place: "Roorkee, India",
  year: "Early 2025",
  kinds: ["websites", "ai"],
  services: ["web-platforms"],
  industries: ["education"],
  live: { label: "Visit the lab's site", href: "https://builtandenvironmentlab.vercel.app/" },
  look: {
    frame: "site",
    background: "linear-gradient(#e8f0e8, #b9cebc)",
    address: "builtandenvironmentlab.vercel.app",
    alt: "The Built Environment Laboratory's website, with a photo of the lab.",
    desktop: cover,
  },
  need: "The lab wanted to know which AI model spots tiredness best, and it had no website.",
  made: "A study that compared the models on eye blinks, and a website for the lab's nine research areas.",
  result: "The best model was right 95 times in 100, and the lab is online. The study is not published yet.",
  figures: [
    { value: "95%", label: "accuracy of the best model", ours: true },
    { value: "9", label: "research areas online" },
  ],
  inside: ["Blink detection", "Models compared", "Lab website"],
  shots: [{ image: shot1, alt: "The lab's research areas, one card for each." }],
  stack: ["Python", "OpenCV", "scikit-learn", "TensorFlow", "Next.js", "Tailwind CSS"],
  credit: "Built by our co-founder Shuja Ur Rahman during a research internship at IIT Roorkee (January to March 2025).",
  meta: {
    title: "IIT Roorkee lab: a website and AI research",
    description: "A website for the Built Environment Lab at IIT Roorkee, and a study of which AI model best spots tiredness from eye blinks.",
  },
} as const satisfies WorkCase;
