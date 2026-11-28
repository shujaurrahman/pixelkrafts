# PixelKrafts website

The website of PixelKrafts, an AI-native software company: ready-made products, services (including AI search visibility, AEO and GEO), solutions by industry and team, work (case studies), process, white-label, about, careers, insights, contact and the legal pages.

Every page follows one pattern a first-time visitor can follow: name the problem in the visitor's words, then show what we build to fix it.

Every page is prerendered at build time. There is no CMS, database or API route: copy lives in typed modules in `src/content`, and the contact form opens a pre-written email or WhatsApp message in the visitor's own app.

## Stack

- Next.js 16.4 (App Router, Cache Components, typed routes, Turbopack)
- React 19.3 and TypeScript 6 (strict)
- Tailwind CSS 4.3, configured CSS-first: the theme tokens are in `src/app/globals.css`
- ESLint 9 with `eslint-config-next`
- No other runtime dependencies. Motion is CSS plus small client components; there is no animation library.

Node.js 20.9 or later (`engines` in `package.json`). The production build is tested on Node 20 and Node 24.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server on `http://localhost:3000` |
| `npm run build` | Production build into `.next` |
| `npm run start` | Serves the production build (`-p` sets the port) |
| `npm run lint` | ESLint over the project |
| `npm run typegen` | Generates the route types (`PageProps`, `LayoutProps`, typed links) |
| `npm run typecheck` | `typegen`, then `tsc --noEmit` |
| `npm run check` | `typecheck`, `lint` and `build`. Run it before every push. |

## Environment

| Variable | Default | Used for |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://pixelkrafts.in` | The canonical origin: `metadataBase`, canonical and Open Graph URLs, the sitemap, `robots.txt` and the JSON-LD |

Leave it unset in production and on previews, so every canonical URL points at the live domain.

## Brand

- Logo: a black symbol (block, spark and prompt glyph) with the name "PIXELKRAFTS" set in spaced capitals, and no tagline, from `components/brand/logo.tsx`. On ink surfaces use `surface="dark"`. The browser icons (`src/app/icon.svg`, `favicon.ico`, `apple-icon.png`, `public/icon-*.png`) are the white symbol on a black tile.
- Colour: white and warm greys, near-black ink (`#1f2022`) and one violet accent (`brand` `#6a2ff0`, `brand-vivid` `#7b2ff7` for heading accents, `brand-bright` `#a78bfa` for accents on ink). Violet is for accents, links, the primary button and soft washes behind product screens, never for large flat backgrounds.
- Type: Space Grotesk for headings (`font-display`), Instrument Sans for body text, IBM Plex Mono for eyebrows, labels and chips.
- Tokens live in `@theme` in `src/app/globals.css`. Use the tone-aware classes (`text-copy`, `text-muted`, `text-accent`, `border-divider`) inside sections so the same component works on paper, tint and ink.

## Folder structure

```text
src/
  app/                 One folder per route, plus the metadata routes
                       (sitemap.ts, robots.ts, manifest.ts, opengraph-image.tsx),
                       not-found.tsx and globals.css (theme tokens and base styles)
  components/
    brand/             Logo and LogoMark. Never redraw the symbol.
    site/              Header, menu, footer, skip link, home intro
    ui/                Primitives: Container, Section, SectionHeader, Eyebrow,
                       ButtonLink, TextLink, SmartLink, Chip, Illustrative, JsonLd
    sections/          Sections shared by several pages: PageHero, StatBand, WeekRail,
                       Steps, Checklist, EngagementModels, CaseCard, FeaturedCase,
                       HandoverTree, Faq, NextSteps, CtaBand
    offering/          The shared product and service page (OfferingView), cards,
                       and the illustrative product screens in screens/
    motion/            PlayGate (a demo animates only while it is on screen, and
                       stops for good on interaction or reduced motion) and Reveal
    media/             Film, FilmPlayer and LoopVideo: muted loops over a poster
    home/ work/ process/ white-label/ about/ careers/ contact/
    insights/ legal/   Parts used by one page or one group of pages
  content/             All copy, as typed `as const` modules
  assets/              Statically imported images (work, insights, team) and the
                       fonts the Open Graph image is drawn with
  lib/                 Site origin, page metadata helper, Href type, cx
public/                Manifest icons, llms.txt and media/malila-loop.mp4
```

Components are Server Components unless they need state, effects or events. Styling is Tailwind utilities with the theme tokens, plus a co-located CSS Module (`name.module.css`) for keyframes and motion.

## Editing copy

All visible text is in `src/content`. Pages import it and pass it to components as props.

