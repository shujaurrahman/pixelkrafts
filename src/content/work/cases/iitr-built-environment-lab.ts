import coverImage from "@/assets/work/iitr-built-environment-lab/cover.webp";
import gallery1Image from "@/assets/work/iitr-built-environment-lab/gallery-1.webp";
import type { Figure } from "@/content/types";
import type { WorkCase } from "../case-page";

const cover = {
  image: coverImage,
  alt: 'Built Environment Laboratory website home page, "Welcome to Built Environment Laboratory", with a photo of lab computers.',
} satisfies Figure;

const gallery1 = {
  image: gallery1Image,
  alt: "The lab site's \"Research Areas\" section: cards for each area the lab works on.",
} satisfies Figure;

export const iitrBuiltEnvironmentLab = {
  slug: "iitr-built-environment-lab",
  featured: false,
  meta: {
    title: "IIT Roorkee lab: fatigue research and website",
    description:
      "For IIT Roorkee's Built Environment Lab: a comparison of ML models that detect fatigue from eye blinks, for building automation, plus the lab website.",
  },
  title: "IIT Roorkee Built Environment Lab: fatigue-detection research and a lab website",
  client: "Built Environment Lab, IIT Roorkee",
  clientNote: "Department of Architecture and Planning",
  industry: "Academic research",
  location: "Roorkee, India",
  // Only the website is a service we sell; the model comparison was research.
  services: ["Websites & web apps"],
  platform: "Machine-learning research and a website",
  stack: [
    "Python",
    "OpenCV",
    "scikit-learn",
    "TensorFlow",
    "Next.js",
    "React",
    "Tailwind CSS",
    "Vercel",
  ],
  year: "January–March 2025",
  status: "live",
  statusNote: "The website is live; the research is unpublished.",
  liveLink: { label: "Visit the lab site", href: "https://builtandenvironmentlab.vercel.app/" },
  summary:
    "During a research internship at IIT Roorkee, our co-founder compared machine-learning models that detect fatigue from eye blinks, for use in building automation, and built the lab's website.",
  problem:
    "Which machine-learning model detects fatigue from eye blinks most accurately, for use in building automation?",
  approach: [
    {
      label: "Scope",
      title: "Define the comparison",
      body: "Candidate models for eye-blink fatigue detection, compared for building automation.",
      signOff: "Lab supervisor approves the research plan",
    },
    {
      label: "Build",
      title: "Train and compare",
      body: "Models built and compared in Python with OpenCV, scikit-learn and TensorFlow.",
      signOff: "Lab supervisor reviews the results",
    },
    {
      label: "Release",
      title: "Put the lab online",
      body: "The lab's website on Next.js and Vercel, with a video hero that grows as you scroll and nine research-area cards.",
      signOff: "Lab approves go-live",
    },
  ],
  whatWeBuilt: [
    { icon: "eye", title: "Fatigue detection study", body: "A comparison of machine-learning models for eye-blink fatigue detection" },
    { icon: "browser", title: "The lab's website", body: "The lab's website, with a scroll-growing video hero and nine research-area cards" },
  ],
  outcomes: [
    {
      text: "95% accuracy detecting fatigue from eye blinks (unpublished research)",
      selfReported: true,
    },
    { text: "Lab website live on Vercel", selfReported: false },
  ],
  card: { fact: "95% accuracy detecting fatigue from eye blinks (unpublished)", image: cover },
  media: { cover, gallery: [gallery1] },
  attribution:
    "Built by our co-founder Shuja Ur Rahman during a research internship at IIT Roorkee (January to March 2025).",
} as const satisfies WorkCase;
