# Rules

The hard rules for this repo. They are the source of truth; `CLAUDE.md` links here. See also [ARCHITECTURE](ARCHITECTURE.md), [DESIGN](DESIGN.md), [MEMORY](MEMORY.md) for why several of these exist.

## The app repo

- **Never write to the app repo.** Read it only (path in `APP_REPO_PATH`).
- **Never copy app code, config, secrets or git history** into this repo: no app `src/**`, no `app.config.js`, no `.env*` values, no backend, Google or RevenueCat keys or project references.
- **Only these may come from the app repo:** brand assets (SVG, icon PNGs), font files with their OFL licences, design-token _values_, and the legal markdown (via `npm run sync:legal`).
- `npm run check:no-app-code` enforces this with identifier patterns. With `APP_REPO_PATH` set it also compares the app's env values (never printed). It scans docs too, so do not write app-internal identifiers into Markdown.

## Privacy and third parties

- **No personal name on the site, except the legal name in the legal documents where required** ("Paras D Prasad" on `/privacy` and `/terms`, synced from the app repo). Everywhere else (pages, components, banner, footer, JSON-LD, OG images, meta, the beta-list addendum) the responsible party is "Aftertaste" and copy says "we" and "us". JSON-LD has an `Organization` "Aftertaste" and never a `Person`; the home page's `SoftwareApplication` lists `operatingSystem: "Android"` (decision 2026-12-06) and has **no `aggregateRating` and no `review`**: there are none, and fabricating them breaks Google's rules. The "Who makes Aftertaste" block on `/support` says "we" and "made in India", with no name. `npm run check:no-name` fails if the owner's first name appears in `dist/` outside the legal pages, and warns on the legal pages if it is not in the exact legal form. Keep that gate as it is; do not make it stricter.

- No analytics, cookies, trackers or third-party requests. **One exception (2026-11-28): `/patron`, after a tap** (see Payments). Fonts and assets are self-hosted. Astro telemetry is off in the npm scripts.
- **First-party only.** Anything that collects data runs on our own Cloudflare Pages Function and D1 database. No form services, no captcha or bot-check scripts, no email-marketing embeds. The beta form posts only to `/api/beta` (`form-action 'self'`, `connect-src 'self'`).
- **Beta list data minimisation:** store only the form's fields and the sign-up time. Never store or log IP addresses, user agents or submitted values; rate limiting uses a keyed, hourly-rotating hash ([ARCHITECTURE](ARCHITECTURE.md#beta-list-pages-functions-and-d1)). Answer duplicates and bots like a success. Any change to what is collected must be reflected in the privacy policy (section 13, in the app repo) first, then re-synced.
- **No secrets in the repo.** `RATE_LIMIT_SALT` lives in the Cloudflare dashboard and in a git-ignored `.dev.vars`. The D1 `database_id` in `wrangler.toml` is an identifier, not a secret. Exported sign-ups are personal data: keep them out of the repo (`exports/` is git-ignored).
- Cloudflare Web Analytics is off. Enabling it needs a deliberate decision plus CSP and privacy-copy changes (README "Analytics").
- Keep these Cloudflare features **off** (they inject scripts or rewrite HTML and break the CSP): Email Address Obfuscation, Rocket Loader, automatic Web Analytics, "JavaScript detections".

## Payments (`/patron`)

The page was `/coffee` until 2026-11-28; `/coffee` 301s to `/patron`.

