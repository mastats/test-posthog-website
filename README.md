# Nebula — a PostHog test playground

**Nebula** is a fictional "all-in-one creative platform" built for a single purpose: to give product-analytics tools — especially **PostHog** — a rich, varied surface to track. It's a full multi-page [Next.js](https://nextjs.org) (App Router) site with every kind of element you'd want to see captured: buttons, links, forms, images, video/audio, modals, drawers, tabs, carousels, iframes, nested layouts, a store with a checkout funnel, a dashboard, a blog, docs, and a dedicated **Autocapture Lab**.

> It is not affiliated with PostHog. It's a demo/test harness.

---

## ⚠️ PostHog is intentionally **not** installed yet

This repo ships **without** `posthog-js` or any analytics. That's deliberate — add it with **PostHog's own setup wizard** (which opens a pull request wiring PostHog in). The root layout (`app/layout.tsx`) is kept clean and conventional so the wizard can slot its provider in cleanly.

```bash
# After the site is deployed / running, add PostHog with the wizard:
npx -y @posthog/wizard@latest
```

Once PostHog is added, open any page and start clicking — autocapture should light up immediately. Then visit **/autocapture-lab** to work through every element permutation.

---

## Quick start (local)

```bash
npm install
npm run dev     # http://localhost:3000
```

Other scripts:

```bash
npm run build   # production build (also type-checks)
npm run start   # serve the production build
npm run lint    # eslint
```

Requires Node 18.17+ (the repo pins Node 20 for Netlify via `.nvmrc` and `netlify.toml`).

---

## Deploy to Netlify (import a Git repository)

1. Push this repo to GitHub/GitLab/Bitbucket.
2. In Netlify: **Add new site → Import an existing project** and pick the repo.
3. Netlify auto-detects Next.js and installs the official Next.js runtime. The included `netlify.toml` makes this explicit and pins the Node version — no manual build settings needed.
4. Deploy. That's it.

> The site uses the standard Next.js server runtime (not static export), which Netlify's adapter handles out of the box. `next/image` optimization is disabled (`images.unoptimized`) so images never depend on a Netlify image function — every image is a plain `<img>`, which is also cleaner for autocapture.

---

## What to test where

| Page | What it exercises |
| --- | --- |
| `/` | Hero CTAs, marquee, feature cards, product cards + add-to-cart, testimonials, gradient CTA |
| `/store` | Product grid, search/filter/sort, pagination, add-to-cart |
| `/store/[slug]` | Image gallery swap, variant + quantity selectors, review form, tabs, related products |
| `/gallery` | Masonry images, category tabs, **lightbox modal** with keyboard nav, like/download |
| `/media` | Native + **custom-control** `<video>`/`<audio>`, cross-origin **YouTube iframe**, playlist |
| `/playground` | Hub linking to the component sub-pages |
| `/playground/overlays` | Modals, drawers (4 sides), dropdowns, tooltips, popovers, toasts, context menu |
| `/playground/inputs` | Sliders, switches, segmented control, combobox, color/date pickers, OTP, tag input, dropzone |
| `/playground/data-display` | Tabs, accordion, carousel, sortable **DataTable**, pagination, timeline, stepper, stat cards |
| `/playground/motion` | Drag-and-drop, **canvas drawing** (great for session replay), marquee, reveal-on-scroll |
| `/forms` | Every input type, inline validation, **multi-step wizard**, file upload, survey |
| `/dashboard` | Nested layout + sidebar, charts, tables, **embedded `/widgets/*` iframes** (pages within pages) |
| `/dashboard/analytics` · `/settings` | Filters, charts, a funnel viz, tabbed settings forms |
| `/widgets/chart` · `/counter` · `/signup` | Bare embeddable mini-pages (no chrome) used by the dashboard iframes |
| `/blog` + `/blog/[slug]` | Post grid, tag filter, prose content, share/copy, reactions, comment form |
| `/docs` + sub-pages | **Nested docs layout** with persistent sidebar, code copy buttons, prev/next |
| `/pricing` | Monthly/annual toggle, plan cards, comparison table, FAQ accordion |
| `/checkout` → `/shipping` → `/payment` → `/success` | A multi-step **conversion funnel**; card fields marked `ph-no-capture` |
| `/autocapture-lab` | The exhaustive click-tracking matrix — every element + attribute permutation |
| `/about` | Maps site areas → analytics capabilities; `#careers/#privacy/#terms/#cookies` anchors |
| `/account` | Tabbed settings, avatar upload, toggles, danger-zone confirm modal |
| `/contact` | Contact form + office cards + **OpenStreetMap iframe** + FAQ |
| `/search` | Search with autocomplete, filter chips, results grid, recent searches |
| `/404` | Custom not-found page |

### PostHog capabilities this maps to

- **Autocapture** — every page; the full matrix lives at `/autocapture-lab`.
- **Web analytics / pageviews** — real multi-page navigation *and* client-side (SPA) navigation via `next/link`; outbound links in the footer; UTM-friendly links.
- **Session replay** — forms, the canvas drawing pad, drag-and-drop, and dense interactive pages; sensitive fields marked for exclusion.
- **Heatmaps** — long, element-dense pages (home, lab, playground).
- **Funnels** — store → cart → checkout → success.
- **Feature flags / surveys** — placeholder hooks and clearly-identified elements ready to target.

---

## Autocapture conventions baked in

- **Real semantic elements** (`<button>`, `<a>`, `<input>`, `<form>`…) are used throughout, with a few deliberate clickable `<div>`s to test non-standard capture.
- **`data-attr="kebab-name"`** on key actions (PostHog's default capture attribute), plus stable `id`/`name` where natural.
- **`aria-label`** on icon-only buttons so they're not anonymous in reports.
- **`ph-no-capture`** wraps sensitive areas (checkout card fields, password fields) to demonstrate opt-out.
- **Rage-click** and **dead-click** targets live in the Autocapture Lab.
- **Custom-event-ready** buttons carry `data-event="…"` so you can wire `posthog.capture()` quickly.

---

## Project structure

```
app/                     # routes (App Router)
  layout.tsx             # root layout — PostHog provider slots in here
  page.tsx               # home
  store/ gallery/ media/ playground/ forms/ dashboard/ widgets/
  blog/ docs/ pricing/ checkout/ autocapture-lab/ about/ account/ contact/ search/
components/
  ui/                    # the shared component library (barrel: @/components/ui)
  layout/                # navbar, footer, page header, sidebar, chrome
  commerce/              # ProductCard, AddToCartButton
  charts/                # SVG bar/line/donut/sparkline
  providers/             # theme, toast, cart contexts
data/                    # products, gallery, blog, pricing, nav, site config
lib/                     # utils, types, hooks
public/                  # generated SVG art + sample media
scripts/gen-assets.mjs   # regenerates the SVG assets
```

## Notes

- **Theming**: light/dark via a `.dark` class and CSS variables in `app/globals.css`; a pre-hydration script avoids a flash. Toggle in the navbar.
- **Images/media**: SVG art is generated deterministically by `scripts/gen-assets.mjs` (`node scripts/gen-assets.mjs`). Sample video/audio live in `public/media/`.
- **Icons**: `lucide-react` v1 removed brand icons (GitHub/X/LinkedIn/YouTube) — socials use inline SVG. Use generic lucide icons elsewhere.
- **Lint** is not a build gate (`eslint.ignoreDuringBuilds`), but **type-checking is** — the build fails on type errors.
- Re-Deploy 2