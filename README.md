# TSU Journals

Multi-journal, open-access academic publishing platform for the departments of **Taraba State University, Jalingo**. One platform; every departmental journal keeps its own identity (name, ISSNs, accent colour, editorial board, policies, archive and URL).

Built and managed by [KMF Enterprise](https://www.kmfenterprise.ng/) (KMF Global Ltd).

## Stack

- **Next.js 16** (App Router, Cache Components, TypeScript)
- **Tailwind CSS 4**
- **Sanity Studio 6**, embedded in the app at **`/studio`** (no separate Studio deployment)
- **Sanity Live Content API** (`defineLive`): content published in Studio appears on the site without redeploying
- Fonts bundled via `@fontsource-variable` (Raleway, Inter, Source Serif 4)
- Hosting: Vercel

## Local setup

```bash
pnpm install
cp .env.example .env.local   # fill in values (see below)
pnpm dev                     # http://localhost:3000, Studio at http://localhost:3000/studio
```

### Sanity CORS (required for the embedded Studio)

In [sanity.io/manage](https://www.sanity.io/manage) → project `7pj9igpu` → **API → CORS origins**, add each origin below with **"Allow credentials" ticked**:

- `http://localhost:3000`
- your Vercel URL (e.g. `https://tsu-journals.vercel.app`)
- `https://journals.tsuniversity.edu.ng` (once the domain is connected)

### Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project ID (`7pj9igpu`) |
| `NEXT_PUBLIC_SANITY_DATASET` | Dataset (`production`) |
| `NEXT_PUBLIC_SANITY_API_VERSION` | API version date |
| `NEXT_PUBLIC_SITE_URL` | Public site URL, no trailing slash |
| `SANITY_API_READ_TOKEN` | Optional Viewer token, only if the dataset is private |
| `SANITY_API_WRITE_TOKEN` | Editor token, used **only** by seed scripts |

Never commit `.env.local` or paste tokens into chat or issues. Add production values in Vercel → Project → Settings → Environment Variables.

## Scripts

| Command | What it does |
|---|---|
| `pnpm dev` | Start the dev server |
| `pnpm build` | Production build |
| `pnpm lint` | ESLint |
| `pnpm tsc --noEmit` | Type check |

Run `pnpm tsc --noEmit && pnpm lint && pnpm build` before every push.

## Project structure

```
sanity.config.ts            Embedded Studio config (basePath /studio)
sanity.cli.ts               Sanity CLI config
src/app/(site)/             Public website (own root layout, fonts, <SanityLive />)
src/app/studio/             Embedded Studio (own root layout, no site styles)
src/sanity/env.ts           Environment values
src/sanity/lib/             Client, Live Content API, image URL builder
src/sanity/schemaTypes/     Content model
src/sanity/structure.ts     Studio desk structure
src/styles/globals.css      Design tokens and base styles
```

## Roadmap

- [x] Milestone 1: scaffold, embedded Studio, Live Content API, design tokens
- [ ] Milestone 2: content model (site settings, journal, issue, article, page) and Studio structure
- [ ] Milestone 3: design system and platform pages
- [ ] Milestone 4: journal pages with per-journal theming
- [ ] Milestone 5: article pages, same-domain PDFs, Google Scholar metadata, sitemap
- [ ] Milestone 6: search, accessibility and performance polish
- [ ] Milestone 7: seed data, editor guide, deployment notes
