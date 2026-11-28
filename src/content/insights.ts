import type { StaticImageData } from "next/image";
import aiJobsCover from "@/assets/insights/is-ai-replacing-it-jobs-in-india-the-truth-behind-2026-layoffs.webp";
import marketResearchCover from "@/assets/insights/market-research-for-ecommerce-business-turn-data-into-revenue.webp";
import websitesCover from "@/assets/insights/why-most-business-websites-fail-in-india-and-how-to-fix-it-in-2026.webp";
import type { Block } from "@/content/blocks";
import { nextSteps } from "@/content/global";
import type { Cta, Hero, NextSteps, PageMeta } from "@/content/types";

type Insight = {
  slug: string;
  title: string;
  // Search titles stay within about 60 characters with " · PixelKrafts" added.
  meta: PageMeta;
  excerpt: string;
  author: string;
  categories: readonly string[];
  // ISO date and time in UTC. Pages show the date in India, which can be a day later.
  published: string;
  // The body's word count at 200 words a minute, rounded up.
  readMinutes: number;
  // The legacy artwork, shown only at the top of the article. Cards draw a
  // brand cover from the topic and coverTone instead.
  cover: { image: StaticImageData; alt: string };
  coverTone: "ink" | "tint";
  // True when the copy deck rates the artwork weak: the article shows none,
  // and the file stays for a swap.
  typographicCover: boolean;
  blocks: readonly Block[];
};

