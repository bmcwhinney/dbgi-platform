# DBGI

Business and investment news, data and analysis from Dominica. Next.js (App Router), MDX articles, Mux video. Every page is pre-rendered.

## Site structure

| Destination | Route | What it holds | Where to edit |
|---|---|---|---|
| Journal | `/journal`, `/journal/[slug]`, `/journal/format/[format]` | News, analysis, profiles (the People series), briefings, opinion | `content/articles/` |
| Sectors | `/sectors`, `/sectors/[sector]` | Five sectors, each with its lead story, figures, projects and questions | `types/content.ts` |
| Projects | `/projects` | What is being built: status, latest figures, what comes next | `lib/projects.ts` |
| Data | `/data`, `/data/[id].csv` | House charts, each with a source and a CSV download | `lib/charts.ts` |
| Investing | `/investing` | Practical questions answered in a few lines, linked to whoever sets the rule | `lib/investing.ts` |
| Saved | `/saved` | Reading list, kept in the reader's browser | |

The front page also draws on `lib/start.ts` (the three reader routes) and `lib/timelines.ts` (dates ahead). **Remove a date once it has passed**, and move the `CHECKED` dates in `lib/projects.ts` and `lib/investing.ts` forward whenever those pages are reviewed.

Old addresses redirect from `next.config.mjs`. Fieldwork was taken out on 28 December 2026 until it is ready to launch; the last commit that contains it is `cd29cc2`, and its addresses redirect to the front page with temporary redirects.

## Design system

Everything lives in `app/globals.css`, at the top as tokens.

- **Type**: Newsreader for headlines, reading and figures; Public Sans for navigation, labels and data. Nine sizes (`--t1` to `--t9`). Do not add others.
- **Colour**: forest, green and ink on paper. Coral marks what to press and where you are. Use `--coral-ink` for text and buttons; `--coral` fails contrast at small sizes.
- **Rules**: a hairline between items, ink above a group, and the ridge line (`.ridge`) above a front-page section only.
- **Grid**: `.grid` draws its own hairlines. `.grid-2` and `.grid-4` change the column count.
- **Story art**: `components/StoryArt.tsx` shows the hero image, or a plate in the sector's colour carrying the story's first figure.

## Publishing an article

Add an `.mdx` file to `content/articles/`. The filename becomes the address.

```mdx
---
title: "Your headline here"
format: "news"            # news | analysis | profile | briefing | opinion
sector: "energy"          # optional: food-and-agriculture | tourism-and-hospitality | energy |
                          # infrastructure-and-connectivity | finance-and-investment
standfirst: "One or two sentences, shown on cards and at the top of the article."
author: "Your name"
authorRole: "Optional"
date: "2026-12-28"
updated: "2027-01-05"     # optional
heroImage: "/images/your-hero.jpg"   # optional; without it the first figure becomes the artwork
heroImageAlt: "Describe the image"
heroBackground: "#f2f2f2"            # optional; shows a square or tall picture whole on this colour
imageCredit: "Photo: name"           # optional
sources:
  - label: "Who said or published it, and when"
    url: "https://example.com"
disclosure: "Any DBGI or sponsor interest in this story."   # optional
featured: true            # optional; the two newest featured stories lead the front page
figures:                  # optional; up to four, each label must make sense on its own
  - value: "43%"
    label: "Power from geothermal, June 2026"
keyPoints:                # optional, shown as "In brief"
  - "One sentence."
watching:                 # optional, shown as "What we are watching"
  - "One open question."
video:                    # optional
  playbackId: "mux-playback-id"
---

Body in Markdown. Use `##` for subheadings. Add a house chart with <Chart id="growth" /> or a
timeline with <Timeline id="citizenship" />.
```

Images go in `public/images/`, at least 1500 pixels wide if possible. `scripts/pictures.mjs` runs with `npm run dev` and `npm run build` and makes every size readers need, so there is nothing to shrink by hand. If you add a picture while the site is running locally, `npm run pictures` makes its sizes straight away. Show pictures with `components/Picture.tsx`, not `next/image`.

## Not connected yet

- **Newsletter**: the form stores nothing and says so (`components/NewsletterBlock.tsx`).
- **Contact, Legal, Privacy**: plain text in the footer until the pages exist (`components/SiteFooter.tsx`).
- **Domain**: every share link, feed entry and canonical tag uses `SITE_URL` in `lib/urls.ts`. Change that line when the custom domain points here.

## Running and deploying

```bash
npm install
npm run dev
```

Vercel builds and deploys every push to `main`.
