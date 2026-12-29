# Architecture

A static Astro site with plain CSS and almost no JavaScript, deployed by Cloudflare Pages, plus one Pages Function (the beta list) backed by Cloudflare D1. Related: [RULES](RULES.md), [DESIGN](DESIGN.md), [DEV-GUIDE](DEV-GUIDE.md), [MEMORY](MEMORY.md).

## Build

- **Astro 7.4.4**, `output: 'static'`, TypeScript 6.0.3 strict, no UI framework. Config: [astro.config.mjs](../astro.config.mjs).
- `build.format: 'file'` and `trailingSlash: 'never'`: pages build to `dist/privacy.html` and Cloudflare Pages serves them at `/privacy`. Canonical URLs have no trailing slash.
- `inlineStylesheets: 'never'` and `vite.build.assetsInlineLimit: 0`: nothing is inlined, so the CSP needs no `unsafe-inline` and no hashes beyond the theme script.
- `site: 'https://theaftertaste.app'`; everything absolute derives from it.
- Node 22.23.4 ([.nvmrc](../.nvmrc)); Astro refuses to build on anything older.

## Folder structure

```
astro.config.mjs        build, sitemap, markdown processor
brand/                  copied app icon source (do not edit)
docs/                   these docs
functions/api/beta.ts   the beta list endpoint (Cloudflare Pages Function)
migrations/             D1 schema migrations (the beta list)
public/                 _headers, _redirects, _routes.json, robots.txt, icons, OG images, manifest, font licences
scripts/                gates, sync, font subsetting, OG/icon rendering, local server, audits
sync/                   feature-map.json: website section/FAQ ↔ app feature (used by the sync-with-app skill)
src/
  assets/               subset woff2 fonts, placeholder screenshot, diary/ (photos for "From the diary")
  components/
    brand/              Wordmark, Glyph, SealMark, Stamp, Receipt, PhoneFrame, Loader
    ui/                 Button, InkLink, Icon, ThemeToggle, StoreBadge, Rating, DietMark
    landing/            home: Hero, HeroSeal, MealStory, TryItHere, PrivacyLine, Kitchen, JoinBeta; DecisionDemo (on /today)
    feature/            feature pages: FeatureHead, Block, NextUp, ReceiptPrinter
    support/            Faq: the accordion on /support and at the end of each feature page and guide
    guide/              GuideSection, GuideEnd (the guides: remember-what-you-ordered, food-diary-no-calories, restaurant-journal-india)
    app/                replicas of app UI rows/cards (TodaysPickCard, TasteReportMock, DigestStory and GalleryFilters are interactive)
    LegalPage.astro, BetaBanner.astro, SiteHeader.astro, SiteFooter.astro
  config/site.ts        name, URL, contact email, Play URL (null = beta, no badge), beta endpoint
  config/faq.ts         the /support questions (one list feeds the accordion and the FAQPage JSON-LD)
  config/features.ts    the feature pages (menu, home kitchen tickets, footer, Next up) and moved home anchors
  config/demo.ts        the demo diary: every sample place, dish, price, rating, friend and photo (src/assets/demo/)
  content/legal/        synced legal markdown (never edit by hand)
  content.config.ts     `legal` collection schema
  layouts/BaseLayout.astro
  lib/schema.ts         JSON-LD builders: Organization, SoftwareApplication, FAQPage
  lib/remark-legal.mjs  remark plugin for the legal pages
  pages/                index, log, today, receipt, digested, taste-report, the three guides, privacy, terms, content-guidelines, support, patron, 404
  scripts/              theme.js (inline: theme, beta banner, header menus); modules: landing.ts (stamps,
                        printers and Print again, data-play, Pick for me, beta form), seal.ts, pick.ts,
                        meal.ts, digest.ts, gallery-filters.ts, count-up.ts, moved-anchors.ts
  styles/               tokens.css, fonts.css, base.css, brand.css
.claude/project-state/  live status and decisions (not duplicated here)
wrangler.toml           Pages config: output dir, compatibility date, the D1 binding
```

## How pages, components, styles and tokens fit

