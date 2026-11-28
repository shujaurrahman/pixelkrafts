# SEO and AI search audit

Checked on 28 November 2026, before launch. This note covers what we checked, what we fixed, which page should rank for which search, and what is left for you to do.

## What we checked

We checked all 59 pages in the sitemap for:

- a title of 60 characters or fewer, different on every page
- a description of 155 characters or fewer
- exactly one main heading (h1)
- a canonical link
- Open Graph and Twitter preview tags
- alt text on images
- valid structured data (JSON-LD)

**Result:** every page passes. The only exception is /contact in dev mode, which shows two h1s while the page loads. The production build has one, so nothing needs fixing.

## What we fixed

1. **Titles and descriptions.** 34 pages had titles that came out longer than 60 characters, or descriptions over 155. We rewrote them so the words people search for come first. Examples: "AI agent development company in India" and "WhatsApp AI agent for business".
2. **One domain.** Every canonical link, the sitemap, robots.txt and llms.txt now use `https://www.pixelkrafts.in`. Before, some files used the address without `www`.
3. **Language.** The site now says it is English for India (`en-IN`, `en_IN`). We did not add hreflang tags, because the site has only one language.
4. **Office pages.** We added new pages:
   - `/locations`
   - `/locations/new-delhi`
   - `/locations/ludhiana`
   - `/locations/saint-john`

   Each office page lists what we build from that office, its address and map link, the products and services that fit, real case studies from that region, and local questions and answers.
5. **Structured data.** This is the hidden information that tells Google and AI tools what a page is.
   - Organization: all three offices, contact details and social links.
   - WebSite.
   - BreadcrumbList on every inner page.
   - Service on service pages.
   - SoftwareApplication on product pages, with no prices, ratings or reviews.
   - FAQPage wherever questions are shown.
   - Article on insights.
   - ProfessionalService on each office page.
   - ItemList on /locations.
6. **New questions and answers** that use real search phrases:
   - "What is an AI agent?" on AI agents
   - "Is this the same as a WhatsApp chatbot?" on WhatsApp Agent
   - "Who needs AEO and GEO services?" on AI search visibility
   - "Are you a website development company in Ludhiana?" on Websites
   - "Are you a custom software development company in Delhi?" on Custom software
7. **AI crawlers.** robots.txt now lets in GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended, Applebot, Bingbot and similar bots.
8. **AI reference files.**
   - `/llms.txt` now lists the offices.
   - The new `/llms-full.txt` is built from the same content as the pages, so it is always up to date. It holds every product, service, office, FAQ, case study and article.
9. **Sitemap.** It includes the new pages. Articles show their real publish date; every other page shows the relaunch date.
10. **Redirects for old URLs.** These keep old Google results and bookmarks working:

    | Old URL | New URL |
    |---|---|
    | /portfolio/jk-global-trade-global-export-and-trading-website | /work/jk-global-trade |
    | /portfolio/orosilver-premium-jewelry-e-commerce-website | /work/orosilver |
    | /portfolio/sanatan-gifts-e-commerce-website-development | /work/sanatan-gifts |
    | /images/android-chrome-192x192.png | /icon-192.png |
    | /images/android-chrome-512x512.png | /icon-512.png |
    | /images/logopk.png | /icon-512.png |
    | /images/apple-touch-icon.png | /apple-icon.png |
    | /images/favicon-16x16.png, /images/favicon-32x32.png | /favicon.ico |
    | /images/site.webmanifest | /manifest.webmanifest |
    | /feed | /insights |
    | /lander | / |

    These redirects were already in place before this audit:
    - /portfolio and its old case links
    - /blogs and /blogs/*
    - /catalogue
    - /images/pixelkrafts.pdf
    - /services/white-label
    - /studio/*

    All of these are permanent redirects. Next.js sends code 308 instead of 301, and Google treats the two the same way.

## Which page targets which search

| Search phrase | Page |
|---|---|
| AI agent development company in India | /services/ai-agents |
| WhatsApp AI agent for business, WhatsApp chatbot | /products/whatsapp-agent |
| AI voice agent, AI phone receptionist | /products/voice-agent |
| AI search visibility, AEO services, GEO services | /services/ai-search-visibility |
| Custom software development company in Delhi | /locations/new-delhi |
| Custom software development company in India | /services/custom-software |
| Website development company in Ludhiana | /locations/ludhiana |
| Website development company in India | /services/web-platforms |
| Software and AI development in Saint John, NB | /locations/saint-john |
| Mobile app development for iPhone and Android | /services/mobile-apps |
| ERP with GST invoices, ERP for distributors | /products/business-os |
| AI lead management CRM | /products/lead-desk |
| Custom online store, ecommerce website | /products/store-engine |
| Private AI for company documents | /products/team-assistant |
| White-label development partner | /white-label |
| AI agent and software development company (brand) | / |

**Rule of thumb:** one page for each phrase. If you write a new article on one of these topics, link it to the page in the table instead of competing with that page.

## What is left for you

1. **Remove the "Coming soon" page.** Remove it on the live domain at launch. Until then, every URL, including robots.txt, the sitemap and llms.txt, returns 503, and Google cannot read the site.
2. **Domain.** In Vercel, make `www.pixelkrafts.in` the main domain, and redirect `pixelkrafts.in` to it. If `NEXT_PUBLIC_SITE_URL` is set, it must be `https://www.pixelkrafts.in`.
3. **Google Search Console.** Add the `https://www.pixelkrafts.in` property and submit `/sitemap.xml`. Do the same in Bing Webmaster Tools, which ChatGPT search uses.
4. **Google Business Profiles.** Create or claim one for each office: New Delhi, Ludhiana and Saint John. Use exactly the address shown on each office page and link each one to its own page, for example `https://www.pixelkrafts.in/locations/ludhiana`.
   - The Saint John profile works much better with a Canadian phone number. Right now every office lists the Indian number.
5. **Reviews.** Ask happy clients for Google reviews. Never write them yourself. We do not show ratings in our structured data until real reviews exist.
6. **Listings and backlinks.** Create profiles on Clutch, GoodFirms, DesignRush and LinkedIn, all with the same name, address and phone. Ask clients if they would add a "Built by PixelKrafts" link. Mentions on trusted sites are what AI tools use most when deciding who to name.
7. **Footer.** Add links to the three office pages in the footer. They come from `locationLinks` in `src/content/locations.ts`.
8. **Please confirm these details:**
   - Visits to each office are by appointment, as the office pages say.
   - The India offices are open Monday to Saturday, 10:00 to 18:00. This is in the structured data. Saint John has no hours listed.
   - The Saint John answer on French says the client writes or approves the French text. Check that this is how you want to work.
9. **Security.** Revoke the old Sanity token that was in the repository.
10. **Keep it fresh.** When you add a case study, add its region to the matching office page (`cases.slugs` in `src/content/locations.ts`). Only add projects that really come from that region.