// Newest first, except the legacy eCommerce post, which is off the site's
// subject (AI and software) and goes last.
export const insights = [
  {
    slug: "why-most-business-websites-fail-in-india-and-how-to-fix-it-in-2026",
    title: "Why most business websites fail in India (and how to fix it in 2026)",
    meta: {
      title: "Why business websites in India fail",
      description:
        "Why most business websites in India fail to bring in leads: design over strategy, no clear call to action, slow and desktop-only pages, and the fixes.",
    },
    excerpt: "In today’s digital world, having a website is easy — but getting results from it is hard. Most business websites in India don’t fail because of poor design but because they are built without a clear strategy.",
    author: "PixelKrafts Team",
    categories: ["Web Development"],
    published: "2026-04-18T08:09:00.000Z",
    readMinutes: 4,
    cover: {
      image: websitesCover,
      alt: "Illustration of a man in a neon-lit office comparing two monitors: a cluttered red and green website on one and a clean, minimal website on the other.",
    },
    coverTone: "ink",
    typographicCover: true,
    blocks: [
      { type: "heading", level: 2, text: "Introduction: The Website Illusion" },
      { type: "paragraph", spans: ["Most business owners believe that once their website is live, customers will automatically start coming in."] },
      { type: "paragraph", spans: ["But that’s not how it works."] },
      { type: "paragraph", spans: ["In reality, a website without a clear purpose is just a digital poster. It may look good, but it doesn’t generate leads or sales. In 2026, successful websites are not just visually appealing — they are designed to guide users and convert them into customers."] },
      {
        type: "paragraph",
        spans: [
          "You can see real examples of high-performing websites here:\n",
          { text: "PixelKrafts' Portfolio", href: "/work" },
        ],
      },
      { type: "heading", level: 2, text: "1. The Biggest Mistake: Design Over Strategy" },
      { type: "paragraph", spans: ["A common mistake businesses make is focusing too much on design. They invest in animations, colors, and layouts but completely ignore how users actually interact with the website."] },
      { type: "paragraph", spans: ["When a visitor lands on your site, they should instantly understand what you do and how you can help them. If that clarity is missing, they leave within seconds."] },
      { type: "paragraph", spans: ["A good website doesn’t just look attractive — it communicates clearly and quickly."] },
      { type: "heading", level: 2, text: "2. No Clear Call-To-Action (CTA)" },
      { type: "paragraph", spans: ["Many websites fail because they don’t tell users what to do next."] },
      { type: "paragraph", spans: ["Visitors might scroll, read a bit, and then leave—simply because there is no clear direction. A strong call-to-action guides users toward taking the next step, whether it’s contacting you, booking a service, or requesting a quote."] },
      { type: "paragraph", spans: ["Without a CTA, even high traffic becomes useless."] },
      { type: "heading", level: 2, text: "3. Slow Speed = Lost Customers" },
      { type: "paragraph", spans: ["Speed plays a crucial role in user experience. If your website takes too long to load, users won’t wait."] },
      { type: "paragraph", spans: ["Studies show that most visitors leave if a website takes more than a few seconds to open. This not only affects your conversions but also your search rankings."] },
      { type: "paragraph", spans: ["Optimizing images, using fast hosting, and keeping the design clean can significantly improve performance."] },
      { type: "heading", level: 2, text: "4. Not Mobile Optimized" },
      { type: "paragraph", spans: ["In India, the majority of users browse websites on their phones. Yet, many businesses still design their websites primarily for desktop users."] },
      { type: "paragraph", spans: ["This creates a poor experience on mobile devices — text becomes hard to read, buttons are difficult to click, and layouts often break."] },
      { type: "paragraph", spans: ["A modern website must be designed with a mobile-first approach to ensure smooth usability across all devices."] },
      { type: "heading", level: 2, text: "5. No SEO = No Visibility" },
      { type: "paragraph", spans: ["A website without SEO is like opening a shop in the middle of nowhere."] },
      { type: "paragraph", spans: ["If your website is not optimized for search engines, people simply won’t find it. This is why many businesses struggle to get traffic despite having a well-designed website."] },
      { type: "paragraph", spans: ["Basic SEO practices like using the right keywords, proper headings, and consistent content (such as blogs) can make a huge difference."] },
      { type: "heading", level: 2, text: "6. Weak Content = No Trust" },
      { type: "paragraph", spans: ["Content is what builds trust."] },
      { type: "paragraph", spans: ["If your website has generic or unclear content, visitors won’t feel confident about your business. They want to know who you are, what you offer, and why they should choose you."] },
      {
        type: "paragraph",
        spans: [
          "If you want to see how professional websites build trust through design and content, check this:\n",
          { text: "View PixelKrafts' Work", href: "/work" },
        ],
      },
      { type: "paragraph", spans: ["Adding real examples, testimonials, and clear benefits helps establish credibility and increases the chances of conversion."] },
      { type: "heading", level: 2, text: "7. No Automation = Missed Opportunities" },
      { type: "paragraph", spans: ["Many businesses lose potential customers simply because they don’t capture or respond to leads effectively."] },
      { type: "paragraph", spans: ["A website should not just display information — it should actively collect leads and engage users. Features like contact forms, WhatsApp integration, and automated responses can significantly improve conversions."] },
      { type: "heading", level: 2, text: "8. The Real Truth: Strategy Matters More Than Design" },
      { type: "paragraph", spans: ["At the end of the day, websites don’t fail because they look bad."] },
      { type: "paragraph", spans: ["They fail because they are built without a clear goal."] },
      { type: "paragraph", spans: ["A high-performing website is designed with a purpose — to attract visitors, engage them, and convert them into customers."] },
      { type: "heading", level: 2, text: "9. What Works in 2026" },
      { type: "paragraph", spans: ["Websites that succeed in 2026 focus on simplicity, clarity, and performance."] },
      { type: "paragraph", spans: ["They are fast, mobile-friendly, and built around user experience. They also use modern tools like AI and automation to deliver better results with less effort."] },
      { type: "heading", level: 2, text: "10. The Role of PixelKrafts" },
      { type: "paragraph", spans: ["At PixelKrafts, the approach is different."] },
      { type: "paragraph", spans: ["Instead of just designing websites, the focus is on building systems that generate results."] },
      {
        type: "paragraph",
        spans: [
          "Explore our latest projects and see how we help businesses grow:\n",
          { text: "Explore PixelKrafts' Portfolio", href: "/work" },
        ],
      },
      { type: "paragraph", spans: ["From conversion-focused layouts to AI-powered integrations, every element is designed to help businesses scale."] },
      { type: "heading", level: 2, text: "Conclusion: Build for Results, Not Just Looks" },
      { type: "paragraph", spans: ["A website is one of the most powerful tools for any business — but only if it is built correctly."] },
      { type: "paragraph", spans: ["If your website is not generating leads or sales, the problem is not the internet — it’s the strategy behind it."] },
      { type: "paragraph", spans: ["Fix the strategy, and the results will follow."] },
      { type: "heading", level: 2, text: "Ready to Build a Website That Actually Works?" },
      { type: "paragraph", spans: ["If you want a website that:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "Attracts the right audience",
          "Converts visitors into customers",
          "Helps your business grow",
        ],
      },
      {
        type: "paragraph",
        spans: [
          { text: "Start here:", bold: true },
          "\n",
          { text: "Visit PixelKrafts", href: "/work" },
        ],
      },
    ],
  },
  {
    slug: "is-ai-replacing-it-jobs-in-india-the-truth-behind-2026-layoffs",
    title: "Is AI replacing IT jobs in India? The truth behind 2026 layoffs",
    meta: {
      title: "Is AI replacing IT jobs in India?",
      description:
        "How AI is changing IT work in India in 2026: the end of the billable hour, fewer junior roles, the skills now in demand and how developers can adapt.",
    },
    excerpt: "AI is transforming the IT industry in India. But is it really replacing jobs—or reshaping them? Discover the real truth behind layoffs, skill shifts, and future opportunities in 2026.",
    author: "PixelKrafts Team",
    categories: ["AI & Automation"],
    published: "2026-04-17T18:51:00.000Z",
    readMinutes: 3,
    cover: {
      image: aiJobsCover,
      alt: 'Illustration titled "AI vs IT Jobs: What\'s Changing in 2026?" showing a man in a suit and a humanoid robot facing each other across laptops, with a PixelKrafts wordmark in the corner.',
    },
    coverTone: "tint",
    typographicCover: true,
    blocks: [
      { type: "heading", level: 2, text: "Introduction: The Ghost in the Machine" },
      { type: "paragraph", spans: ["For decades, the Indian IT sector worked on a predictable model—write code, log hours, and bill clients."] },
      { type: "paragraph", spans: ["But in 2026, that model is breaking."] },
      {
        type: "paragraph",
        spans: [
          "AI tools can now complete tasks in minutes that once took hours. This shift is not just about efficiency — it’s about ",
          { text: "redefining value", bold: true },
          ".",
        ],
      },
      {
        type: "paragraph",
        spans: [
          "We are no longer trading time.\nWe are trading ",
          { text: "outcomes", bold: true },
          ".",
        ],
      },
      { type: "heading", level: 2, text: '1. The Death of the "Billable Hour" Model' },
      { type: "paragraph", spans: ["The most uncomfortable truth is rarely discussed—the traditional pricing model is collapsing."] },
      { type: "paragraph", spans: ["In the past:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "Developers billed clients based on hours worked",
          "More time meant more revenue",
        ],
      },
      { type: "paragraph", spans: ["Now:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "AI now does many routine tasks much faster",
          "Clients expect faster delivery at lower costs",
        ],
      },
      { type: "heading", level: 3, text: "The AI Efficiency Paradox" },
      { type: "paragraph", spans: ["If a task that took 8 hours is completed in 10 minutes, what exactly are companies charging for?"] },
      { type: "heading", level: 3, text: "The Result" },
      { type: "paragraph", spans: ["We are seeing a shift toward the following:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "Fixed pricing",
          "Outcome-based delivery",
        ],
      },
      { type: "heading", level: 2, text: '2. Why 2026 is the Year of the "Hard Reset"' },
      { type: "paragraph", spans: ["This isn’t just another technological upgrade — it’s a reset of the entire system."] },
      { type: "heading", level: 3, text: "A. The Junior Developer Crisis" },
      { type: "paragraph", spans: ["Entry-level roles are shrinking rapidly."] },
      { type: "paragraph", spans: ["Tasks like:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "Basic coding",
          "Testing",
          "Debugging",
        ],
      },
      { type: "paragraph", spans: ["Are increasingly handled by AI tools."] },
      { type: "paragraph", spans: ["Companies are hiring fewer freshers because AI can already perform a large portion of entry-level work."] },
      { type: "heading", level: 3, text: "B. Legacy Skill Stagnation" },
      { type: "paragraph", spans: ["A significant portion of the workforce is still dependent on:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "Outdated technologies",
          "Manual workflows",
          "Repetitive coding",
        ],
      },
      { type: "paragraph", spans: ["These skills are losing relevance."] },
      { type: "paragraph", spans: ["Meanwhile, demand is rising for the following:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "AI integration",
          "Automation",
          "Problem-solving capabilities",
        ],
      },
      { type: "heading", level: 2, text: "3. Impact on the Indian IT Ecosystem: A Deep Dive" },
      { type: "paragraph", spans: ["The transformation is creating both disruption and opportunity."] },
      { type: "heading", level: 3, text: "The Vulnerable Zones (Declining Roles)" },
      {
        type: "list",
        ordered: true,
        items: [
          "Manual and repetitive development tasks",
          "Basic support and testing roles",
          "Low-level frontend work",
        ],
      },
      { type: "heading", level: 3, text: "The Goldmine (Growing Roles)" },
      {
        type: "list",
        ordered: true,
        items: [
          "AI-integrated development",
          "Cybersecurity and data protection",
          "Data science and AI ethics",
          // Saved as a heading in the CMS by mistake: it is the list's fourth item.
          "System design and architecture",
        ],
      },
      { type: "heading", level: 2, text: '4. The "Vibe Coding" Phenomenon' },
      {
        type: "paragraph",
        spans: [
          "A new approach is emerging — ",
          { text: "Vibe Coding", bold: true },
          ".",
        ],
      },
      { type: "paragraph", spans: ["This refers to the ability to:"] },
      { type: "quote", text: "Describe what you want, and let AI generate the solution." },
      { type: "paragraph", spans: ["Instead of writing hundreds of lines of code, developers now:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "Define the problem",
          "Guide AI tools",
          "Refine the output",
        ],
      },
      { type: "paragraph", spans: ["This makes execution easier—but thinking more important."] },
      { type: "heading", level: 2, text: "5. Myth vs Reality: Debunking the Fear" },
      { type: "heading", level: 3, text: "Myth" },
      { type: "paragraph", spans: ["AI will replace all IT jobs"] },
      { type: "heading", level: 3, text: "Reality" },
      { type: "paragraph", spans: ["AI will replace outdated skills—not adaptable professionals"] },
      { type: "heading", level: 3, text: "Myth" },
      { type: "paragraph", spans: ["The IT industry is collapsing"] },
      { type: "heading", level: 3, text: "Reality" },
      { type: "paragraph", spans: ["The industry is evolving faster than ever"] },
      { type: "heading", level: 2, text: "6. How to Pivot: The 2026 Survival Guide" },
      { type: "paragraph", spans: ["To stay relevant, professionals need to adapt quickly."] },
      { type: "heading", level: 3, text: "Step 1: Master AI as a Tool" },
      { type: "paragraph", spans: ["Use AI platforms to:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "Increase productivity",
          "Automate repetitive tasks",
          "Build faster solutions",
        ],
      },
      { type: "heading", level: 3, text: "Step 2: Focus on “Soft” Technical Skills" },
      {
        type: "list",
        ordered: false,
        items: [
          "System thinking",
          "Problem-solving",
          "Communication",
        ],
      },
      { type: "heading", level: 3, text: "Step 3: Specialize Your Value" },
      { type: "paragraph", spans: ["Generalists will struggle.\nSpecialists who combine AI + domain knowledge will win."] },
      { type: "heading", level: 2, text: "7. The Role of Companies like PixelKrafts" },
      { type: "paragraph", spans: ["At PixelKrafts, we are already adapting to this shift."] },
      { type: "paragraph", spans: ["We focus on:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "AI-powered websites",
          "Automation-driven systems",
          "High-conversion digital experiences",
        ],
      },
      { type: "paragraph", spans: ["Our goal is simple:\nDeliver smarter solutions, not just more code"] },
      { type: "heading", level: 2, text: '8. Conclusion: The Dawn of the "10X Human"' },
      { type: "paragraph", spans: ["AI is not the end of IT careers."] },
      { type: "paragraph", spans: ["It is the beginning of a new era—where individuals who can leverage AI become exponentially more valuable."] },
      { type: "paragraph", spans: ["The future belongs to the following:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "Fast learners",
          "Smart thinkers",
          "AI adopters",
        ],
      },
      { type: "paragraph", spans: ["Not those who resist change."] },
      { type: "heading", level: 3, text: "Grow with the Future" },
      { type: "paragraph", spans: ["The digital landscape is evolving — and your business needs to stay ahead."] },
      { type: "paragraph", spans: ["If you’re ready to:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "Build smarter websites",
          "Integrate AI into your business",
          "Scale faster with modern solutions",
        ],
      },
      {
        type: "paragraph",
        spans: [
          { text: "Contact PixelKrafts today and take the next step forward.", bold: true },
        ],
      },
    ],
  },
  {
    slug: "market-research-for-ecommerce-business-turn-data-into-revenue",
    title: "Market research for eCommerce business: turn data into revenue",
    meta: {
      title: "Market research for eCommerce stores",
      description:
        "How to research an eCommerce market before you build: who your customers are, how they shop, what competitors do and which products are in demand.",
    },
    excerpt: "How to research an eCommerce market before you build: customers, competitors and demand.",
    author: "PixelKrafts Team",
    categories: ["eCommerce"],
    published: "2026-05-16T19:35:00.000Z",
    readMinutes: 2,
    cover: {
      image: marketResearchCover,
      alt: 'Lavender graphic titled "Market Research for eCommerce Business: Turn Data into Revenue" with a laptop dashboard, bar charts and a donut chart.',
    },
    coverTone: "ink",
    typographicCover: false,
    blocks: [
      { type: "paragraph", spans: ["Not every eCommerce business succeeds. The biggest reason? A lack of proper market research."] },
      { type: "paragraph", spans: ["Many entrepreneurs focus heavily on website design, product sourcing, and advertising without truly understanding their target audience, customer behavior, or market trends."] },
      { type: "paragraph", spans: ["Without market research, every business decision becomes a gamble and in eCommerce, poor decisions can cost both time and money."] },
      { type: "paragraph", spans: ["In this guide, we’ll cover everything you need to know about eCommerce market research, including its types, methods, essential tools, practical steps, and real-world examples."] },
      { type: "heading", level: 2, text: "Key Takeaways" },
      {
        type: "list",
        ordered: false,
        items: [
          "Market research helps you understand what customers want, how they shop, and why they buy.",
          "It provides insights into industry trends, competitor strategies, and product demand.",
          "Both primary and secondary research are essential for making informed decisions.",
          "A structured research process helps businesses identify opportunities and reduce risks.",
          "Technology analysis helps determine whether to use ready made platforms or build custom solutions.",
          "Avoiding common research mistakes can save significant time, effort, and money.",
        ],
      },
      { type: "heading", level: 2, text: "What is eCommerce Market Research?" },
      { type: "paragraph", spans: ["eCommerce market research is the process of collecting, analyzing, and understanding information about your target market, customers, competitors, and industry trends."] },
      { type: "paragraph", spans: ["It helps businesses understand consumer preferences, online shopping behavior, and the factors that influence purchasing decisions. These insights make it easier to decide what products to sell, how to price them, how to market them effectively, and how to improve the overall customer experience."] },
      { type: "paragraph", spans: ["For example, if you want to sell eco-friendly water bottles online, market research helps you identify which designs, sizes, features, and price ranges customers prefer; ensuring you offer products people actually want to buy."] },
      { type: "heading", level: 3, text: "Purpose of Online Market Research" },
      { type: "paragraph", spans: ["The primary goal of online market research is to identify opportunities, understand customer needs, evaluate competitors, and build a strong, data-driven eCommerce strategy that increases the chances of long-term success."] },
    ],
  },
] as const satisfies readonly Insight[];

type InsightsPage = {
  meta: PageMeta;
  hero: Hero;
  // {minutes} takes each post's readMinutes.
  posts: { heading: string; readingTimeTemplate: string };
  article: {
    eyebrow: string;
    facts: { author: string; published: string; readingTime: string };
    more: { heading: string; link: Cta };
  };
  nextSteps: NextSteps;
};

export const insightsPage = {
  meta: {
    title: "Insights: articles on AI, websites and software",
    description:
      "Short articles from the PixelKrafts team on AI, business websites and the software behind them, written for companies in India and abroad.",
  },
  hero: {
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Insights", href: "/insights" },
    ],
    eyebrow: "Insights",
    heading: "Articles from our team,",
    accent: "on AI, websites and software.",
    lede: "Short, plain reads from the PixelKrafts team for businesses in India and abroad.",
  },
  posts: { heading: "All articles", readingTimeTemplate: "{minutes} min read" },
  article: {
    eyebrow: "Article",
    facts: { author: "Written by", published: "Published", readingTime: "Reading time" },
    more: { heading: "More articles", link: { label: "All articles", href: "/insights" } },
  },
  nextSteps,
} as const satisfies InsightsPage;
