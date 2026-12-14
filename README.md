# rjmarston.com

Website for Robert Marston, fractional marketing director. Built with [Astro](https://astro.build) and hosted on Cloudflare.

## Running it locally

Needs Node 24 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Where things live

| What | Where |
| --- | --- |
| Homepage copy, section by section | `src/data/home.ts` |
| Name, email, nav, booking and LinkedIn links | `src/data/site.ts` |
| Page sections (one component each, styles scoped inside) | `src/components/sections/` |
| The rjm mark and name lockup | `src/components/Lockup.astro` |
| Colors, type sizes, gutters and spacing | `src/styles/tokens.css` |
| Shared classes: buttons, links, labels, page frame | `src/styles/global.css` |
| Page head and self-hosted fonts | `src/layouts/Base.astro` |
| Mark, service icons, funnel animation (SVG) | `src/assets/` |
| Homepage | `src/pages/index.astro` |
| Page-not-found page and its copy | `src/pages/404.astro`, `src/data/notFound.ts` |
| Canvas exports and boards (read-only reference) | `reference/` |

Open copy items are marked `TODO(Robert)` in the data files.

## Deploying

Cloudflare deploys every push to `main` with `npx wrangler deploy`. Wrangler runs `npm run build` first and uploads `dist`, so the build command in Cloudflare's settings can stay blank. Other branches get preview links. Settings are in `wrangler.jsonc`.

One-time setup: in Cloudflare, create a Worker from this GitHub repository (Workers & Pages → Create → Import a repository). It picks up `wrangler.jsonc`.

## Domain

For now the site runs at its workers.dev address only (Workers & Pages → rjmarston-site).

At launch:

1. Check that rjmarston.com no longer appears under Workers & Pages → professional-instruments → Settings → Domains & Routes. It served that preview until December 2026. If it's still there, remove it.
2. In `wrangler.jsonc`, uncomment the `routes` block for rjmarston.com and www.rjmarston.com, then push to `main`.

## Not done yet

See "Open items" in `CLAUDE.md`.