- Every page wraps its content in [BaseLayout.astro](../src/layouts/BaseLayout.astro): head (title, description, canonical, OG/Twitter, icons, manifest, theme script, font preloads, optional JSON-LD), skip link, beta banner, header, `<main id="main">`, footer.
- Pages compose components. Home ([index.astro](../src/pages/index.astro)) is Hero → MealStory → TryItHere → PrivacyLine → Kitchen (`#features`) → JoinBeta (2026-12-30) and loads `landing.ts`, `seal.ts`, `pick.ts`, `meal.ts`, `kitchen.ts`, `digest.ts` and `moved-anchors.ts`; `body.home` tightens `--space-section`. The demos on home reuse the feature pages' components (no copies); every script loops over its own components, so two demos never share state, and home ids use a `try-` prefix (old `#receipt` and `#todays-pick` fragments still move to the feature pages). Each feature page is `FeatureHead` → `Block`s → `NextUp` and loads only what it uses. Legal, support and 404 pages ship no script files: the header menus are native `<details>`, enhanced by the inline theme script. `/privacy` and `/terms` are thin pages around `LegalPage.astro`. The privacy policy's section 13 covers the beta list.
- **Styles:** global CSS is imported by the layout in this order: [fonts.css](../src/styles/fonts.css) (self-hosted faces and metric-matched fallbacks), [tokens.css](../src/styles/tokens.css) (every custom property), [base.css](../src/styles/base.css) (reset, type roles, links, focus, layout primitives, view transitions, print), [brand.css](../src/styles/brand.css) (glyph colours, wordmark, seal, loader). Everything else is an Astro **scoped** style inside its component. A class passed to a child component must be targeted with `:global()`.
- **Tokens** are the app's values as CSS custom properties; colours use `light-dark()` so both themes sit side by side. Components use tokens, never literal colours. See [DESIGN](DESIGN.md#tokens).
- **Config:** change site facts (email, Play URL, tagline) in [src/config/site.ts](../src/config/site.ts), not in components.
- **Icons:** Feather via `feather-icons`, inlined at build by `ui/Icon.astro`.

## Legal sync pipeline

The app repo is the source of truth for `docs/legal/privacy-policy.md`, `docs/legal/terms.md` and `docs/legal/content-guidelines.md`.

1. `APP_REPO_PATH=/path/to/app npm run sync:legal` ([scripts/sync-legal.mjs](../scripts/sync-legal.mjs)) reads those three files (read-only) and writes `src/content/legal/privacy.md`, `terms.md` and `content-guidelines.md`.
2. **Link rewriting:** links to the site's earlier domain (`theaftertaste.in`, with or without `www`/scheme) are rewritten to `https://theaftertaste.app`. The count is recorded as `siteLinksRewritten` and the script warns so the source can be fixed. Wording is never changed, and the contact email is not rewritten (it is policy text).
3. **Source commit stamp:** frontmatter records `source`, `sourceCommit` (full SHA of the last commit touching that file), `sourceUpdated`, `syncedAt`, and `sourceDirty: true` if the app copy had uncommitted changes. The schema is in [content.config.ts](../src/content.config.ts). `LegalPage.astro` shows no "Last updated" or version (it disagreed with the text): the only date on a legal page is the "Effective date" line in the document itself, and the build fails if a synced file has none. "See also" links to the other two documents.
4. At build, [remark-legal.mjs](../src/lib/remark-legal.mjs) drops the internal `<!-- draft-notes … -->` comment and the H1, turns a trailing `{#id}` on a heading into its anchor (so `/privacy#delete-your-data` is stable), and wraps each `[TODO: …]` in a highlighted "To do" note while logging `[legal-todo]` build warnings. A "Draft" banner shows while TODOs remain.
5. `smartypants` is off so quotes match the source.

## SEO, social cards, sitemap, robots, JSON-LD

