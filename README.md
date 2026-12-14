# natekennedy.com

Astro build of the design in `design/` (see `design/README.md` for the full spec).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # Vercel output in .vercel/output/
```

## Structure
- `src/pages/index.astro` — homepage (hero, companies, book, tabbed latest content, CTA)
- `src/pages/about.astro` — About story
- `src/components/` — Header, Logo, Footer, SignupForm, NewsletterCTA
- `src/pages/podcast/`, `src/pages/articles/` — archive listings; `/podcast/<slug>` episodes
- `src/pages/[section]/[slug].astro` — articles at their old URLs (`/dailydose/<slug>`, `/marketing/<slug>`, …)
- `src/pages/[page].astro` — `/privacy` and `/terms`
- `src/content/` — podcast, articles, legal (Markdown; imported from WordPress)
- `src/data/site.ts` — socials, company cards, book
- `src/styles/global.css` — design tokens and shared classes

## Newsletter (beehiiv)
The forms POST to `/api/subscribe` (`src/pages/api/subscribe.ts`), which adds the subscriber to Uncommon Advice with the welcome email on. `BEEHIIV_API_KEY` is set in Vercel; to test signup locally, copy `.env.example` to `.env` and add the key.

## Social share image
Every page sets Open Graph / X card tags (`src/layouts/Base.astro`). Articles and episodes share their cover; every other page uses `src/assets/share.jpg`. Regenerate it with `python3 scripts/make-share-image.py` (needs Pillow). Pass `image` to `Base` to give a page its own.

## Still to do
- **Privacy / Terms:** copied as-is from the old site (last updated 2016). They name old products and don't mention beehiiv; worth a legal refresh.

## Deploying
Hosted on Vercel with `@astrojs/vercel`. Pages are static; only `/api/subscribe` runs as a function. In the Vercel project use the **Astro** framework preset and leave Output Directory unset.

## Content from the old WordPress site
`node scripts/import-wordpress.mjs` pulls all podcast episodes, articles, and the Privacy/Terms pages into `src/content/`, and featured images into `src/assets/wp/`. It overwrites those folders, so run it only while the old site is still the source of truth. New posts after the move: add a Markdown file to `src/content/articles/` or `src/content/podcast/` with the same frontmatter.
