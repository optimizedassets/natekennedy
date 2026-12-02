# Handoff: natekennedy.com — Homepage + About

## Overview
Personal-brand site for Nate Kennedy (marketer/operator, author of *All Gas. No Brakes.*, writer of the **Uncommon Advice** weekly newsletter). Two pages: **Homepage** (newsletter signup, companies, book, latest content) and **About** (long-form story).

## About the Design Files
The `.dc.html` files are **design references built in HTML** — they show the intended look and behavior, not production code. Recreate them in your target stack (Next.js, Astro, WordPress theme, Webflow, etc.) using its normal patterns. If no stack exists yet, a static-site framework (Astro or Next.js) with plain CSS or Tailwind fits well.

To view a reference: open the `.dc.html` file in a browser (keep `support.js` next to it). The files use inline styles everywhere, so every exact value can be read from the source.

**Ignore in the source:** `<sc-if>`, `<sc-for>`, `{{ }}` holes, the `data-props` tweak JSON, and the `FONTS` table / `--nk-*` CSS variables. These were design-time switches. Final choices are listed below.

## Fidelity
**High-fidelity.** Final colors, type, spacing, copy, and hover states. Match pixel-for-pixel.

## Final design decisions (from the tweak switches)
- Fonts: **Bebas Neue** (display) + **Inter** (body). Resolve every `var(--nk-d,…)` to Bebas Neue, weight 400, letter-spacing 0.01em, and every `calc(var(--nk-ds,1) * Npx)` to `Npx`. `--nk-lh` = 0.92 (headlines) unless a value is given.
- Homepage hero layout: **Centered** (the `heroCentered` block). Ignore the "Split photo" and "Photo background" blocks.
- Homepage content layout: **Tabbed** (the `contentTabbed` block). Ignore "Numbered lists" and "Cards".
- Content section: shown.

---

## Design Tokens

### Colors
| Token | Hex | Use |
|---|---|---|
| ink | `#06131C` | Primary text, dark backgrounds, dark buttons |
| ink-2 | `#0D2433` | Input bg on dark, icon-button hover bg on dark |
| ink-line | `#23394A` | Input border on dark, nav divider |
| cyan | `#80DAFF` | Brand accent: logo tile, primary buttons, headline highlight, eyebrows on dark |
| blue | `#1D90FF` | Link hover, eyebrows on light, numerals, dark-button hover |
| body | `#2A3740` | Body copy on light |
| muted | `#5B6871` | Secondary text on light |
| muted-dark | `#C4CED5` | Body copy on dark |
| muted-dark-2 | `#A9B5BD` | Fine print on dark |
| surface | `#F0F3F5` | Light cards / panels |
| hairline | `#E6EAEC` | Row dividers |
| white | `#FFFFFF` | Page background |

### Typography
- **Display:** Bebas Neue 400, line-height 0.92–1, letter-spacing 0.01em (logo wordmark 0.03em).
- **Body:** Inter 400/500/600/700, line-height 1.5–1.7.
- **Eyebrow:** Inter 600–700, 12–13px, letter-spacing 0.12–0.14em, uppercase.
- Google Fonts: `https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700&display=swap`

Type scale used: 13, 14, 15, 16, 17, 18, 19, 20px (body); 24, 28, 30, 32, 40, 44, 48, 56, 64px and fluid `clamp(44px,5vw,64px)`, `clamp(48px,6vw,84px)`, `clamp(52px,6vw,80px)`, `clamp(64px,8vw,120px)` (display).

### Spacing / layout
- Content container: `max-width:1240px; margin:0 auto; padding:0 32px`.
- Section rhythm: 96px top spacing between major sections.
- Common gaps: 6, 8, 10, 12, 16, 20, 24, 28, 56, 64px.

### Radius / shadow
- Radius: 6px (inputs, buttons, tabs), 8px (tab track), 10px (cards, photos), 14px (large panels), 50% (icon buttons).
- Shadow (book cover): `0 24px 48px rgba(6,19,28,.22)`.

