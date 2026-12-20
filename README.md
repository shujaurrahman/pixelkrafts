# PixelKrafts website

The website of PixelKrafts, an AI-native software company: work (case studies), products (systems we can build for a business), services (including AI search visibility, AEO and GEO), industries, process, white-label, partners, about, offices, insights, contact and the legal pages.

The work leads. Pages show what we build in pictures, films and drawn screens, with as few words as possible.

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
| `NEXT_PUBLIC_SITE_URL` | `https://www.pixelkrafts.in` | The canonical origin: `metadataBase`, canonical and Open Graph URLs, the sitemap, `robots.txt` and the JSON-LD |

Leave it unset in production and on previews, so every canonical URL points at the live domain.

## Brand

- Logo: a black symbol (block, spark and prompt glyph) with the name "PixelKrafts" set in Space Grotesk, the dot of the i as a violet square, and no tagline, from `components/brand/logo.tsx`. The browser icons (`src/app/icon.svg`, `favicon.ico`, `apple-icon.png`, `public/icon-*.png`) are the white symbol on a black tile.
- Colour: white and warm greys, near-black ink (`#1f2022`) and one violet accent (`brand` `#6a2ff0`, `brand-vivid` `#7b2ff7` for heading accents, `brand-bright` `#a78bfa` for accents on ink). Violet is for accents, links, the primary button and soft washes behind product screens, never for large flat backgrounds.
- Type: Space Grotesk for headings (`font-display`), Instrument Sans for body text, IBM Plex Mono for eyebrows, labels and chips.
- Tokens live in `@theme` in `src/app/globals.css`. Use the tone-aware classes (`text-copy`, `text-muted`, `text-accent`, `border-divider`) inside sections so the same component works on paper, tint and ink.

## Folder structure

```text
src/
  app/                 One folder per route, plus the metadata routes
                       (sitemap.ts, robots.ts, manifest.ts, opengraph-image.tsx,
                       llms-full.txt), not-found.tsx and globals.css (theme tokens
                       and base styles)
  components/
    brand/             Logo and the AI assistants' marks. Never redraw the symbol.
    site/              Header, menus, footer and skip link
    ui/                Primitives: Container, Section, SectionHeader, ButtonLink,
                       TextLink, SmartLink, Icon, Rail, Illustrative, JsonLd
    sections/          Sections shared by several pages: PageHero, ProofStrip, Stats,
                       WorkBand, ClientLogos, Voices, Faq, ContactBand
    work/              WorkStage (a project's picture on its client's colours),
                       WorkTile (the card around it), the work page's grid and the
                       case page
    offering/          The shared product and service page, and the drawn product
                       screens in screens/
    industry/          The shared industry page, its tile and its day
    motion/            PlayGate (a demo animates only while it is on screen, and
                       stops for good on interaction or reduced motion) and Reveal
    media/             Film, FilmPlayer and LoopVideo: silent loops over a poster
    home/ about/ contact/ insights/ legal/ location/ white-label/
                       Parts used by one page or one group of pages
  content/             All copy, as typed modules
  assets/              Statically imported images (work, industries, clients, insights,
                       nav, team) and the fonts the Open Graph image is drawn with
  lib/                 Site origin, page metadata helper, cx
public/                Manifest icons, llms.txt and the films in media/
```

Components are Server Components unless they need state, effects or events. Styling is Tailwind utilities with the theme tokens, plus a co-located CSS Module (`name.module.css`) for keyframes and motion.

## Editing copy

All visible text is in `src/content`. Pages import it and pass it to components as props.

- One module per page: `home.ts`, `about.ts`, `contact.ts`, `process.ts`, `white-label.ts`, `partners.ts`, `locations.ts`, `insights.ts` and `legal.ts`.
- Each product and service is one module in `products/` or `services/` with the same shape (hero, what is inside, FAQ). `offerings.ts` joins them, so the footer, hubs and sitemap list the same offerings. To add one, copy a module, then add its slug to the union in `types.ts` and to the list in that folder's `index.ts`.
- Each industry is one module in `industries/`: its photo, what we would build first, and a sample day. The day plays on the home page and on the industry's own page. The photos are free stock, credited in `src/assets/industries/credits.md`.
- `work/` holds the case studies; see below.
- `site.ts` holds the company facts: name, email, phone, offices, hours, the MSME registration, social profiles and the four owner figures in `company.stats`. Each figure is stated once there and reused everywhere.
- `team.ts` holds the founder's name, photo and note. The site names no one else.
- `voices.ts` holds the client quotes, word for word.
- `global.ts` holds the site title and description, the calls to action, shared labels, the 404 copy and the Organization JSON-LD.
- `navigation.ts` holds the header menus. Their labels and lines are written by hand, so the header does not ship every page's copy to the browser; keep them in step with the pages. `footer.ts` reads the same lists.
- `types.ts` and `blocks.ts` hold the shared types, including the slug unions and the article blocks.
- Each page's `meta` (title and description) feeds its `<title>`, description, canonical URL and link previews through `pageMetadata` in `src/lib/metadata.ts`. Write titles without the brand: the layout adds " · PixelKrafts".

