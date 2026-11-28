import coverImage from "@/assets/work/edificio-construction/cover.webp";
import gallery1 from "@/assets/work/edificio-construction/gallery-1.webp";
import gallery2 from "@/assets/work/edificio-construction/gallery-2.webp";
import gallery3 from "@/assets/work/edificio-construction/gallery-3.webp";
import phoneImage from "@/assets/work/edificio-construction/phone.webp";
import type { Figure } from "@/content/types";
import type { WorkCase } from "../case-page";

const cover = {
  image: coverImage,
  alt: 'edificiocmi.com home page with a construction-site photo, the headline "Building the Future" and orange accents.',
} satisfies Figure;

const phone = {
  image: phoneImage,
  alt: "edificiocmi.com on a phone: the \"Building the Future\" hero over a project photo.",
} satisfies Figure;

export const edificioConstruction = {
  slug: "edificio-construction",
  featured: false,
  meta: {
    title: "Edificio: a site for a design-build firm",
    description:
      "edificiocmi.com for a design-build firm in Mississauga, Saint John and Atlanta: a page per featured job, a 44-photo gallery and a PDF catalog.",
  },
  title: "Edificio Construction: a project-led site for a design-build firm",
  client: "Edificio Construction Management Inc.",
  clientNote: "Design-build and construction management",
  industry: "Construction",
  location: "Mississauga and Saint John, Canada; Atlanta, US",
  services: ["Websites & web apps"],
  platform: "Website",
  stack: ["PHP 8.2", "Bootstrap 5", "JavaScript", "Swiper", "GLightbox", "CSS", "Bunny CDN"],
  year: "2026, with ongoing support",
  status: "live",
  liveLink: { label: "Visit the site", href: "https://edificiocmi.com/" },
  summary:
    "edificiocmi.com replaced a WordPress site for a design-build firm working in Canada and the US. Each featured job has its own page, and every page loads only what it needs.",
  problem:
    "How does a construction firm show its finished work clearly, on a site that stays quick on any connection?",
  approach: [
    {
      label: "Scope",
      title: "Keep every old link working",
      body: "Clean URLs, with permanent redirects from the old .php addresses, so existing links and search results still land.",
      signOff: "Client approves the page map",
    },
    {
      label: "Build",
      title: "One template per job",
      body: "A page for each featured job from one template, plus a 44-photo gallery and a PDF catalog.",
      signOff: "Lead engineer reviews each preview",
    },
    {
      label: "Release",
      title: "Load only what each page needs",
      body: "The hero still loads first. The hero film waits until the page is idle or the visitor interacts, and is skipped on Data Saver, 2G and reduced-motion settings.",
      signOff: "Client approves go-live",
    },
  ],
  whatWeBuilt: [
    { icon: "code", title: "A rebuilt site", body: "edificiocmi.com in PHP 8.2 and Bootstrap 5, with clean URLs and redirects from the old addresses" },
    { icon: "building", title: "Project pages", body: "A page for each featured job, from one template" },
    { icon: "book", title: "Gallery and catalog", body: "A 44-photo gallery and a PDF catalog" },
    { icon: "bolt", title: "Fast media", body: "Photos, hero film and catalog served from Bunny CDN, with each page loading only the scripts and styles it uses" },
  ],
  outcomes: [
    { text: "57 of the home page's 59 images load only as visitors scroll", selfReported: false },
    { text: "Live, with ongoing IT partner support (as of March 2026)", selfReported: false },
  ],
  card: { fact: "57 of 59 home-page images load only as you scroll", image: cover },
  screens: { phone },
  media: {
    cover,
    gallery: [
      {
        image: gallery1,
        alt: "Edificio services grid: general contracting, design-build, pre-construction, project management, sustainable building and safety.",
      },
      {
        image: gallery2,
        alt: 'Edificio section "Building With Precision and Trust" with four tabs beside a photo of a finished restaurant interior.',
      },
      {
        image: gallery3,
        alt: 'Edificio "Industries We Work With" grid of twelve sectors, from hospitality and clinics to schools and custom homes.',
      },
    ],
  },
  attribution:
    "Delivered by PixelKrafts, with ongoing IT partner support. Built by Shuja Ur Rahman, Co-Founder & Technical Lead.",
} as const satisfies WorkCase;