- Per-page title, description, canonical (omitted on `noindex` pages), `og:*` and `twitter:*` tags come from `BaseLayout` props. Locale is `en-IN`. **Titles (2026-12-06):** the home title is "Aftertaste food diary: the taste you want to remember" (`site.descriptor`); the feature pages and guides pass `titleSuffix={site.descriptor}` so they end "· Aftertaste food diary"; support, legal and patron keep "· Aftertaste". `og:site_name` stays "Aftertaste".
- OG images: four 1200 × 630 PNGs in `public/og/` (`home`, `legal`, `support`, `default`), rendered by `npm run og` with Chrome and committed.
- Sitemap: `@astrojs/sitemap` writes `sitemap-index.xml` and `sitemap-0.xml`, excluding `/404`; every new page is included automatically. `public/robots.txt` allows all (but `/api/`) and points at `https://theaftertaste.app/sitemap-index.xml`; `/sitemap.xml` 301s to it. Submit `sitemap-index.xml` in Search Console ([search-console-setup](search-console-setup.md)).
- JSON-LD ([src/lib/schema.ts](../src/lib/schema.ts)): `index.astro` passes `Organization` (name, url, logo, email) and `SoftwareApplication` (Android, free `Offer` of 0 INR, `LifestyleApplication`, no ratings or reviews) to the layout, which serialises each into an `application/ld+json` block. Every page with an FAQ (`/support`, the feature pages, the guides) passes a `FAQPage` built by `faqPageLd()` from the **same items the visible accordion renders**, so schema and page cannot drift. Google no longer shows FAQ rich results for most sites; the markup is still valid and read by other engines.
- Icons and manifest: `favicon.svg` (with a dark variant), `favicon.ico`, apple-touch, manifest icons (`npm run icons`), `site.webmanifest`.
- `npm run check:seo` verifies all of it plus HTTPS-only and the single canonical host.

## Headers, redirects and the CSP

- [public/_headers](../public/_headers): CSP (`default-src 'none'`; `script-src 'self'` plus the **SHA-256 of the inline theme script**; `style-src 'self'`; `connect-src 'self'` and `form-action 'self'` (the beta form posts and fetches to this origin only); no third-party hosts; `frame-ancestors 'none'`; `upgrade-insecure-requests`), HSTS (`max-age=63072000; includeSubDomains; preload`), `nosniff`, referrer, permissions and cross-origin policies, and caching (immutable for `/_astro/*`, one day for `/og`, `/fonts`, `/icons`). `/patron` has its own rule block that detaches the site-wide CSP and Permissions-Policy and adds `frame-src https://buymeacoffee.com` and `payment=` for that origin (tap-to-load checkout; RULES, Payments). `npm run check:csp` validates both policies. **Verify on the Cloudflare preview deploy** that `/patron` returns exactly one `Content-Security-Policy` (the wider one): `curl -sI https://<preview>/patron`.
- The hash must match `src/scripts/theme.js` byte for byte. `npm run csp:hash` rewrites it; `npm run check:csp` fails if it drifts.
- [public/_redirects](../public/_redirects): trailing-slash cleanup and aliases (`/privacy-policy`, `/terms-of-use`, `/terms-of-service`, `/contact`, `/help`, `/delete-account`).
- `_redirects` **cannot match hostnames**, so `www` → apex is a Cloudflare Bulk Redirect (below).

## Theme system

- Colour tokens use `light-dark()`; `:root` has `color-scheme: light dark` (follows the system). `data-theme="light|dark"` on `<html>` forces one.
- [src/scripts/theme.js](../src/scripts/theme.js) is inlined in `<head>` before first paint (no flash). It reads `localStorage['aftertaste-theme']` (falls back to the system if storage is blocked), sets `data-theme`, updates the `theme-color` metas and each toggle's `aria-pressed`, handles clicks on `[data-theme-set]` by delegation, and adds `html.js`.
- It also owns the **beta banner** ([BetaBanner.astro](../src/components/BetaBanner.astro)): if `localStorage['aftertaste-beta-banner']` is `dismissed` it adds `html.banner-off` before first paint (the banner never appears and nothing shifts), and it handles `[data-banner-dismiss]` clicks by delegation (stores the choice, hides the banner, moves focus to `<main>`). Living here keeps the "no script files" rule for non-landing pages. Without JS the banner stays and has no dismiss button.
- `ThemeToggle.astro` (Light / Dark / System) ships no JS of its own and is hidden when scripts do not run.

## Motion implementation