### Text links (global)
`a { color: inherit; text-decoration: underline; text-underline-offset: 3px }`, `a:hover { color: #1D90FF }`. On the About page the underline is also `text-decoration-color:#80DAFF; text-decoration-thickness:2px`.

---

## Shared components

### Logo (option "1a — Forward block")
- **Tile:** a parallelogram, `transform: skewX(-14deg)`, with the "NK" text inside counter-skewed (`skewX(14deg)`) so the letters stay upright. Bebas Neue.
  - Header (on dark): 46×38px, horizontal margin 4px, bg `#80DAFF`, "NK" 26px `#06131C`, padding-top 3px (optical centering).
  - Footer (on light): 64×54px, horizontal margin 6px, bg `#06131C`, "NK" 38px `#80DAFF`, padding-top 4px.
- **Wordmark:** "Nate Kennedy", Bebas Neue 400, letter-spacing 0.03em. 32px in the header (white), 48px in the footer (ink). Gap to tile: 10px (header), 12px (footer).
- Ideally ship the logo as an SVG. The HTML version is the spec.

### Header (both pages, on the ink background)
- Flex row, space-between, wrap, gap 24px, padding 28px 0.
- Left: logo (links to the homepage).
- Right nav (gap 20px, Inter 600 15px): "About Me" link (white, hover `#80DAFF`; shown in `#80DAFF` on the About page as the active state) · 1×20px divider `#23394A` · 5 social icon buttons (gap 6px).
- Icon buttons: 40×40px circles, white glyph, hover bg `#0D2433` + glyph `#80DAFF`. Glyphs 17–20px (inline SVG paths are in the source). Order and links:
  - X: https://twitter.com/natekennedymd
  - YouTube: https://www.youtube.com/natekennedymd
  - LinkedIn: https://www.linkedin.com/in/natekennedymd/
  - Instagram: https://www.instagram.com/natekennedymd/
  - Facebook: https://www.facebook.com/natekennedymd

### Email signup form
- Flex, wrap, gap 8px.
- Input: flex `1 1 240px` (220px in the CTA panel), height 56px, padding 0 18px, Inter 16px, white text, bg `#0D2433`, border 1px `#23394A`, radius 6px. Focus: border `#80DAFF`, no outline. Placeholder: "Enter your email". Type email, required.
- Button: height 56px, padding 0 28px, radius 6px, bg `#80DAFF`, Bebas Neue 24px `#06131C`. Hover bg `#FFFFFF`. Label: "Subscribe free" (hero) / "Subscribe" (CTA panel).
- Success state replaces the form: padding 18px, radius 6px, 1px `#80DAFF` border (hero version also has bg `#0D2433`), 15px text.
  - Hero: "You're in. First letter lands at **{email}** this week."
  - CTA panel: "You're in. See you this week."
- Wire it to the real ESP (beehiiv / ConvertKit / etc.). Show the success state on a 2xx response, and add an inline error state.

### Newsletter CTA panel (both pages)
- 96px top margin, padding 72px 56px, radius 14px, bg `#06131C`, centered column, gap 28px.
- H2: "Get the <span cyan>Uncommon Advice</span>", Bebas `clamp(44px,5vw,64px)`, line-height 0.95, `text-wrap:balance`.
- Form block max-width 540px, then fine print "Free, weekly. Unsubscribe anytime." 14px `#A9B5BD`.
- About page: this panel has `id="signup"`, so the "Uncommon Advice" link in the story anchors to it.