- One module per page: `home.ts`, `about.ts`, `careers.ts`, `contact.ts`, `process.ts`, `white-label.ts`, `solutions.ts`, `insights.ts`, `legal.ts`, `products/`, `services/` and `work/`.
- Each product and service is one module in `products/` or `services/` with the same shape (problem, plain explanation, screen, steps, FAQ). `offerings.ts` joins them, so the header menu, footer, home page, hubs and sitemap all list the same offerings. To add one, copy a module, add its slug to the union in `types.ts` and to the list in that folder's `index.ts`.
- `solutions.ts` holds the industries and teams: the problem each one hears most and the offering we would build first.
- `stack.ts` holds the technology stack shown on the home page, grouped into layers.
- `site.ts` holds the company facts: name, email, phone, address, hours, the MSME registration, social profiles and the four owner figures in `company.stats`. Each figure is stated once there and reused everywhere, the Open Graph image included.
- `team.ts` holds the leadership: names, titles, bios and photos.
- `global.ts` holds the site title and description, the calls to action, shared labels, the closing "What happens next" band, the 404 copy and the Organization JSON-LD.
- `navigation.ts` and `footer.ts` hold the header and footer links.
- `types.ts` and `blocks.ts` hold the shared types, including the `CaseSlug` union and the article blocks.
- Each page's `meta` (title and description) feeds its `<title>`, description, canonical URL and link previews through `pageMetadata` in `src/lib/metadata.ts`. Write titles without the brand: the layout adds " · PixelKrafts".

Change the string, then run `npm run check`; the types reject a missing or misspelled field. `public/llms.txt` repeats the company facts, the products, the services, the solutions and the process in plain text, so update it whenever those change.

Never add a figure, quote, client name or claim the company cannot show. Images of mock data carry `illustrative: true`, which shows a visible label, and an outcome the client has not confirmed carries `selfReported: true`, which shows "Self-reported".

## Adding a case study

1. Add the images to `src/assets/work/<slug>/` as WebP: `cover.webp`, `card.webp` (shown at 16:10) and `gallery-1.webp` onwards. Until images are approved, set `card.image` and `media.cover` to `null` and the page shows text only.
2. Copy a case in `src/content/work/cases/` to `<slug>.ts` and rewrite it. It must end in `as const satisfies CaseStudy`. Every image needs alt text.
3. Add the slug to `CaseSlug` in `src/content/types.ts`.
4. In `src/content/work/index.ts`, import the case and add it to `cases`. The order is the order of the case pages and the sitemap.
5. Add its card to `workPage.explorer.items` in `src/content/work/work-page.ts`; this list orders the work grid and "More work".
6. Run `npm run check`. The route `/work/<slug>`, its metadata, structured data and sitemap entry follow from the data.

## Adding an article

1. Add the cover, and any images used in the body, to `src/assets/insights/` as WebP, named after the slug.
2. Add an entry at the top of `insights` in `src/content/insights.ts` (newest first): `slug`, `title`, `excerpt` (also the meta description), `author`, `categories`, `published` (ISO date) and `publishedLabel`, `readMinutes`, `cover`, `typographicCover` and `blocks`.
3. Write the body as `blocks`: headings, paragraphs (spans can be bold or links), quotes, lists and images. The block types are in `src/content/blocks.ts`.
4. Run `npm run check`. The route `/insights/<slug>`, the Article JSON-LD and the sitemap entry are generated.

## Redirects

Permanent redirects (HTTP 308) from the old site, in `next.config.ts`:

| Old URL | New URL |
| --- | --- |
| `/portfolio` | `/work` |
| Six old portfolio slugs (SAGA, Eubiq, PowerTrack, 61dxb, Edificio, abhiMgaao) | Their case at `/work/<slug>` |
| Any other `/portfolio/<slug>` | `/work` |
| `/blogs`, `/blogs/<slug>` | `/insights`, `/insights/<slug>` |
| `/catalogue`, `/images/pixelkrafts.pdf` | `/services` |
| `/services/white-label` | `/white-label` |
| `/studio/*` (the old Sanity Studio) | `/` |

When a case or article is renamed or removed, add a redirect from its old URL.

## Deployment

- Build with `npm ci && npm run build` and serve with `npm run start` on any Node.js host, or deploy to Vercel.
- Pages are prerendered, so content changes need a rebuild and a redeploy.
- `src/app/sitemap.ts` lists the routes with one `lastModified` date. Change the date when you publish content, and add any new top-level page to `paths`; cases, articles and services are added from their data.
- The footer's copyright year is fixed when the site is built (`BUILD_YEAR` in `next.config.ts`), so rebuild at least once a year.
- Serve one host: redirect `www.pixelkrafts.in` to `pixelkrafts.in` in the hosting or DNS settings, because every canonical URL uses the apex domain.
- Unknown URLs return HTTP 404 with a `noindex` tag and the site's 404 page.
