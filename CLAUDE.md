# Working on rjmarston.com

This is the website for Robert Marston's fractional marketing practice (Astro, hosted on Cloudflare). It's set up the same way as Robert's other sites (`rjmarston/plain-web-site`, `rjmarston/professional-instruments`): copy in data files, one component per section, colors and fonts in tokens.

## The business

- **Who Robert is:** a fractional marketing director for sales-led B2B service businesses of roughly $5M–$50M.
- **The pitch:** he builds the plan, then runs the marketing himself: ad accounts, content, automation, CRM and reporting. He doesn't just advise.
- **Proof:** he has scaled marketing programs for multiple $25M+ brands.
- **In-House Labs** is a concept Robert is exploring with a partner. It may become an offer inside this practice ("Build and hand off"), or it may not survive. rjmarston.com is the primary brand. In-House Labs lends the visual family (palette, type, restraint) but not its jokes.

## Where things are now

The design was worked out on a Claude design canvas and handed off on Dec 14, 2026, including Robert's own last edits.

- The homepage is built from section components in `src/components/sections/`, with copy in `src/data/`. The legacy canvas export has been removed; `reference/homepage-export.html` is the visual reference.
- `src/styles/global.css` holds base styles and shared classes (buttons, links, labels, focus, the `.wrap` page frame). The funnel SVG carries its own motion styles. `src/styles/tokens.css` has the colors, type and layout values.
- `src/assets/` has the rjm mark, the six service icons (light and `-on-dark`) and the funnel animation, all as SVG.
- `src/layouts/Base.astro` sets up the page head and self-hosts the fonts with Fontsource.
- `reference/` is source material from the canvas: the standalone homepage export, the original boards (`.dc.html`, which need the canvas runtime to render; read them for intent and exact values) and the tokens as first exported. Treat it as read-only.

## First job: turn the legacy homepage into a real site (done Dec 14, 2026)

1. **Break the homepage into sections.** Put each one in `src/components/sections/<Section>.astro` with its styles scoped in the file: Header, Hero, Doing, Beliefs, Services, Offers, Contact, Footer.
2. **Move the words out of the markup.** Homepage copy goes in `src/data/home.ts`. Name, email, nav and the booking link go in `src/data/site.ts`.
3. **Replace inline styles** with tokens and shared classes in `global.css`. Don't change the look while doing it: compare against `reference/homepage-export.html`.
4. **Make it responsive** from 375px to 1440px. The canvas frame is desktop-only, with 112px gutters.
5. **Delete `src/legacy/`** when nothing uses it.
6. **Write a README** "Where things live" table to match, like the other repos.

Don't fill the open copy items below with invented text; ask Robert.

## Brand rules

### Mark
- **Shape:** lowercase "rjm" in Funnel Display Medium (500). The round dot on the j is replaced by a square as wide as the j's stem.
- **On light grounds:** forest letters and a chartreuse square with a thin forest edge. The edge is there because chartreuse alone disappears on bone.
- **On dark grounds:** bone letters and a solid chartreuse square with no edge.
- **Lockup:** the mark, then a 1px vertical rule, then "Robert Marston" in Funnel Display 500 with letter-spacing -0.02em. Funnel Display is used only for the mark and the lockup name, nowhere else.

### Color
- **Grounds:** bone is the page. Forest is ink and the dark sections. Sand is an alternate band. Lichen is for 1px lines.
- **Chartreuse is an accent square, not a fill color.** It appears as one small square per icon, the mark's dot, the funnel's end point and the "taking on clients" status dot. Never use it as a background wash or for text.
- **Text** uses the text tokens (forest, body, moss, on-dark), never the accent.

### Type
- **IBM Plex Sans** for everything: headings at 600 with tight negative tracking, body at 400.
- **IBM Plex Mono** only for small data labels: the table header, the local time, prices and terms, the footer.
- **Sentence case everywhere.** No all-caps labels.

### Shape and layout
- **Square corners on everything:** buttons, cards, inputs and icons.
- **No drop shadows and no gradients.** Use 1px lichen rules and grid lines for structure. Card grids use the "1px gap over a lichen background" technique.
- **Buttons:**
  - Forest solid (primary).
  - Outline (secondary).
  - Chartreuse solid, on dark grounds only.
  - Hover only changes color. There are no lift or hard-shadow effects.

