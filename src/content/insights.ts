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
  // The legacy artwork, shown only at the top of the article, or null for a
  // post written without any. Cards draw a brand cover from the topic and
  // coverTone instead.
  cover: { image: StaticImageData; alt: string } | null;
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
    slug: "how-distributors-take-orders-on-whatsapp-without-losing-them",
    title: "How distributors take orders on WhatsApp without losing them",
    meta: {
      title: "WhatsApp orders for distributors",
      description:
        "Orders lost in chats, stock checked by phone, invoices typed twice. How distributors connect one WhatsApp number to stock, prices and GST invoices.",
    },
    excerpt:
      "Your orders arrive on WhatsApp, but your stock, prices and invoices live somewhere else. Here is how to join them up, step by step, and still keep a person in charge.",
    author: "PixelKrafts Team",
    categories: ["AI & Automation"],
    published: "2026-11-30T04:30:00.000Z",
    readMinutes: 5,
    cover: null,
    coverTone: "ink",
    typographicCover: false,
    blocks: [
      { type: "heading", level: 2, text: "The problem: orders get lost in chats" },
      { type: "paragraph", spans: ["If you run a distribution business, most of your orders probably arrive on WhatsApp. A shop owner sends a photo of a handwritten list. A salesman forwards an order from the market. A regular buyer types “same as last week, plus 10 cartons”."] },
      { type: "paragraph", spans: ["WhatsApp is good at getting messages to you. It is not good at keeping track of them. So the same problems show up in almost every business:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "Orders are spread across many chats and many phones. One gets missed, and nobody notices until the buyer calls to ask where it is.",
          "Someone phones the godown to ask if an item is in stock, then calls the buyer back. That can take hours.",
          "Prices are sent from memory or from an old PDF, so two buyers get two different rates for the same item.",
          "The order is typed again into Tally or the billing software to make the invoice. Typing it twice means twice the chance of a mistake.",
          "When the person who looks after a buyer is on leave, nobody else knows what was promised.",
        ],
      },
      { type: "paragraph", spans: ["None of this happens because your team is careless. It happens because the order lives in a chat, while the stock, the prices and the invoices live somewhere else."] },
      { type: "heading", level: 2, text: "The fix: one number, connected to your records" },
      { type: "paragraph", spans: ["The answer is not to stop using WhatsApp. Your buyers like it, and they will keep using it. The answer is to connect your WhatsApp number to the records you already keep."] },
      { type: "paragraph", spans: ["Here is what that looks like for one order:"] },
      {
        type: "list",
        ordered: true,
        items: [
          "A buyer sends an order to your business WhatsApp number.",
          "The system reads the message and matches each item to your product list.",
          "It checks the stock and the right price for that buyer, then replies with a clear quote.",
          "When the buyer says yes, the quote becomes an order, then a GST invoice. Nobody types it again.",
          "Anything unusual, such as a big discount, an item it does not know or an upset buyer, goes to a person on your team with the full chat.",
        ],
      },
      { type: "paragraph", spans: ["The software does the reading, matching and typing. Your people make the decisions: special rates, credit, and anything the system is not sure about. Every message is saved, so you can always check what was said and when."] },
      { type: "paragraph", spans: ["This is not the same as a basic chatbot. A chatbot that only answers common questions can tell a buyer your opening hours. It cannot tell them whether their 40 cartons are in the godown today, because it is not connected to your stock. The value is in the connection, not the chat."] },
      { type: "heading", level: 2, text: "What to connect" },
      { type: "paragraph", spans: ["The system can only be as good as the records behind it. Before anything is built, write down where each of these lives today:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "Stock: Tally, other billing or stock software, or a spreadsheet someone updates by hand.",
          "Prices: one price list for everyone, or different rates by buyer, area or order size.",
          "Buyers: names, numbers, GST details, credit limits and who looks after each account.",
          "Invoices: which software makes them today, and who checks them before they go out.",
        ],
      },
      { type: "paragraph", spans: ["You do not need perfect records to start. Many distributors keep stock in Tally and special rates in a spreadsheet, and that is fine. The first job is to agree which record is the true one for each fact, so the system never has to guess."] },
      { type: "paragraph", spans: ["How each record connects depends on the software and the version you use. Some can be connected directly. Others need a regular export. We check this with you at the start, before we promise anything."] },
      { type: "heading", level: 2, text: "A simple checklist to start" },
      { type: "paragraph", spans: ["You can do most of this yourself, before you buy any software:"] },
      {
        type: "list",
        ordered: true,
        items: [
          "Take orders on one business WhatsApp number, not on personal phones.",
          "Make one clean product list with item codes, names, units and pack sizes.",
          "Write down your price rules, including who gets special rates and why.",
          "Pick the one place that holds the true stock count.",
          "Save a few weeks of real order messages, including the messy ones with photos and voice notes.",
          "Decide what always needs a person: new buyers, discounts, credit and complaints.",
          "Choose who on your team takes over a chat when the system asks for help.",
        ],
      },
      { type: "paragraph", spans: ["This checklist helps even if you never automate anything. It turns what is in people’s heads into rules the whole team can follow."] },
      { type: "heading", level: 2, text: "Common questions" },
      { type: "heading", level: 3, text: "Will buyers know they are talking to software?" },
      { type: "paragraph", spans: ["They should. We suggest saying so in the first message. A buyer can always ask for a person, and the chat goes straight to your team."] },
      { type: "heading", level: 3, text: "What if it gets an order wrong?" },
      { type: "paragraph", spans: ["It works only from your product list, stock and price rules. When it is not sure, it asks a person instead of guessing. Your team can read and correct every chat."] },
      { type: "heading", level: 3, text: "Do we need the WhatsApp Business API?" },
      { type: "paragraph", spans: ["Yes. This runs on the official WhatsApp Cloud API from Meta, on a number and an account that you own. We help you set it up."] },
      { type: "heading", level: 2, text: "Where PixelKrafts fits" },
      {
        type: "paragraph",
        spans: [
          "We build this in two parts. ",
          { text: "Chat OS", href: "/products/whatsapp-agent" },
          " is the WhatsApp side: it reads orders, checks stock, sends quotes at each buyer's rate and hands hard chats to your team. ",
          { text: "Business OS", href: "/products/business-os" },
          " is the records side: one catalogue, with quotes, orders, GST invoices and payments in one place. You can start with one and add the other later.",
        ],
      },
      { type: "paragraph", spans: ["If your orders already arrive on WhatsApp, bring a few real chats and your product list to a first call. We will show you what can be connected, and what should stay with a person."] },
    ],
  },
  {
    slug: "does-chatgpt-recommend-your-business-how-to-check-in-10-minutes",
    title: "Does ChatGPT recommend your business? How to check in 10 minutes",
    meta: {
      title: "Does ChatGPT recommend your business?",
      description:
        "A 10-minute self-check: ask ChatGPT, Gemini and Perplexity what your buyers ask, note who gets named, and see what makes AI tools name a business.",
    },
    excerpt:
      "More buyers ask an AI tool before they choose. Here is a simple way to see whether it names you, who it names instead, and what you can fix this week.",
    author: "PixelKrafts Team",
    categories: ["AI Search"],
    published: "2026-11-29T04:30:00.000Z",
    readMinutes: 4,
    cover: null,
    coverTone: "tint",
    typographicCover: false,
    blocks: [
      { type: "heading", level: 2, text: "Why this matters" },
      { type: "paragraph", spans: ["More people now ask an AI tool what to buy and who to hire. They type a question into ChatGPT, Gemini or Perplexity and read one answer. That answer often names a few businesses. If yours is not one of them, the buyer may never reach your website."] },
      { type: "paragraph", spans: ["The good news is that you can check where you stand yourself. You need about 10 minutes, a notebook, and no special tools."] },
      { type: "heading", level: 2, text: "1. Write down five buyer questions" },
      { type: "paragraph", spans: ["Think like a buyer who has never heard of you. Write down the questions they would type. Use their words, not the words on your brochure."] },
      { type: "paragraph", spans: ["Mix three kinds of question:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "Best-of questions, such as “Best office furniture supplier in Delhi?”",
          "Problem questions, such as “How do I stop losing orders on WhatsApp?”",
          "Comparison questions, such as “Which billing software is best for a small distributor?”",
        ],
      },
      { type: "paragraph", spans: ["Add your city or area if location matters to your buyers. Leave your own business name out. You want to know whether AI names you without being asked."] },
      { type: "heading", level: 2, text: "2. Ask three AI tools" },
      { type: "paragraph", spans: ["Open ChatGPT, Gemini and Perplexity. If you can, use a private window or log out first, so your past chats do not shape the answer. Paste each question exactly as you wrote it."] },
      { type: "paragraph", spans: ["Answers change from day to day and from person to person. One check is a snapshot, not a final score. For a clearer picture, ask the same questions again in a week or two."] },
      { type: "heading", level: 2, text: "3. Note who gets named" },
      { type: "paragraph", spans: ["Make a simple table, with one row for each question and one column for each tool. In each box, write down:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "Whether your business was named",
          "Which businesses were named instead",
          "What the AI said about them, such as “clear prices” or “good reviews”",
          "Which websites it pointed to, if it showed its sources",
        ],
      },
      { type: "paragraph", spans: ["Perplexity, and many ChatGPT answers, show links to their sources. Those links are worth a close look. They tell you which pages and sites the AI is reading for your topic."] },
      { type: "heading", level: 2, text: "4. Work out why" },
      { type: "paragraph", spans: ["Now look at the businesses that did get named. They usually have a few things in common. AI tools repeat what they can read and trust, and five things make the biggest difference:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "Clear service pages. One page for each thing you sell, saying what it is, who it is for and where you work. Not one vague page that says “we do everything”.",
          "Plain answers to common questions. A page that answers “how long does it take?” gives AI something clear to repeat.",
          "The same facts everywhere. Your name, address, phone number and services should match on your website, your Google Business Profile and every directory.",
          "Real reviews. What real customers say about you, on sites people trust.",
          "Being mentioned on other sites. Directories, industry guides, news and lists that name you. These are the sources AI tools often cite.",
        ],
      },
      { type: "paragraph", spans: ["Then compare. If a competitor has a clear page for a service and you do not, that is your first gap. If your address is different on two directories, that is another."] },
      { type: "heading", level: 2, text: "What you can fix this week" },
      { type: "paragraph", spans: ["You do not need an agency to make a start. These steps cost nothing but time:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "Write one clear page for your most important service.",
          "Add a short list of questions and answers, using the questions from step 1.",
          "Check your Google Business Profile and fix any old details.",
          "Ask a few happy customers to leave an honest review.",
          "Write your business name the same way everywhere it appears.",
        ],
      },
      { type: "paragraph", spans: ["Do not buy fake reviews or stuff your pages with keywords. It is not honest, and it can damage the trust you are trying to build."] },
      { type: "heading", level: 2, text: "What no one can promise" },
      { type: "paragraph", spans: ["No one controls what an AI tool says. Anyone who guarantees you a spot in ChatGPT is guessing. What you can do is give AI tools clear, true reasons to name you, and keep checking what they say."] },
      { type: "heading", level: 2, text: "Want us to run the check for you?" },
      {
        type: "paragraph",
        spans: [
          "If you would rather not do this yourself, ask us for our free AI check. We ask the AI tools your buyers use, and show you who they name and why. ",
          { text: "Get the free AI check", href: "/services/ai-search-visibility" },
        ],
      },
      { type: "paragraph", spans: ["If the check shows gaps, our AI search visibility service fixes them month by month and sends you a short report in plain words. If it does not make sense for you, you still keep what the check found."] },
    ],
  },
  {
    slug: "white-label-development-for-small-agencies-how-it-works",
    title: "White-label development for small agencies: how it works",
    meta: {
      title: "White-label development for agencies",
      description:
        "How white-label development works for small marketing and design agencies: the scope, the NDA, your branding, the handover and setting your own margin.",
    },
    excerpt:
      "Your clients ask for websites, apps and AI tools, but you have no developers. Here is how white-label development works, from the first brief to handover, under your name.",
    author: "PixelKrafts Team",
    categories: ["White-label"],
    published: "2026-11-28T04:30:00.000Z",
    readMinutes: 4,
    cover: null,
    coverTone: "ink",
    typographicCover: false,
    blocks: [
      { type: "heading", level: 2, text: "The problem: clients ask for things you cannot build" },
      { type: "paragraph", spans: ["Small marketing and design agencies hear the same requests again and again. A client loves the brand work and asks for a website with online booking. Another wants a mobile app, or an AI assistant on WhatsApp."] },
      { type: "paragraph", spans: ["Without developers, you have three choices. Say no, and watch the client go to someone else. Hire developers you cannot keep busy all year. Or find a freelancer and hope the work arrives on time."] },
      { type: "paragraph", spans: ["White-label development is a fourth choice. A development team builds the work under your brand. You sell it, you stay the face of it, and the client stays yours."] },
      { type: "heading", level: 2, text: "1. Scope: agree what is being built" },
      { type: "paragraph", spans: ["Every good project starts with a clear brief. You share what the client wants, your designs if you have them, and any dates the client gave you."] },
      { type: "paragraph", spans: ["A clear scope answers these questions:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "Which pages, screens or features are in, and which are out",
          "Which tools and accounts the client already has, such as hosting, a domain or a payment gateway",
          "Who writes the words and who supplies the images",
          "What “done” means: which tests and checks the work must pass",
        ],
      },
      { type: "paragraph", spans: ["We send back a fixed quote within 48 hours, with the scope and price in writing. Fixed means you know your cost before you price the client. If the client asks for something new later, it gets its own quote, so nobody is surprised."] },
      { type: "heading", level: 2, text: "2. NDA: protect the client relationship" },
      { type: "paragraph", spans: ["Before you send any client details, we sign your NDA. Everyone on your project is bound by a confidentiality agreement, for at least 5 years after delivery."] },
      { type: "paragraph", spans: ["The paper is only half of it. We speak to your client only if you ask us to. We do not take work from your clients directly. And white-label work never appears on our site or in our pitches."] },
      { type: "heading", level: 2, text: "3. Branding: everything carries your name" },
      { type: "paragraph", spans: ["Your client should only ever see your agency. In practice, that means:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "Preview links and test builds carry your brand",
          "Emails and invites come from your domain or a neutral address",
          "Docs, demos and handover files are in your name",
          "Status notes are written so you can paste them into your own client report",
          "No PixelKrafts branding anywhere",
        ],
      },
      { type: "paragraph", spans: ["You get one named lead and a preview link every build day. You decide what to show the client, and when."] },
      { type: "heading", level: 2, text: "4. Handover: the client gets everything" },
      { type: "paragraph", spans: ["Before anything goes live, the work goes through tests, checks and your sign-off. Nothing ships without your approval."] },
      { type: "paragraph", spans: ["At handover, the code, the docs and the logins go to you, or straight to your client if you prefer. The aim is simple: your client can run what they paid for without needing to call us."] },
      { type: "paragraph", spans: ["After launch, you choose what happens next. You can sell your client a monthly care plan for updates and small fixes, and send that work to us. Or you can hand everything over and close the project. Both are fine."] },
      { type: "heading", level: 2, text: "5. Margins: you set the price" },
      { type: "paragraph", spans: ["We quote you. You price your client. The difference is your margin, and you decide how big it is."] },
      { type: "paragraph", spans: ["A few tips for pricing well:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "Count your own time. You will still run the client side: meetings, feedback and approvals.",
          "Price what the client gets, not the hours it took to build.",
          "Agree with your client, before work starts, how new requests will be priced.",
          "Offer care after launch as its own monthly fee, so support is paid for and not given away.",
        ],
      },
      { type: "heading", level: 2, text: "Three ways to work together" },
      { type: "paragraph", spans: ["Pick the one that matches how often you have build work:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "One project: a single build for one of your clients, with a fixed scope and price.",
          "Ongoing overflow: send projects whenever your team is full. One onboarding, then the same lead each time.",
          "Embedded capability: we work as your agency’s AI or mobile department, with weekly releases.",
        ],
      },
      { type: "heading", level: 2, text: "Is white-label right for you?" },
      { type: "paragraph", spans: ["It fits when your clients trust you, they ask for more than your team can build, and you would rather sell and manage the client than manage developers. It is not the right fit if you want to build that skill inside your own team. Then hiring is the better path."] },
      {
        type: "paragraph",
        spans: [
          "To see the full process and what we build, read ",
          { text: "how white-label engineering works at PixelKrafts", href: "/white-label" },
          ". Send us a brief, and we will sign your NDA before you share any client details.",
        ],
      },
    ],
  },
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
    title: "Insights: AI, websites and software articles",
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