- The support page `/patron` (Buy Me a Coffee and UPI) is **never linked from the pages the app opens: `/` (About → Website), `/privacy`, `/terms`, `/content-guidelines` and `/support`**, and those five pages (footer included) contain no `buymeacoffee.com` link and no `upi://` link. Google Play's payment policy must not see off-store payment prompts there. They use the footer variant without the "Buy us a coffee" link (`BaseLayout` `coffeeLink` is off by default; the feature pages, guides and 404 opt in; the home page stopped on 2026-12-27). `npm run check:payments` (a gate) fails otherwise.
- UPI links never carry a payee name (`pn=`) or an amount: the UPI app shows the bank-verified name and asks for the amount. The gate fails on `pn=` in any `upi://` link in `dist/`. Only the UPI ID value is copied from the app repo (into `site.upiId`), never the payee name.
- The UPI QR is generated at build time (inline SVG); never use or copy the app's QR image.
- **The one exception to "no third-party scripts or embeds" (owner decision, 2026-11-28): `/patron`, only after a tap.** Nothing third-party loads with the page. Tapping "Buy Me a Coffee" opens `https://buymeacoffee.com/widget/page/<id>` in our own native `<dialog>` (the page its widget builds, without its script, bubble or cookie). It is a real `rel="noopener"` link first, the no-JS and failure fallback, with no logo or brand colours. Bondin was removed on 2026-12-05 (it retired support payments); do not add it back. Only `/patron` gets the wider CSP and Permissions-Policy (`public/_headers`: `frame-src https://buymeacoffee.com`, `payment=` delegated to that origin; `style-src` stays `'self'`, `connect-src` stays `'self'`, never `unsafe-inline`). `check:csp` fails if any other host or page is added. Do not load this iframe on page load, and do not use `widget.prod.min.js` (it needs DOMContentLoaded, draws a bubble and writes a cookie).

## CSP

- Strict policy in `public/_headers`: `default-src 'none'`, scripts `'self'` plus one hash, styles `'self'`, `connect-src 'self'`, `form-action 'self'`. Forms must post to a same-origin path.
- **No inline scripts except the theme script and the `/patron` script (copy button, thank-you stamp)**, whose SHA-256 hashes are in `_headers`. After editing `src/scripts/theme.js` or `src/scripts/patron.js` run `npm run csp:hash`.
- No inline `<style>`, no `style=` attributes, no `unsafe-inline`/`unsafe-eval`. The build is configured so Astro never inlines styles or scripts (`inlineStylesheets: 'never'`, `assetsInlineLimit: 0`).
- JSON-LD blocks are data, not scripts, and are allowed.
- `npm run check:csp` enforces all of this, including `form-action`/`connect-src` and same-origin form actions.
- Pages Function responses do not get `_headers`: a Function sets its own security headers.

## JS budget

- Landing page: ≤ 30 KB gzipped JS (module scripts plus the inline theme script). It is ~2.4 KB today.
- `/privacy`, `/terms`, `/content-guidelines`, `/support`, `/404`: no script files at all (only the inline theme script).
- No UI framework and no animation library. `npm run check:budget` enforces it.

## Dependencies

- **Pin every dependency to an exact version** published at least **14 days** earlier (`.npmrc` sets `save-exact=true`).
- Install with `npm install --before=<ISO date 14 days ago>` so the transitive tree is equally old. Record the choice in `.claude/project-state/decisions.md`.
- Node is pinned in `.nvmrc` (22.23.4) and `engines`. A newer Node (for example 22.23.5) is adopted only once it is 14 days old.
- Lighthouse and Wrangler (`wrangler@4.156.0`) run through `npx` at pinned versions and are not dependencies. Bump Wrangler only to a release at least 14 days old, in `package.json` scripts, `scripts/lib.mjs` and the docs together.

## URLs and hosts

- **HTTPS only.** `.app` is an HSTS-preloaded TLD, so `http://` links never work. Never write one (XML namespace identifiers are the only exception).
- One canonical host: `https://theaftertaste.app`. `www` redirects to it through a Cloudflare Bulk Redirect. No other site hosts.
- `npm run check:seo` fails on either mistake.

## Copy