Details and reduced-motion behaviour per effect are in [DESIGN](DESIGN.md#motion-inventory).

- **CSS first.** Keyframes use the app's motion tokens. No animation library ([MEMORY](MEMORY.md#why-there-is-no-motion-library)).
- **Receipt printing:** `ReceiptPrinter.astro` hides the paper under `html.js` (set before first paint) and `landing.ts` adds `.is-printing` when a third is in view: four timed feed steps, the stamp lands, a 3 px thud. Reduced motion or no JS: printed and stamped.
- **Scroll reveal:** `.reveal` in `base.css`, a CSS `view()` timeline (longhands, [MEMORY](MEMORY.md#the-css-minifier-breaks-scroll-driven-animations)), a rise only ([MEMORY](MEMORY.md#a-scroll-reveal-must-never-fade)).
- **IntersectionObserver fallback:** [landing.ts](../src/scripts/landing.ts) presses stamps when half visible (except `data-press="manual"` ones, which their owner presses: the beta form's SEAT SAVED), and starts each receipt printer once it is a third in view. It also drives the "What are we having?" demo (called "What should we eat?" in the app until 2026-12-27). Without JS, stamps, receipt and a sample pick are shown statically.
- **Meal story (2026-12-29; typing 2026-12-30, `PlaceList typed` splits the query into letters):** `meal.ts`. Wide screens: the frame and three scenes share one grid area and are `position: sticky` (the steps are `display: contents`), so only the text scrolls; an IntersectionObserver with a zero-height band at the middle of the viewport sets `data-step`. Narrower: each scene plays once at 40% visible. Without JS the sticky layout is off (`html.js` gate) and every step shows its own finished scene.
- **Play in view:** `landing.ts` adds `.is-on` once to `[data-play]` elements at 40% visible (the kitchen's stove and its tickets).
- **Steam (2026-12-30):** [Steam.astro](../src/components/brand/Steam.astro) builds three tapered ribbons at build time (Catmull-Rom centre lines, no runtime cost). Each wisp is its own small SVG with a static blur, so its transform and opacity animate on the compositor. The animation name is a custom property: a host sets `--steam: steam-rise` on the `.steam` element in the state it wants (served, open, in view); switching from `none` replays it. `--steam-delay` and `--steam-strength` tune it per host.
- **Hero plates and the table nudge (2026-12-30):** each plate is `.plate` (placement, resting `rotate`) > `.plate-shadow` + `.plate-body` (the drop keyframes) > `.dish` (round crop: the photo is scaled and shifted with a static transform set per photo by `--zoom`, `--cx`, `--cy`). `pick.ts` restarts `.is-nudged` on `[data-table]` after Another pick; the nudge animates the individual `translate`/`rotate` properties so it never fights the drop. The home pick card keeps hidden picks laid out (`visibility`) for one height, with their `<picture>` at `display: none` so the photo is fetched only when shown.
- **Kitchen (2026-12-30):** [Kitchen.astro](../src/components/landing/Kitchen.astro) is layered HTML over one 320 × 260 drawing: pot back, flame, lid, the four food glyphs (`Glyph`), splash drops, pot front, then two `Steam`s. Every moving part is its own element, so the motion stays on the compositor; the pot is a container (`cqi` units size the foods and drops). The pot is a `<button disabled>` until [kitchen.ts](../src/scripts/kitchen.ts) enables it; a stir restarts `.is-stirring` and cycles `data-pop`.
- **View Transitions:** cross-document `@view-transition { navigation: auto }` in `base.css` fades pages; the header has `view-transition-name: site-header`. No JS.
- All of it sits behind `prefers-reduced-motion`.

## Beta list: Pages Functions and D1

The "Save your seat" form ([JoinBeta.astro](../src/components/landing/JoinBeta.astro)) posts to `POST /api/beta`, a Cloudflare Pages Function ([functions/api/beta.ts](../functions/api/beta.ts)) that writes to a Cloudflare D1 database (free tier). Everything is first-party: no form service, no captcha, no third-party script.

- **Routing:** Pages compiles `functions/` at deploy. [public/\_routes.json](../public/_routes.json) limits Functions to `/api/*`, so static pages never invoke one. Only `onRequestPost` is exported; other methods fall through to the static 404.
- **Config:** [wrangler.toml](../wrangler.toml) has `pages_build_output_dir = "dist"`, so Pages takes the bindings and compatibility date from it (the dashboard shows them read-only). The D1 binding is `BETA_DB`: database `aftertaste-beta` for production, `aftertaste-beta-preview` for preview (`[env.preview]`; bindings are not inherited, so both blocks are kept in step). The secret `RATE_LIMIT_SALT` is set in the dashboard, never in the file. Wrangler is not a dependency: it runs pinned through `npx` (`wrangler@4.156.0`, also `WRANGLER` in `scripts/lib.mjs`).
- **Schema:** [migrations/0001_beta_list.sql](../migrations/0001_beta_list.sql). `beta_signups(id, email UNIQUE, city ≤ 80, heard IN (…), created_at)` and `beta_rate_limits(bucket, window_start, hits)`. No IP, user agent or other request data is stored.
- **Validation:** same origin only (`Origin` must match), `application/x-www-form-urlencoded` only, body ≤ 2 KB (`Content-Length` and the streamed body are both capped). Email is NFC-normalised, trimmed, lower-cased and checked (≤ 254, local part ≤ 64, a real-looking domain); city loses control characters and extra spaces and is cut to 80; `heard` must be one of the five values or becomes null. `INSERT … ON CONFLICT (email) DO NOTHING` dedupes.
- **Abuse protection:** a honeypot (`website`, off-screen, `aria-hidden`, `tabindex="-1"`); a minimum time to submit (`elapsed_ms` ≥ 2.5 s, sent only by the page script, which waits rather than send early; absent without JS); a rate limit of 10 attempts per network per hour, counted in D1 under `HMAC-SHA256(RATE_LIMIT_SALT, hour | CF-Connecting-IP)` so the IP is never stored and buckets change hourly; rows from finished hours are deleted after each request (`waitUntil`). Without the secret the limiter falls back to a random per-isolate salt and logs a warning.
- **Generic answers:** a new sign-up, a duplicate, a honeypot hit and a too-fast submission all get the same success. Other outcomes: `invalid` (400/413/415), `limited` (429, `Retry-After`), `error` (403 cross-origin, 503 missing binding or database error). Logs never contain submitted values.
- **Two response modes:** with `Accept: application/json` (the page script) the answer is JSON; otherwise a `303` to `/#joined`, `/#join-invalid`, `/#join-limited` or `/#join-error`, and CSS `:target` shows that message on the landing page (the form works without JS).
- **Headers:** `_headers` does not apply to Function responses, so the function sets `Cache-Control: no-store`, a `default-src 'none'` CSP, `nosniff`, referrer policy and HSTS itself.
- **Client:** `landing.ts` submits with `fetch`, shows the ticket at once (optimistic), presses SEAT SAVED on confirmation, or restores the form with the message; a polite live region announces each step and focus follows (ticket, the email field, or the message).
- **Tests:** `npm run test:beta` ([test-beta.mjs](../scripts/test-beta.mjs)) runs everything above locally against a throwaway D1. Setup, local runs and export: [DEV-GUIDE](DEV-GUIDE.md#beta-list).

## Deployment (Cloudflare Pages)

- Production branch **`main`**; every other branch gets a preview deployment at a `*.pages.dev` URL.
- Build command `npm run build`, output `dist`, root `/`, env var `NODE_VERSION=22.23.4`. One secret: `RATE_LIMIT_SALT` (Production and Preview). Bindings and compatibility date come from `wrangler.toml`.
- Production uses the D1 database `aftertaste-beta`; preview deployments use `aftertaste-beta-preview` (`[[env.preview.d1_databases]]` in `wrangler.toml`), so test sign-ups never reach the real list.
- Custom domain `theaftertaste.app` (apex, canonical).
- **`www` → apex** is a Cloudflare **Bulk Redirect** (list entry `www.theaftertaste.app` → `https://theaftertaste.app`, 301, with query string, subpath matching, path suffix and subdomains preserved, plus a proxied `A www → 192.0.2.1` DNS record). Full steps and the `curl` check are in the README "Domain" section.
- Zone settings that must stay off are listed in [RULES](RULES.md#privacy-and-third-parties).
- `npm run serve:dist` ([serve-dist.mjs](../scripts/serve-dist.mjs)) mimics Pages locally (clean URLs, `_headers` including the CSP, `_redirects`, 404) and is what the audits use. It does not run Functions: use `npm run dev:api` (`wrangler pages dev`) for the beta form.

## Quality tooling

`scripts/` holds the 12 gates (run by `npm run gates`), the audits (screenshots, axe, Lighthouse) and the asset generators. See [DEV-GUIDE](DEV-GUIDE.md#scripts). Live status and decisions: `.claude/project-state/`.