### Footer (both pages)
- Flex, wrap, space-between, align end, gap 24px, padding 96px 0 48px.
- Left: footer logo (above).
- Right column (align end, gap 10px):
  - Text links (gap 8px 20px, 14px): X, YouTube, LinkedIn, Instagram, TikTok (https://www.tiktok.com/@natekennedymd/), Email (mailto:nate@natekennedy.com).
  - "© 2026 Nate Kennedy · Privacy · Terms", 13px `#5B6871` (links to /privacy and /terms).

---

## Screen 1 — Homepage (`Nate Kennedy Homepage.dc.html`)

### 1. Hero (full-bleed ink `#06131C`, white text)
The header, then a centered column (`text-align:center`, gap 28px, padding 56px 0 96px):
1. Round photo `assets/nate.jpg`: 132×132px, `object-fit:cover; object-position:center top`, ring `box-shadow: 0 0 0 6px #06131C, 0 0 0 8px #80DAFF`.
2. Eyebrow "Builder · Operator · Marketer", cyan.
3. H1 "Uncommon Advice & frameworks to help you <span cyan>win in business.</span>": Bebas `clamp(64px,8vw,120px)`, line-height 0.92, max-width 980px, balance.
4. Paragraph, 18px/1.6 `#C4CED5`, max-width 580px: "I write a weekly letter called **Uncommon Advice** (white). Actionable lessons on marketing, AI systems, and building a business that supports the life you want."
5. Signup form (max-width 540px), `id="signup"`.

### 2. Work with my team (`#work`)
- 96px top padding. H2 "Work with my team" (Bebas 56px, line-height 0.95) + sub "Companies I own and operate" (16px `#5B6871`). Header gap 8px; section gap 28px.
- Grid `repeat(auto-fit, minmax(min(100%,320px),1fr))`, gap 16px. Two link cards:
  - Card: flex, space-between, align end, gap 24px, padding 32px, min-height 160px, radius 10px, bg `#F0F3F5`, ink text. **Hover bg `#80DAFF`.** A "→" glyph at 28px sits at the right.
  - Inner column, gap 10px: logo image (`mix-blend-mode:multiply`), name in Bebas 44px / line-height 0.95, description 15px/1.5 `#2A3740`, max-width 340px.
  - **Optimized Assets**: logo `uploads/oa-2b-lockup-light.png`, height 52px. "Hire an AI-Native Fractional Growth CMO that brings senior growth leadership and the campaigns to make it work."
  - **Better Inbound**: logo `uploads/bi-lockup-cyan-tile-ink.png`, height 40px. "The Agentic Customer Acquisition platform for service companies that want to book better appointments."
  - Link URLs are TBD (`#` in the design).

### 3. The book (`#book`)
- 96px top margin, grid `repeat(auto-fit, minmax(min(100%,340px),1fr))`, gap 48px 64px, align center, padding 56px, radius 14px, bg `#F0F3F5`.
- Left: book cover, centered, max-width 300px, aspect ratio 2/3, shadow as in the tokens. **The cover image is not supplied yet** (placeholder slot in the design). Use the real *All Gas. No Brakes.* cover.
- Right column (gap 20px, align start):
  - Eyebrow "The book", `#1D90FF`, 700.
  - H2 "All Gas. No Brakes.", Bebas `clamp(52px,6vw,80px)`.
  - "11 lessons I learned rebuilding my life and business after bankruptcy.", 18px/1.6 `#2A3740`, max-width 480px.
  - Button "Get the book →": height 56px, padding 0 28px, radius 6px, bg ink, white Bebas 24px. Hover bg `#1D90FF`. Links to https://www.amazon.com/All-Gas-No-Brakes-Millionaire/dp/B09QJZGFZ3/ (new tab).

### 4. Latest content — tabbed (`#content`)
- 96px top padding. Grid `repeat(auto-fit, minmax(min(100%,320px),1fr))`, gap 56px, align start.
- **Left column** (max-width 380px, gap 24px):
  - H2 "Latest from <span blue #1D90FF>Nate</span>", Bebas 64px / line-height 0.92.
  - Segmented tabs: track padding 4px, gap 6px, bg `#F0F3F5`, radius 8px. Each tab is a button, padding 10px 18px, radius 6px, Inter 600 15px. Active: bg ink, white text. Inactive: transparent bg, ink text. Tabs: **Podcast** | **Insights**.
  - Link "{All episodes | All insights} →" (15px 600).
- **Right list** (spans 2 columns on wide screens): rows of `grid-template-columns: 72px minmax(0,1fr) auto`, gap 20px, align center, padding 24px 0, border-top 1px `#E6EAEC`. Hover text `#1D90FF`.
  - Number "01"–"04", Bebas 48px `#80DAFF`. Title 20px 600 / line-height 1.35. Verb "Listen →" / "Read →", 14px 600 `#5B6871`.
- Data (should come from a CMS or RSS later):
  - Podcast (all: https://natekennedy.com/category/podcast). Item URLs are `https://natekennedy.com/podcast/<slug>`:
    1. The Rise of the Solopreneur
    2. Million Dollar Audiences, Twitter vs. Threads, and the Truth About Multitasking
    3. Becoming an A-Player
    4. Athlete Factory, Newsletter Monetization, and the Power of Proving Yourself Right
  - Insights (all: https://natekennedy.com/category/dailydose):
    1. Is Money Drying Up?
    2. Money Just Changes Its Flow Pattern
    3. Entrepreneurs Have More Options Than Ever
    4. A Simple Trick for Landing Clients at Live Events

### 5. Newsletter CTA panel, then the footer (shared components)

---

## Screen 2 — About (`About.dc.html`)

### 1. Hero (full-bleed ink)
The header (with "About Me" in the cyan active state), then a flex row (wrap, gap 56px, align center, padding 56px 0 96px):
- **Photo** (left, about 1/4): `flex: 1 1 220px; max-width: 320px`, `assets/nate.jpg`, width 100%, aspect ratio 4/5, `object-fit:cover; object-position:center top`, radius 10px. No caption.
- **Headline** (right, about 3/4): `flex: 3 1 420px`. H1, white, Bebas `clamp(48px,6vw,84px)`, line-height 0.95, balance: "I've spent 21+ years helping businesses turn attention into customers. These days I'm building the system that does it for them."
- On narrow screens the photo stacks above the headline.

### 2. Story article
- Centered column, max-width 700px, padding-top 96px. Inter 19px / line-height 1.7, color `#2A3740`.
- Each section is a column with gap 20px, and sections are 80px apart.
- Section H2s: Bebas 56px, line-height 0.95, ink, margin-bottom 8px.
- Emphasis paragraphs (the first "I'm Nate Kennedy." and each section's closing line) are weight 600, ink.
- Sections, in order. Use the full copy from the source file verbatim:
  1. (no heading) Intro: 2006 start, Optimized Assets, 3M+ newsletter subscribers, 120+ gyms, Fractional CMO, 2,000+ owners trained, lost it all in 2008. Closing line: "I've built differently ever since."
  2. "What I've learned in 21+ years"
  3. "What I'm building now". Links to Better Inbound and Optimized Assets (URLs TBD).
  4. "Why it matters to me"
  5. "Outside of work"
  6. "Where to find me". Inline links to LinkedIn, X, YouTube, and "Uncommon Advice" (→ `#signup`), plus Better Inbound.

### 3. Newsletter CTA panel (`id="signup"`), then the footer

---

## Interactions & Behavior
- All hovers are instant color/background swaps. A 150ms ease transition is fine to add.
- Homepage tabs: client-side switch between the Podcast and Insights lists. Default tab is Podcast.
- Signup form: native email validation, then submit to the ESP, then swap in the success state (keep the entered email for the hero message).
- External links (Amazon) open in a new tab with `rel="noopener noreferrer"`.
- Responsive: every grid uses `repeat(auto-fit, minmax(min(100%, X), 1fr))` and every flex row wraps, so layouts collapse to one column without breakpoints. Consider reducing the 56px panel padding to about 28px below 600px.

## State
- `email` (string), `submitted` (bool), `status` (idle/loading/error, to add).
- `activeTab` (0 = Podcast, 1 = Insights).
- Content lists: static for now, ideally fetched from the CMS / RSS.

## Assets
- `assets/nate.jpg`: headshot (used in the hero on both pages).
- `uploads/oa-2b-lockup-light.png`: Optimized Assets logo.
- `uploads/bi-lockup-cyan-tile-ink.png`: Better Inbound logo.
- Book cover: **needed** (not included).
- Social icons: inline SVG paths in the header markup.
- Fonts: Bebas Neue + Inter from Google Fonts.

## Files
- `Nate Kennedy Homepage.dc.html`: homepage reference.
- `About.dc.html`: About page reference.
- `support.js`, `image-slot.js`: runtime needed only to open the references in a browser. Not part of the build.