Change the string, then run `npm run check`; the types reject a missing or misspelled field. `public/llms.txt` repeats the company facts, the work, the products, the services, the industries and the process in plain text, so update it whenever those change. `llms-full.txt` is built from the content and needs no editing.

Never add a figure, quote, client name or claim the company cannot show. Screens with made-up data carry the `Illustrative` label, and a figure only our own team has counted carries `ours: true`, which shows "our count".

## Adding a case study

1. Add the images to `src/assets/work/<slug>/` as WebP.
2. Copy a case in `src/content/work/cases/` to `<slug>.ts` and rewrite it. It must end in `as const satisfies WorkCase`; `work/types.ts` explains every field. Every image needs alt text.
3. Pick its `look`, the picture that stands for it on its card and at the top of its page, always on the client's own colours:

   | `frame` | What it shows | What it needs |
   | --- | --- | --- |
   | `scene` | Devices cut out of their background, in two layers that drift on scroll | `back` and `front`, on clear backgrounds |
   | `full` | One picture edge to edge, with a silent film over it if there is one | A `wide` and a `narrow` cut, and the same two cuts of the film in `public/media/` |
   | `site` | The live site in a browser, with the phone beside it | `desktop`, and the case's `phone` |
   | `drawn`, `drawn-phones` | A drawn screen, for private systems | A name from `DrawnScreen` |

   A case without a `look` is listed under "Earlier work" instead of getting a card.
4. Add the slug to `CaseSlug` in `src/content/types.ts`.
5. In `src/content/work/index.ts`, import the case and add it to `cases`, strongest first. The work page, "Next projects" and the sitemap follow that order. `workPage.wide` names the cards that take a full row.
6. To put it on the home page, add its slug to `work.rows` (the large cards) or `work.more` (the row of small ones) in `src/content/home.ts`.
7. Run `npm run check`. The route `/work/<slug>`, its metadata, structured data and sitemap entry follow from the data.

## Adding an article

1. Add the cover, if there is one, to `src/assets/insights/` as WebP, named after the slug.
2. Add an entry at the top of `insights` in `src/content/insights.ts` (newest first): `slug`, `title`, `meta`, `excerpt`, `author`, `categories`, `published` (ISO date and time), `readMinutes`, `cover` (or `null`) and `blocks`.
3. Write the body as `blocks`: headings, paragraphs (spans can be bold or links), quotes and lists. The block types are in `src/content/blocks.ts`.
4. Run `npm run check`. The route `/insights/<slug>`, the Article JSON-LD and the sitemap entry are generated.

## Redirects

Permanent redirects (HTTP 308) from old addresses, in `next.config.ts`:

| Old URL | New URL |
| --- | --- |
| `/portfolio` | `/work` |
| Nine old portfolio slugs (`portfolioToWork`) | Their case at `/work/<slug>` |
| Any other `/portfolio/<slug>` | `/work` |
| `/blogs`, `/blogs/<slug>` | `/insights`, `/insights/<slug>` |
| `/catalogue`, `/images/pixelkrafts.pdf` | `/services` |
| `/services/white-label` | `/white-label` |
| `/studio/*` (the old Sanity Studio), `/lander` | `/` |
| `/feed` | `/insights` |
| `/solutions` | `/industries` |
| `/careers`, `/careers/*` | `/about` |
| `/locations/ludhiana` (closed) | `/locations` |
| Old icons under `/images` (`oldAssets`) | The icons in use now |

When a case or article is renamed or removed, add a redirect from its old URL.

## Deployment

- Build with `npm ci && npm run build` and serve with `npm run start` on any Node.js host, or deploy to Vercel.
- Pages are prerendered, so content changes need a rebuild and a redeploy.
- `src/app/sitemap.ts` lists the routes with one `lastModified` date. Change the date when you publish content, and add any new top-level page to `paths`; cases, articles and services are added from their data.
- The footer's copyright year is fixed when the site is built (`BUILD_YEAR` in `next.config.ts`), so rebuild at least once a year.
- Serve one host: `pixelkrafts.in` redirects to `www.pixelkrafts.in` in the hosting settings, because every canonical URL uses `www`.
- Unknown URLs return HTTP 404 with a `noindex` tag and the site's 404 page.