- Warm, short, specific, sentence case. Write as people talking to a person, in "we" and "us" (never first person singular, never a personal name).
- **Voice (decision 2026-11-17):** landing section copy is short and self-explanatory, with light, family-friendly Gen Z / Gen Alpha slang used sparingly (about one phrase per section, never in privacy, legal or error text; no emoji). Privacy and feature claims keep their exact meaning.
- **Banned words:** unlock, elevate, seamless, revolutionize, delve, supercharge, game-changer, "in today's fast-paced world", effortlessly, all-in-one.
- No emoji, no stock-photo language, no hype. Feature names are the app's own (Want to try, Tried, What are we having?, Pick for me, Try out Today, Digested; dish types Food, Drink, Dessert; Gallery filters Type, Diet, Taste 4+, Must-try).
- **Fewer "eat" words (app wording, 2026-12-27):** prefer had, tried, go for and go back for over eat and ate ("Rate what you had", "what you've had over the last 30 days"). Keep a natural search phrase where changing it would hurt search; the kept lines are listed in `.claude/project-state/decisions.md` (2026-12-27). Legal text is never edited for this.
- Demo places and friends are invented examples, and the demo says so. **One demo diary** ([`src/config/demo.ts`](../src/config/demo.ts)) feeds every replica: the same places, dishes, prices, ratings, dates and photos on every page. Never hard-code a sample place or dish in a page; add it to the demo diary. Place names are checked against well-known restaurants before use. No fake reviews, testimonials, user counts or press quotes.
- Legal text is quoted from the app repo as written (no smart quotes, no edits). Fix wording in the app repo and re-sync.
- Status copy is honest about platforms and status (owner, 2026-12-06): Aftertaste is in private beta for **Android, with iOS coming later**. Write "Android first, iOS later" or "for Android, iOS coming later", or name no platform. Never say "Android only", and never imply iOS or a store listing exists. While `site.playStoreUrl` / `site.appStoreUrl` are null, nothing may imply the app can be downloaded ("Private beta · still cooking", "Join the beta").
- Sample content (demo places, diary placeholders, sample receipts, the taste report) is labelled as sample on the page.

## Design

- No "AI slop": no gradient blobs, glassmorphism, stock photos of people or lifestyle scenes, emoji, three-icon feature rows, testimonial carousels, or fade-up-on-everything. Examples in [DESIGN](DESIGN.md#do-and-dont).
- **Demo food photos (owner, 2026-12-27):** the app replicas show real food photos, only from the demo diary. Free-licence only (Unsplash non-Plus, Pexels, CC0 / public domain), commercial use with no credit required; food only, no recognisable people, logos or brand names; each photo matches its dish name; self-hosted through `astro:assets` (AVIF/WebP, sized slots, alt text). No credits on the site; every photo's source and licence is listed in [DEMO-PHOTOS](DEMO-PHOTOS.md).
- No new colours without a decision in `.claude/project-state/decisions.md`. Use tokens, not literals.

## Accessibility and motion

- WCAG 2.2 AA: contrast (`npm run check:contrast`), visible focus, keyboard operation, accessible names that match visible text, a skip link, semantic landmarks.
- **Every animation has a `prefers-reduced-motion` fallback that is static and complete.** The base stylesheet has a catch-all, but each effect should still define its own resting state. Content must be fully readable with no JS and no motion.
- No horizontal overflow from 320 px.

## Git workflow

Mirrors the app repo: `task/<name>` → `work-branch` → `main`.

- One `task/<short-kebab-name>` per task, branched from the latest `work-branch`. Local checkpoint commits, conventional and descriptive messages.
- **Claude never pushes or merges until the human replies "approved".** After "approved": push the task branch, merge into `work-branch` with `--no-ff`, run `npm run gates`, push `work-branch`.
- **Claude never commits to, merges into or pushes `main`.** Only the human promotes `work-branch` to `main`, which is the production deploy (Cloudflare Pages).
- No force-push, no rewriting pushed history, no branch deletion, never discard uncommitted work. On a merge conflict, stop and report.

## Quality gate

**Every change must pass `npm run gates`** before commit; changes to the beta form or function must also pass `npm run test:beta` (13 gates: build, `astro check`, ESLint, Prettier, html-validate, links, SEO, CSP, JS budget, contrast, payment links, no-app-code, no personal name). Details in [DEV-GUIDE](DEV-GUIDE.md#gates).