### Icons (`src/assets/icons/`)
- **Grid and lines:** 24×24 grid, 1.25px strokes, square linecaps, miter joins, no rounded corners. The style takes inspiration from Iconoir, squared off.
- **The accent:** each icon has exactly one chartreuse square. On light grounds it has a 1px forest edge; on dark it has none.
- **Draw order:** draw the square last, so lines meet it rather than cross it. In the analytics icon, the line ends exactly at the square's corner and merges with its edge.
- **Dotted lines** use `stroke-dasharray: 0.01 2.6` with square caps, which renders as a row of tiny squares.
- **Strategy & Planning** is a "playbook" drawing: an O, a dotted route, an X and the accent square. Robert went through several versions before landing on it, so keep it.

### Motion
- **The funnel:** eight slowly drifting contour rings, with particles flowing down into one square. This is the brand's signature animation. Robert wants it kept minimal. An "engraved line drawing" version was tried and **rejected**; don't go back to it.
- **Elsewhere:** at most one orchestrated moment per page. Respect `prefers-reduced-motion`; the funnel already does.

## Voice

Robert's voice comes from his writing ("The hard part of marketing"):
- First person, plain and direct.
- Short sentences and concrete nouns: ad accounts, CRM, landing pages, sales conversations.
- **Doing over advising.** The core idea: "The hard part of marketing is doing the actual marketing."
- **Honest about limits:** "If I'm not the right fit, I'll tell you."
- **No hype or buzzwords**, and no "strategy" as a selling word on its own.
- **Never take public shots at agencies or other consultants.** He has private opinions about the industry that do not go on the site.

## Avoid (decided, with reasons)

**Leftovers from In-House Labs.** Robert asked to keep this family "without the kitsch," so these are out:
- "Built to be fired" and firing jokes.
- The termination letter and stamp.
- Handwriting fonts (Caveat).
- Highlighter sweeps.
- Tilted props.
- Hard-shadow lift buttons.
- Rounded corners.

**Template defaults.** These make a page look generic:
- All-caps eyebrow labels above headings.
- 01/02/03 numbering on content that isn't a sequence.
- Accenting one word of a headline in a different color or style.
- An arrow appended to button text.
- Identical rounded cards with soft shadows.
- Fade-up animations on every section.

## Open items (from the Dec 14 canvas)

- **Hero intro is unfinished:** "…more qualified leads, pipeline, and a ." Robert is mid-edit.
- **Strategy & Planning description is unfinished:** "Bring clarity to". Robert is mid-edit.
- **H1 changed.** Robert changed it to "Fractional Marketing & Growth Leadership" (it was "A fractional marketing director who does the actual marketing."). Confirm it's final. It's title case, while the rest of the site is sentence case.
- **The diagnostic no longer has a section.** Robert removed the two-week diagnostic section and the sample monthly report section. But the "Ways to work together" intro still says "Every engagement starts with a two-week diagnostic." Decide whether that line stays.
- **`[PRICE]` placeholders** are still in both offer cards.
- **The hero shows a portrait placeholder** (4:5), and there is no portrait yet. The funnel animation is a candidate for that spot.
- **Links:**
  - Every "Book an intro call" points to `#contact` and needs a real booking link.
  - LinkedIn is `#linkedin`.
  - Email is robert@rjmarston.com.
- **"Taking on two new clients this quarter"**: confirm it's true before launch.
- **Still to make:** favicon, social share image, page metadata and an About page or section. "About" in the nav currently jumps to "What I believe".

## Before you finish

Run `npm run build`. Check the page at phone width (390px) and desktop width (1440px), with nothing scrolling sideways.

## Deploying

Cloudflare deploys every push to `main` with `npx wrangler deploy`. Wrangler runs `npm run build` first (the `build` setting in `wrangler.jsonc`) and uploads `dist`, so the build command in Cloudflare's settings can stay blank. Other branches get preview links. For now the site runs at its workers.dev address only; custom domains get added at launch (see `wrangler.jsonc`).
