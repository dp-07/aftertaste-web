# Decisions

## 2026-11-12 — Website v1 foundation

- **Astro 7.4.4 + plain CSS, no UI framework.** Static pages with a few interactive moments; Astro components cover it with zero framework runtime.
- **Node 22.23.4.** Astro 7.4.4 requires Node >= 22.23.4; 22.23.4 (2026-10-20) is the newest 22.x at least 14 days old. 22.23.5 (2026-11-11, security release) can be adopted once it is 14 days old.
- **TypeScript 6.0.3, not 7.0.2.** `@astrojs/check` 0.9.12 supports `^5 || ^6` and `typescript-eslint` 8.72.1 supports `<6.1.0`.
- **Whole tree at least 14 days old.** Installed with `npm install --before=2026-10-29T00:00:00Z`, so transitive packages obey the same rule as direct ones.
- **`@astrojs/markdown-remark` is a direct dependency.** Astro 7 deprecates `markdown.remarkPlugins`; the replacement is `markdown.processor: unified({...})` from this package (an optional peer of astro).
- **No `motion` library.** Every effect is CSS (keyframes, scroll-driven animations, View Transitions) plus a few lines of IntersectionObserver. The app's springs are its press easing `cubic-bezier(0.3, 1.3, 0.5, 1)`, which CSS reproduces exactly; a spring engine would add JS for no visible gain.
- **Colours via `light-dark()`.** One declaration per token with both values side by side, mirroring the app's light/dark token table; `data-theme` sets `color-scheme` to force a theme.
- **Fonts subset with fonttools 4.55.0** (a local tool, not a dependency): Latin + ₹. DM Mono and Prata lack ₹, so the mono stack falls back to DM Sans for it. Metric-matched local fallbacks (`size-adjust`, ascent/descent overrides measured against Georgia, Arial, Courier New) keep the swap from shifting layout.
- **Root commit on `work-branch`.** The repo was empty; committing there keeps `main` untouched for the human.
- **Astro telemetry disabled** in npm scripts (`ASTRO_TELEMETRY_DISABLED=1`), in keeping with the no-tracking stance.

## 2026-11-12 — Quality pass (phase 6)

- **Accessible colour roles (WCAG AA) using existing values only.** Some of the app's pairings fall below AA on the web: paprika small text on oat (4.49:1), cream on dark-mode paprika buttons (3.56:1), herb on herbSoft (3.73:1), paprika stamp ink on dark raised (4.10:1). New roles in tokens.css, no new colours: `--primary-ink` (light uses the app's primaryPressed #A8361F), `--btn-bg` / `--btn-bg-hover` (dark uses #A8361F / #C2412D), `--herb-ink` (light uses the brand olive stamp ink #4E6B2F), `--stamp-paper` (dark uses surface), `--todo-ink`. Icons, meters, markers and large numerals keep `--primary` (3:1 thresholds). `npm run check:contrast` (a gate) checks every pair in both themes. `--faint` is never used for text. Worth considering for the app too.
- **Mono font stack order.** `'DM Mono', 'DM Mono fallback', 'DM Sans'`: with DM Sans second, the preloaded DM Sans stood in for DM Mono while it loaded and the legal meta line rewrapped (CLS 0.17 on mobile). DM Sans still supplies ₹.
- **`content-visibility: auto` on below-the-fold landing sections** (not the sticky receipt section). Mobile Lighthouse went from 93 (TBT 296 ms, LCP render delay 800 ms) to 100 (TBT ~0, LCP 1.66 s).
- **Hero seal only on wide layouts**: on phones and tablets it covered the app's own content in the screenshot.
- **Header home link** takes its accessible name from the wordmark ("Aftertaste"), so the name matches the visible text (WCAG 2.5.3).
- **Scroll-driven CSS is written in longhands**: the CSS minifier folds `animation-timeline` into the `animation` shorthand, which browsers reject.
- **html-validate `valid-id` is relaxed**: Astro's heading slugs start with digits (`3-your-location`), which is valid HTML5.

## 2026-11-12 — Domain moves to theaftertaste.app

- **Canonical URL `https://theaftertaste.app`, contact `hello@theaftertaste.app`** (human decision). `.app` is HSTS-preloaded, so HTTPS only; `check:seo` now fails on any `http://` URL (XML namespaces excepted) or any site host other than `theaftertaste.app` / `www.theaftertaste.app`.
- **www → apex via Cloudflare Bulk Redirects**, per Cloudflare's Pages guide; `_redirects` cannot match hostnames.
- **`sync:legal` rewrites links to the old domain** onto the canonical URL and records the count (`siteLinksRewritten`). It does not rewrite the legal contact email: that is policy wording and must change in the app repo.

## 2026-11-13 — Website v2: private beta and the beta list

- **"Still cooking" until launch.** No Play badge while `site.playStoreUrl` is null (the component and config stay for launch); every CTA points at the beta form.
- **Banner state in the inline theme script.** Hiding a dismissed banner before first paint is the only way to avoid a layout shift, and non-landing pages ship no script files. Cost: the theme script's CSP hash changes with it.
- **First-party beta list on Cloudflare Pages Functions + D1** (free tier), not a form service: no third-party requests, data stays in our account. `public/_routes.json` limits Function invocations to `/api/*`.
- **Wrangler via `npx`, pinned to 4.156.0** (2026-10-29, the newest release at least 14 days old), not a dependency: like Lighthouse, it is a tool, and it is large. The Workers types used by the function are declared locally (no `@cloudflare/workers-types`).
- **`wrangler.toml` holds the D1 binding** (Pages then reads bindings from it); the secret `RATE_LIMIT_SALT` stays in the dashboard. The `database_id` is not a secret.
- **Rate limit: 10 attempts per network per hour**, counted in D1 under `HMAC-SHA256(salt, hour | IP)`. Generous because Indian mobile carriers put many users behind one IP (CGNAT). The raw IP is never stored; buckets rotate hourly; finished hours are deleted on the next request.
- **Minimum time enforced only when JS ran.** Without JS there is no trustworthy timer (no cookies, no server-rendered token on a static page), so no-JS sign-ups rely on the honeypot, rate limit and validation. The page script waits rather than send early.
- **Generic success for duplicates, honeypot hits and too-fast submissions**, so the endpoint never reveals who is on the list.
- **No-JS outcomes via `:target`.** The function 303s to `/#joined` and `/#join-*`; CSS shows the message. No extra pages.
- **Optimistic UI with confirmed stamp.** The ticket appears at once; the SEAT SAVED stamp lands only on confirmation, and the live region announces only "Saving…" and the real outcome.
- **Privacy addendum on `/privacy`** (site-authored, clearly labelled) until the app repo's policy covers the beta list. Retention: until six months after launch or until removal is requested.
- **One new motion moment:** the opener's place name fading on scroll (scroll-driven mask via `@property`). The COMING LATER stamp is static (a label, not a verdict).
- **New sample place:** "Clock Tower Tea Stall" (invented, like the other demo places).

## 2026-11-14 — v2 approval round

- **Android and iOS.** Aftertaste is a native app for both platforms, both still cooking (iOS parked). The site never says "Android only"; JSON-LD `operatingSystem` is "Android, iOS"; the store-badge config covers both (`playStoreUrl`, `appStoreUrl`), hidden until launch URLs exist. `PlayBadge` became `StoreBadge` (`store="play" | "appStore"`).
- **Separate preview database.** `aftertaste-beta-preview` is bound under `[env.preview]` so preview deployments never write to the real list.
- **Console copy of the migration.** `migrations/console/0001_beta_list.sql` (no comments, one statement per line) because the D1 Console runs pasted SQL as one line. Kept at the owner's requested path although Wrangler then lists it as a migration too (idempotent, so harmless).
- **The temporary `/privacy` addendum is removed**: the app repo's policy now has section 13 "Website beta list"; the consent link points at `#beta-list`.

## 2026-11-14 — Console SQL moved out of Wrangler's way

- `migrations/console/0001_beta_list.sql` (was `migrations/0001_beta_list.console.sql`): Wrangler applies every `.sql` directly in `migrations/`, not subfolders, so the console copy is no longer listed as a migration.

## 2026-11-14 — Legal re-sync @ ad07126

- The app repo's section 13 now has the explicit id `{#beta-list}` and the rate-limiting sentence; the site re-synced and the consent link uses `/privacy#beta-list` (no longer the numbered slug).

## 2026-11-14 — Legal re-sync @ 2d33417

- Section 13 timing wording softened in the app repo (the code changes every hour and old codes are deleted automatically), matching the function, which clears finished hours on the next request. Site re-synced; `#beta-list` still resolves.

## 2026-11-14 — Coffee page (`/coffee`)

- **Buy Me a Coffee and UPI on one page,** out of the nav, in the sitemap. Linked from the landing page (after the FAQ) and the footer, never from `/privacy`, `/terms`, `/support` (Play payment policy; enforced by `check:payments`).
- **UPI link has no `pn` and no amount.** Only the ID value comes from the app repo.
- **QR generated at build** with `qrcode-generator@2.0.4` (devDependency, published 2025-08-07, zero dependencies, installed with `--before=2026-10-31`).
- **Second inline-script hash** for the Copy button; `csp:hash` rewrites both hashes.
- **Colours:** the QR card uses the literals `#fff` and `#16130f` in both themes (must stay scannable); no other new colours.

## 2026-11-14 — Tokens aligned to App UI v1.9

- Adopted the app's v1.9 values for roles the site shares: `--muted` (light), `--faint` (both), `--primary-ink` (dark), `--primary-pressed` (dark), `--danger` (dark). `--herb-ink` and `--stamp-paper` already matched.
- Kept stricter: `--btn-bg` dark #A8361F (app `primaryFill` #C2412D in dark). No new colours were introduced.

## 2026-11-17 — App sync: suggestions batch 1 (app @ 57cb5cb, App UI v1.10)

- **Two new spreads:** 04 Today’s pick (a token-built replica of the app’s card) and 07 Gallery (On this day strip, month section, mosaic). Smaller features go into a new **10 More in Aftertaste** index (menu and booking, Tried, search a place or a craving). Sections re-numbered 01–15.
- **Booking privacy stated wherever booking appears** (index line and a new FAQ), per the human’s instruction; checked against the app’s owner-only table and storage policies. Menu-photo visibility is not mentioned until the privacy policy covers it.
- **Paper pattern adopted only inside the Today’s pick card**, not page-wide: the editorial frame stays flat oat with hairlines, and LCP/CLS are untouched. New token `--pattern-opacity: 0.1` (the app’s `balanced` preset); no new colours.
- **New stamp variant** `todaysPick` (TODAY’S PICK), as in the app’s v1.10.
- **Web deviation:** the Gallery replica puts “1 year ago” under each photo, not on the scrim (cream on the scrim is below AA).
- **Legal held back (STOP):** the policy does not yet cover menu photos, booking details or the fuller export; proposals in `app-sync-report-20261117.md`.

## 2026-11-17 — /coffee tweaks and a page-wide doodle background

- **UPI ID hidden, copy-only.** `/coffee` shows a "Copy UPI ID" button instead of the ID; the value lives in a `data-upi-id` attribute and `coffee-copy.js` reads it (CSP hash re-generated). The ID is still in the `upi://` link and the QR, as before.
- **QR behind a toggle.** A native `<details>` styled as a secondary button, so it works without JS and needs no new script.
- **Page-wide doodle layer (owner request), a deliberate exception to "no page-wide pattern".** `body::before` masks `src/assets/doodle-tile.svg` in `--muted` at `--doodle-opacity` 0.14 (new tokens `--doodle-opacity`, `--doodle-size`; no new colour). 0.14 is the highest opacity at which `text`, `muted` and `primary-ink` pass AA on the composite; 0.16 failed, so `check:contrast` now carries three `bgDoodle` pairs. "Web themed" was read as themed to the Aftertaste food diary, not generic web or tech art; the tile reuses the brand cap and adds simple food and diary line art.
- **Footer sentence:** "Buy Me a Coffee" is now an external ink link (`rel="noopener"`, opens in a new tab), the same plain-link treatment as the main button.

## 2026-11-17 — Quieter doodle in light mode, sticky header

- **Doodle ink is per theme** (`--doodle-ink` via `light-dark(color-mix(...))`, replacing `--doodle-opacity`): 8% `--muted` in light, 14% in dark. At 14% the light version distracted from small text; dark was right. `check:contrast` carries per-theme composites.
- **The site header is sticky** (`position: sticky`, opaque `--bg`, hairline below, fixed height `--header-h` 3.75rem (60 px, tightened from 4.75rem; wordmark 32 px), z-index 50 under the skip link). The beta banner above it still scrolls away. In-page sticky blocks (legal and support contents, landing "Privacy" and "Every meal" copy, the receipt section) and `scroll-padding-top` are offset by `--header-h`.

## 2026-11-17 — Header styling

- **Cream paper strip with a double ledger rule.** `SiteHeader` uses `--surface` (not `--bg`) and a `3px double --line-strong` bottom border, echoing the app's cards. Hover and current-page links get a `--primary-soft` pill (`--text` on it is already a gated pair); the current page also gets a small `--primary` dot instead of the underline.
- **"Join the beta" pill in the header** (`--btn-bg`, links to `site.betaAnchor`), shown only when the header is at least 52rem wide so it never crowds the wordmark, links and theme toggle. Narrow screens keep the beta banner's link. No new colours.

## 2026-11-17 — Shorter landing copy with light slang

- **Owner asked for less text and a Gen Z / Gen Alpha flavour.** The hero blurb and the body text under every landing section heading (02-14, plus Save your seat) were cut to one short lead and one short line each, with a few slang touches ("Lowkey tragic", "Free recs, basically", "Come with receipts", "Main character energy", "nothing sus"). Headings, FAQ answers, the form's consent and error text, and the app-feature names are unchanged. Privacy promises were shortened without changing what they claim (each still matches its policy section). Recorded as a voice rule in RULES "Copy".

## 2026-11-17 — The hero screenshot follows the site theme

- **Two screenshots, one frame.** `PhoneFrame` takes `src` (light) and `srcDark`. System theme: one `<picture>` whose dark `<source>` carries `media="(prefers-color-scheme: dark)"`, so only the matching image is fetched and it keeps the hero's high priority. A manual toggle against the system theme swaps in a lazy second `<picture>` with CSS (`:root[data-theme]` inside a `prefers-color-scheme` query), downloaded only if shown. No JS added, so the CSP hashes and JS budget are untouched.
- **`npm run placeholders` renders both** from the app's light and dark tokens and the brand's light and `-dark` glyph colours. Real screenshots replace both files (README "Screenshots").

## 2026-11-17 — More doodles

- **Doodle tile grows to 520 px** (`--doodle-size` clamp(340px, 42vw, 520px), so each doodle keeps its on-screen size) and holds 22 objects instead of 14: added burger, churros, takeaway noodle box, momo, chai glass, cinnamon roll (the brand's "e"), verdict stamp, bookmark, camera, dice and a dashed route. Food from the site's own sample copy and the app's own motifs; no lettering, one ink. Density stays close to before so light mode does not get louder.

## 2026-11-17 — Back-to-top button

- **A fixed bottom-right button on every page**, shown after scrolling about 60% of a screen. The button is the brand seal (the owner chose it over a paprika disc with an up-pointing mushroom) bare (no background disc or shadow), with a "Back to top" label on hover and focus; it sits inset from the corner (gutter from the right, 2.5 rem from the bottom). No new colours: `--text`, `--bg` (label).
- **Small inline script, hashed.** `src/scripts/to-top.js` joins the theme and /coffee scripts in `public/_headers` (`npm run csp:hash` hashes all three). No script file ships, so the no-JS budget for legal, support and 404 is unchanged. Without JS the button stays hidden.

## 2026-11-27 — Web revamp: short home, feature pages, interactive replicas

Owner feedback: one very long page, crammed, too many words, not intuitive. Branch `task/web-revamp-20261127`; recon in `web-revamp-recon-20261127.md`.

- **Information architecture.** Home = hero (status line, wordmark + tagline as the one h1, one line, call to action, the sealed mushroom) → "Three small habits" (#how-it-works) → feature teaser row (#features) → one privacy line (#privacy) → the beta form (#join). Feature pages, each with one h1 and two to four short blocks: `/log` (search or type in a place, Near you, rate a dish, Gallery), `/today` (Today's pick, Pick for me, Want to try, From friends: the ways the app helps you choose), `/receipt` (the receipt, every meal counts), `/taste-report` (replica, how it is made, the four data blocks from policy §8). The FAQ moves to `/support#questions`. One list, `src/config/features.ts`, drives the header menu, teasers, hero tags, footer of each page ("Next up") and old-anchor moves.
- **Cut or merged.** Cut: "Sound familiar?" opener (the hero line carries the problem), "From the diary" strip and `src/config/diary.ts` (placeholder photos; site-only editorial), "More in Aftertaste" index (Menu and booking, Tried, Search a craving: smaller features; Tried survives in the Want to try line), the coffee note on home (the footer keeps /coffee), the hero phone frame with the placeholder screenshot (`PhoneFrame` kept for real screenshots), numbered running heads on home. Merged: Want to try, What should we eat? and From friends into `/today`; Near you and Gallery into `/log`; Every meal counts into `/receipt` (one chai receipt instead of two); the six home privacy promises into one line plus the policy link.
- **Header.** Wordmark, a Features menu (four rows with one line each), Privacy, the beta pill and the theme toggle; on narrow screens a single Menu sheet (features, Privacy, Support, the beta button, the theme toggle). Both are native `<details>`; one-open-at-a-time, Escape, outside click and close-on-link live in the inline theme script so legal, support and 404 pages still ship no script files. Cream strip and double ledger rule kept.
- **Old anchors.** Fragments never reach the server, so `src/scripts/moved-anchors.ts` on the home page maps `#todays-pick`, `#want-to-try`, `#what-should-we-eat`, `#from-friends`, `#near-you`, `#gallery`, `#receipt`, `#every-meal`, `#more`, `#taste-report`, `#questions` to their new pages (`location.replace`); `#how-it-works`, `#privacy` and `#join` stay on home; `#sound-familiar` and `#from-the-diary` land on home. Without JS a visitor stays on home, which links everywhere. `_redirects` gains trailing-slash rules for the new pages and `/todays-pick`, `/receipts`, `/faq`.
- **Interactions (one each, no new dependency, all CSS or small vanilla modules).** Hero seal: hover (mouse, on the seal) or tap lifts the lid −16° and three stamp tags fan out (−2°, +3°, −4°, staggered) linking to Log a place, Today's pick, The receipt; Escape closes; without JS the lid is open and the tags are links; reduced motion keeps the lid shut and fades the tags. The taste report is not a hero tag, so the hero never shows the app menu's "Your taste report" tag (instruction 2026-11-26). Today's pick: photos are a scroll-snap track (swipe, arrow keys), "Another pick" cycles three sample places with an opacity fade and a polite announcement; without JS the first place shows and the button is hidden. Receipt: prints in the brand's four steps when a third is in view, the LOGGED stamp lands, then a 3 px thud; the hidden state is gated on `html.js` (set before first paint) so nothing flashes; reduced motion or no JS = printed and stamped. Taste report: numbers count up once (900 ms, ease-out) when half in view; final values are in the markup, numbers are aria-hidden and each tile has one sentence for screen readers. Scroll reveal: `.reveal`, CSS scroll-driven, a 1.5 rem rise only (never a fade, so an element resting half in view keeps full contrast). No custom cursor (an accessibility and taste risk for little gain).
- **Tagline and status unchanged.** "Taste you don't want to forget." exactly; "Private beta · Android and iOS · still cooking"; no download implied.
- **/today wording (owner, at approval):** "Open Today’s pick in the app" instead of "Tap the mushroom on Home" until production-direct ships the mushroom menu (TASKS).

## 2026-11-28 — `/coffee` becomes `/patron`

- **Owner request.** The tip page's route is `/patron` (`src/pages/patron.astro`); content, title and the footer's "Buy us a coffee" label are unchanged. `/coffee` and `/coffee/` 301 to `/patron` in `_redirects`, so shared links keep working. The payments rule is unchanged: `/patron` (and the old `/coffee`) is never linked from `/privacy`, `/terms` or `/support`; `check:payments` forbids both paths there.
- **App repo (not touched):** its source never links to the page; its `check:store-links` guard looks for "/coffee" and should also look for "/patron" (a change for the app repo).
- Dated history (sync reports, older decisions) keeps the old path.

## 2026-11-28 — `/patron` redesigned: three option cards, Bondin as a link (`task/web-patron-20261128`)

- **Route.** `/patron` (renamed from `/coffee`, 301 kept for `/coffee` and `/coffee/`; the released app links to `/coffee`). No internal link to `/coffee` remains in `src/`; only the redirect, the `check:payments` guard and dated history mention it.
- **Layout.** Headline plus one lede line, then three equal cards, each with a one-line "best for". "What your coffee does" list removed (it was unverified copy about where money goes). A THANK YOU stamp (`Stamp` variant `thanks`) presses after any tap; hidden without JS, no animation under reduced motion.
- **Bondin and Buy Me a Coffee: links first, checkouts on tap (owner request, same day; first built as link-only).** The owner asked for the providers' widgets. Chosen: tap-to-load, nothing third-party on page load. Bondin: `bondin.io/embed/v1.js` is injected on the first tap and `bondin-support.open()` is called from our button. Buy Me a Coffee: its `widget.prod.min.js` is **not** used (waits for DOMContentLoaded, draws a floating bubble, writes a `visited` cookie, needs inline styles); its widget page `https://buymeacoffee.com/widget/page/parasdp` (apex; `www` 301s) opens in our own `<dialog>`. Links remain the no-JS and failure fallback (script error → navigate to the link).
- **CSP/Permissions-Policy, `/patron` only.** `public/_headers` has a `/patron` block: `! Content-Security-Policy`, `! Permissions-Policy`, then a policy with `script-src … https://bondin.io`, `frame-src https://bondin.io https://buymeacoffee.com` and `payment=(self "https://bondin.io" "https://buymeacoffee.com")`. `style-src`/`connect-src` unchanged (no `unsafe-inline`; both widgets style through the CSSOM, except Bondin's hidden element's shadow `<style>`, a harmless console CSP error after the tap). `check:csp` validates both policies and the host allowlist; `serve-dist.mjs` now models Cloudflare's join/detach semantics; `update-csp-hash.mjs` updates every policy. **Unverified on Cloudflare itself:** that `!`-detach followed by a new header in the same block yields one CSP; check the preview deploy (`curl -sI`). If it does not, the browser applies the stricter intersection and the checkouts fail to open (they fall back to the plain links).
- **Known costs.** After a tap, each provider's page runs its own scripts and cookies (Buy Me a Coffee's checkout loads Stripe, Google Tag Manager and a cookie banner; Bondin's loads its own app). Neither script has SRI (Bondin's `v1.js` is unversioned). Both checkouts show the owner's name ("Support Paras" / "Paras D Prasad"), which the site itself otherwise never publishes. The privacy policy (app repo) does not mention these embeds; flagged for the human.
- **UPI link unchanged.** Same `upiUrl()` for the deep link and the QR (one source). The brief asked for the payee name in the link; it was not added, because `check:payments` and the no-personal-name rule forbid `pn=` (the UPI app shows the bank-verified name).
- **Privacy policy.** Section 5 names "Buy Me a Coffee and UPI" for the app's Support screen and does not name Bondin; terms section 7 says other versions may use "external services under their own terms". A plain outbound link on the website needs no policy change, so none was made. If the app's Support screen later adds Bondin, the app repo's policy should name it.
- **Not carried over.** `task/patron-route` also hand-edited the synced `src/content/legal/privacy.md` ("Who is responsible" line); that edit is not in this branch (legal text changes only in the app repo, then `npm run sync:legal`). Flagged for the human.
- **Script renamed** `src/scripts/coffee-copy.js` → `patron.js` (copy button plus stamp); CSP hash updated.

- **Card order and label (owner, later 2026-11-28).** Order is Bondin, Buy Me a Coffee, UPI (UPI last). The Buy Me a Coffee button reads "Buy Me a Coffee" (no "Support with"); Bondin's reads "Support with Bondin".

- **QR behind a toggle (owner, 2026-11-28).** On desktop and tablets the UPI QR opens from a "Show QR code" button (176 px, so it still scans), keeping all three cards the same height. `html.js` gates it: no JS means no toggle and a visible QR. The deep link and QR still come from `upiUrl()`.

## 2026-12-04 — Tagline changed to "The taste you want to remember." (`task/web-tagline-20261204`)

- **Change.** "Taste you don’t want to forget." → "The taste you want to remember." (owner request). Source of truth is `site.tagline` in `src/config/site.ts`; it feeds the hero h1, footer, home `<title>` (lower-cased, final period dropped: "Aftertaste: the taste you want to remember"), OG/Twitter alt text and JSON-LD. Hard-coded copies updated: `public/site.webmanifest`, the home/default OG render in `scripts/render-og.mjs` (images re-rendered with `npm run og`), `CLAUDE.md`, `docs/PRD.md`.
- **Not rewritten.** Dated history (earlier sync reports, the 2026-11-26 and 2026-11-27 entries above, the recon table) and the app ledger `app-sync.json` (which records the app's own wording) keep the old text on purpose.
- **Website only.** The app's Login/About may still use the old tagline; the next `sync-with-app` run should report that as a deliberate difference, not drift.

- **No final full stop (owner, later 2026-12-04, `task/web-tagline-nostop-20261204`).** The tagline is now "The taste you want to remember" everywhere it is shown (hero h1, footer, OG image, alt text). The web manifest description reads "The taste you want to remember: a private food diary for Android and iOS." so the sentence still breaks cleanly. The title builder's trailing-period strip in `BaseLayout.astro` is now a no-op and is left in place.

## 2026-12-05 — Bondin removed from `/patron` and everywhere on the live site (owner request)

- Bondin retired support payments: its embed script now registers a stub `<bondin-support>` with no `open()` (console error `bondin.open is not a function`) and `https://bondin.io/dp_paras07/support` answers HTTP 410 "Support payments retired".
- Removed the card, its copy, `bondin*` keys in `src/config/site.ts`, the loader in `src/scripts/patron.js` (hash refreshed), `https://bondin.io` in `script-src` / `frame-src` / `payment=` in `public/_headers`, and the allowlist entry in `scripts/check-csp.mjs`. `/patron` now has two cards (Buy Me a Coffee, UPI). Earlier decisions and reports that mention Bondin are history and are left as written.

## 2026-12-06 — SEO pass (`task/web-seo-20261206`, owner brief)

- **Brand descriptor "Aftertaste food diary".** The home title is "Aftertaste food diary: the taste you want to remember"; the four feature pages and the three guides end "· Aftertaste food diary" (`titleSuffix={site.descriptor}`). Support, legal and patron keep "· Aftertaste". `og:site_name` stays "Aftertaste". The tagline is unchanged.
- **Platform wording: "Android first, iOS later" (owner).** Replaces "Android and iOS" in the hero eyebrow, the join form, the FAQ ("Is there an iPhone app?" now "Not yet"), the feature pages' "Want in?" line, the manifest, the home OG card, the site description and the terms meta description. JSON-LD `operatingSystem` is "Android". This supersedes the 2026-11-14 decision that listed both platforms; the store config for both stays, hidden until URLs exist. The synced privacy policy still says "for iOS and Android" (verbatim, never hand-edited): reword it in the app repo (TASKS).
- **Schema choices.** `Organization` and `SoftwareApplication` on home; `FAQPage` on `/support`, the feature pages and the guides, always built from the same list the page renders (`src/lib/schema.ts`). **No `aggregateRating`, no `review`, no `Person`**: the app has no ratings and fabricating them breaks Google's structured-data rules; a named person is barred by the privacy rule. `applicationCategory` is `LifestyleApplication` (a value on Google's list; `FoodAndDrinkApplication` is not). `offers` is a free `Offer` of 0 INR. `MobileApplication` became `SoftwareApplication` (its parent type, as the brief asked). Google shows software-app rich results only with a rating or review, so none is expected; the markup is for clarity and other engines. FAQ rich results are limited to a few site types now; kept anyway.
- **Founder block without the name.** "Who makes Aftertaste" is on `/support#about` (64 words) and linked in the footer. The brief asked for "made by Paras"; RULES (privacy) and the `check:no-name` gate forbid the first name outside the legal pages, so the block says "a small, independently run app, made in India" and "we". Naming the maker needs an owner change to RULES and to the gate (TASKS).
- **Three guides** (`/remember-what-you-ordered`, `/food-diary-no-calories`, `/restaurant-journal-india`, 736 to 762 words of copy each): plain prose, the site's own replicas (labelled as samples, no real screenshots exist yet), a closing FAQ, links to `/log`, `/receipt`, `/taste-report`, `/#join`. Only facts true of the current app; no iOS or store-availability claims; no testimonials or stats; no city coverage claim. Facts and their sources: `seo-report-20261206.md`. Footer gets a "Guides" group.
- **FAQ blocks** (3 to 4 questions) on `/log`, `/today`, `/receipt`, `/taste-report`, every answer lifted from existing page copy, the privacy policy or `sync/feature-map.json` claims.
- **Two home h2s:** "Three small habits." became "A food diary in three small habits."; "Have a look around." became "Dish ratings, receipts, a daily pick."
- **Crawl hygiene:** `/sitemap.xml` 301s to `/sitemap-index.xml`; `robots.txt` adds `Disallow: /api/`. The sitemap file stays `sitemap-index.xml` (what `robots.txt` references); submit that one in Search Console.
- **Search Console** is a human task: `docs/search-console-setup.md`. No script or tag goes on the site.
- **Owner follow-up, same day:** the anonymous "we, made in India" founder wording stays (no name). The `/support` FAQ "Is Aftertaste free?" now reads "Yes, it is free to use. A Play Store version is planned, with an optional in-app tip. It unlocks nothing."; the FAQPage JSON-LD is built from the same list, so it matches.

## 2026-12-24 — Legal refresh and `/content-guidelines` (`task/legal-guidelines`, owner brief)

- **Third legal document.** `/content-guidelines` (synced from `docs/legal/content-guidelines.md`, the URL the app links to) uses `LegalPage` like `/privacy` and `/terms`; "See also" on each page lists the other two; footer link, `/content-guidelines/` 301, sitemap (automatic), and the no-script, payments-link and audit route lists include it. It carries no personal name, so it is not on the `check:no-name` legal allowlist.
- **One date.** Legal pages no longer show "Last updated" (the source file's commit date) or the version stamp; they disagreed with the "Effective date" line in the text. The effective date in the text is the only date, and `LegalPage` fails the build if a synced file lacks it. The frontmatter stamps stay for the ledger.
- **Site copy corrected, nothing more:** account deletion steps (FAQ and `/support`) are now Profile, Settings, Danger zone, Delete account, then type "Delete my account" (privacy section 9). Place names: the taste report still never sends them, but Digested's AI-written lines (which come with the report) do send some, plus your city, a kind of food you like and a monthly spending total, so `/taste-report` (facts block and FAQ) and the guide `/food-diary-no-calories` say so and point to section 8. No age claim existed on the site, so none was changed. No new Digested or 3-photo feature copy.
- **Process.** `sync-with-app` no longer pre-authorises merging into `work-branch`: it commits on the task branch and waits for "approved", as `docs/RULES.md` says (resolves the process note in `app-sync-report-20261117.md` §4).
- **`.claude/settings.local.json`** is untracked and git-ignored (it holds the local `APP_REPO_PATH`); the local file is kept.
- **Rollback.** Cloudflare Pages dashboard → the project → Deployments → pick the last good production deployment → Rollback to this deployment (instant, no rebuild). Or revert the merge commit on `main` (`git revert -m 1 <merge sha>`, by the owner) and let Pages redeploy. If only the app's links matter, `/content-guidelines` can stay up; the older privacy and terms are in git history.

## 2026-12-26 — App sync to `dbcbd11` (committed on `task/digested-update`; approved and merged with `eaa48e3`)

- **App repo path.** `APP_REPO_PATH` was unset; the owner confirmed the sibling `DishDiary` checkout. Read-only throughout.
- **Colour roles follow App UI v1.15 / v1.17.** Stars and Taste dots use `--rating`; Value dots, TRIED, DeltaStat up and green chips use the accent greens; `DietMark` (glyph + word, vegan leaf) replaces `DietaryMark`. `--herb*` and `--brown` are removed, as in the app. Decorative tints moved to the brand palette (`--g-leaf`, `--g-dough`). The site's word in `DietMark` is 12 px (app 10 px). The site's tinted friend initials are its own (the app now shows a user icon) and stay, on the new roles.
- **`--polaroid-paper`** mirrors the app's `paper` (#FFFDF8 / #ECE4D6) for the Polaroid only; the receipt and stamps keep `--paper` / `--receipt-*`.
- **Try out Today.** Renamed everywhere; `/today` stays, `/try-out-today` redirects. The v1.22 sheet's one signature motion this sync is the print swap (slide out, drop in; crossfade under reduced motion). The FAQ's "say not today" is gone (the app has no Not today).
- **Digested gets its own page** (`/digested`, fifth feature): it is for everyone and not part of the optional AI report, so it does not belong on `/taste-report`. The page describes what Digested shows; its one AI answer repeats `/taste-report`'s wording and adds no data-use statement. The home teasers are one row of five on wide screens.
- **Dish photos.** A new dish needs its main photo (the app blocks the save without it) and takes up to three, so copy no longer calls the photo optional.
- **Not mirrored:** the v1.17 taste-report Profile card accents and Best value tile (the replica draws neither); the v1.17 On this day age stamp (the site keeps the label under the photo); the v1.20 lit-edge ring fade (the site draws a plain ring).

## 2026-12-26 — No in-app tip promise; no real screenshots yet (`task/digested-update`)

- **FAQ "Is Aftertaste free?" now says only "Yes, it is free to use."** The app switched Support Aftertaste off with a build-time constant and folds its code out of the bundle (app `task/play-ready`, 2026-12-26; Google Play bans dormant features), so "a Play Store version is planned, with an optional in-app tip" no longer holds. /patron itself is unchanged and still reachable from the landing page, the guides, /receipt and /digested footers.
- **/privacy, /terms, /content-guidelines and /support (the pages the app opens; account deletion is /privacy#delete-your-data) link to /patron nowhere,** header and footer included: already true (the footer's coffee link is opt-in per page) and enforced by `check:payments` on the built pages. No change needed.
- **No real app screenshots added.** Taken on the simulator from the test account's public profile: Home, Places, Gallery and Profile show a real person's avatar, Google place photos or dish photos of unclear source; the Digested story cards are clean but the test month reads "0 dishes" next to 3 outings. Every app visual on the site stays a token-built replica; `PhoneFrame` and the Home placeholders stay unused until clean shots exist (needs a test account with the owner's own photos).
- The tour (app `task/play-ready`) is not mentioned: not merged or live.

## 2026-12-27 — Demo diary, real demo photos, app wording (`task/digested-update`, owner brief)

- **Real food photos in the replicas (owner instruction; supersedes "no stock photos" and the FoodMark glyph stand-in).** Eleven free Unsplash photos (non-Plus, checked `premium: false` / `plus: false`), Unsplash License: commercial use, no credit. Food only; the jhol momo frame was cropped to drop a drink-can logo and a QR menu. Square 1200 px masters in `src/assets/demo/`, AVIF/WebP via `astro:assets`, sized slots (CLS 0), lazy except the `/today` LCP print (`priority`). No credits on the site; sources in `docs/DEMO-PHOTOS.md` (public on GitHub because the repo is). Pexels blocks automated requests, so none used. `FoodMark` deleted (no users left).
- **One demo diary (`src/config/demo.ts`).** Six invented places on real Dehradun roads: Pleat & Broth (momos, Rajpur Road, 4 visits), Second Kettle (chai, Paltan Bazaar), Peepal Chhaon Dhaba (Sahastradhara Road), Butterpaper Bakery (Astley Hall, tried last week from Ronnie's diary), Fernhouse Café (Jakhan, Meera's, on your list) and Coconut Tiffin Room (Dalanwala, on your list since August, the dare). Nine dishes across Food, Drink and Dessert with one price, rating, diet and photo each. November is the month Digested and the taste report both describe, with one set of numbers (6 places, 14 dishes, 3 new, avg 4.3, ₹2,860, Spice Chaser). The old names (Hill Road Momos, Banyan Tree Dhaba, Little Ladoo Bakery, Saffron & Salt, Mosaic Café, Hill Road Bakehouse, Clock Tower Tea Stall) are gone: "Saffron & Salt" sat close to the real Saffron & Smoke (Bengaluru), and the rest were generic enough to collide. Web searches on 2026-12-27 found no business named Pleat & Broth, Second Kettle, Peepal Chhaon, Butterpaper Bakery or Fernhouse Café; "Kaveri Tiffin House" was dropped for Coconut Tiffin Room because several real Kaveri restaurants exist.
- **App wording from `task/wording-type-gallery` @ `ff03643` (unmerged; read with `git show`, the app checkout was not touched).** "What are we having?" replaces "What should we eat?"; had / tried / go for / went replace eat / ate in site copy ("Rate what you had", "what you've had over the last 30 days", "See where your friends went", "your food personality" for Digested's eating style). The app's stored id `what-should-we-eat` and the site's old `#what-should-we-eat` anchor redirect stay.
- **Search phrases kept on purpose (changing them would hurt search):** `/remember-what-you-ordered` "If you haven't decided where to eat" ("where to eat"); `/food-diary-no-calories` lede "Some food diaries measure what you eat" (the calorie-tracker contrast people search for); `/restaurant-journal-india` meta description "Keep every place you have eaten" ("places I've eaten"). Page URLs, titles and H1s were already free of eat words and are unchanged. The synced legal text keeps its own wording ("eaten at", "how you have eaten", "eating style"): fix it in the app repo, then `npm run sync:legal`.
- **Dish type and Gallery filters described ahead of the app merge (owner instruction).** `/log` gains a Type row replica, a working Filters sheet replica and a FAQ; two guides mention them. Both features are built and pushed on the app's task branch but not merged and the `dish_kind` migration is not on prod, so the feature map marks them `built-unmerged`. **Risk:** promoting this branch to `main` before the app ships them would describe features users do not have yet.
- **No `/patron` link on the home page.** The app's About → Website opens `/`, so the owner's rule "no link to /patron on pages the app opens" now covers it: the home footer drops "Buy us a coffee" and `check:payments` includes `index.html`. The feature pages one click away keep the link (not opened by the app directly).

## 2026-12-27 — Compact type and components; no `/patron` link on feature pages (`task/digested-update`, owner brief)

- **Problem (owner):** text and components felt too large, pages crowded. **Fix in the shared tokens, not page by page:** display clamp 2 → 3.75 rem became 1.625 → 2.875 rem (−19% / −23%), title 1.5 → 2 became 1.25 → 1.625 rem, wordmark 4 → 10 became 3.25 → 7.75 rem, card title 1.25 → 1.125, heading 1.125 → 1, lede 1.125 → 1.5 became 1 → 1.25 rem, body 1 → 1.125 became 1 → 1.0625 rem (16 px floor on phones), body-sm 0.875 → 0.8125, mono 0.8125 → 0.75, button 1 → 0.9375; labels stay 12 px. Inner spacing `--s-12`…`--s-40` about 15–20% tighter; `--space-section`, `--space-block` and `--gutter` unchanged so sections keep their calm. Radius lg/xl 20/28 → 16/22, `--control-h` 52 → 44 (still the touch minimum), `--chip-h` 40 → 34 (interactive filter chips 44 on touch screens), `--icon-tile` 36 → 32, replica widths 26/28 rem → `--mock-w` 23 / `--mock-w-wide` 25 rem; dish photo 88 → 72 px, Want to try photo 64 → 56 px, Try out Today print 82% / 400 px → 74% / 320 px. A few hard-coded headline sizes in replicas follow (pick name and taste report 1.75 → 1.375 rem, Digested number 6 → 4.75 rem, step numerals). Copy columns keep their measure (28 rem).
- **Header, banner and legal pages unchanged:** `.scale-classic` re-declares the first scale; on the header and banner, and on `<body>` for `/privacy`, `/terms`, `/content-guidelines`. Proven by pixel diff (privacy and terms identical at 320/375/768/1440 × light/dark; banner and header band identical on all 15 pages, one 2-pixel anti-aliasing speck in the banner text on `/digested` at 768 dark).
- **Tap targets:** the `/support` topic list and the 404's "Get help" were under 44 px on phones before this change; both get 44 px rows on touch screens.
- **No `/patron` link on feature pages or guides:** the app's website link reaches them in one tap. Only the 404 keeps "Buy us a coffee"; `check:payments` now fails on any `/patron`, `buymeacoffee.com` or `upi://` link outside `/patron` and the 404.

## 2026-12-29 — Homepage first (`task/homepage-first`, owner brief)

- **Branch base:** `work-branch` @ `989e391` rather than `origin/main`: the same site content plus the latest project-state commit, so the state files do not conflict on merge and RULES ("branched from the latest `work-branch`") holds.
- **"Private beta" once:** the beta notice says it while shown; the hero status line drops its "Private beta ·" segment then and takes it back once the notice is dismissed (`html.banner-off`, set before paint, so no shift). "Android first, iOS later" always shows.
- **The seal on the card:** about 5 rem, pressed onto the Try out Today card's bottom-right corner, its stamps opening in a reserved band under the card (never over the photo, text or Another pick). Stamps go to `#try-today` (focus and the print drops in again), `#try-receipt`, `#try-digested`; the `try-` prefix avoids the old anchors that `moved-anchors.ts` sends to feature pages.
- **Plates:** existing demo photos only (bamboo steamer and thukpa as round plates on a paper rim, cutting chai as a print). No new photos.
- **One meal:** the three step titles stay; the h2 is now "One meal, start to finish." (was "A food diary in three small habits.", an SEO h2 of 2026-12-06; "food diary" moves to its lede line). Wide screens use CSS sticky only; scrolling is never held.
- **Home rhythm:** `body.home` sets `--space-section: clamp(3rem, 0.5rem + 9vw, 10rem)` (48 px on phones) so the page stays about 7 phone screens (7.2 at 390 × 844 with the notice open); other pages keep the token.
- **Feature cards on phones:** names only, two to a row (the lines show from 40 rem).
- **One "made up" note** in Try it here; the hero card carries a "Sample" label instead of a second note.
- **LOGGED on an app surface** uses the paprika text role at full opacity (AA); on receipt paper it is unchanged.
- **Floating back-to-top seal** only from 88.5 rem, centred in the right margin (at 1024 to 1400 px its column crossed FAQ + icons, form fields and footer links); below that the footer has "Back to top ↑".
- **Replicas:** no buttons that do nothing. Try out Today drops ✕, See rating, Take me there (Another pick is primary); Digested drops ✕ and Share (a "1 / 4" counter instead); "See November, digested" links to the story at card 1; "Show N photos" links to the photos; bookmarks are plain status marks.
- **Skills:** the requested ponytail, motion and UI/UX skills are not installed in this environment; the work followed the repo's own DESIGN and RULES instead.

## 2026-12-30 — Food moments on the homepage (`task/homepage-first`, owner brief)

- **Few moments, each finished in under five seconds, then at rest:** steam, plates, the lid, the kitchen, two meal-story touches. Timing plan per moment in `docs/DESIGN.md` (motion inventory). Only transform and opacity animate; blur is static.
- **One steam piece** (`Steam.astro`) for every hot thing: the jhol momo pick, the thukpa, the chai print, the lid, the pot. Not on the masala dosa pick (the brief's hot list), never on cold coffee. Cream over photos, theme ink over the page.
- **Plates:** the momo and thukpa photos are cropped in CSS (no new image files); the thukpa's own white bowl is its rim, the momos get a thin porcelain rim. The chai photo shows its table, so it stays a print. No new photos.
- **The kitchen replaces both the still cooking strip and the five feature cards**, keeps `#features` (feature-page breadcrumbs point there) and sits right above Save your seat, so the privacy line moved above it. Its h2 is "Still cooking."; the cards' h2 "Dish ratings, receipts, a daily pick." is gone (the ticket names carry the same words). Lede: "Five things are ready to taste. The rest is still on the stove."
- **Kitchen colours:** the pot is red enamel (`--g-cap`), the lid cream (`--g-stem`), outlines `--paper-ink`: brand food tokens, no new colours. Tickets use the theme surfaces so their text and the green READY ink keep contrast in both themes.
- **New `Stamp` variant `ready`** (READY, accent green like TRIED, site only).
- **Phones:** ticket lines hidden (names only, two to a row, READY over the bottom edge) and the pot at 18 rem, to keep the page at 7.2 screens.
- **Stir** is a real button ("Stir the pot"), disabled until the script runs, so it is never a dead control without JavaScript.
- **Pick card height:** home card only (feature pages were out of scope); hidden picks keep their layout but fetch their photo only when shown, to protect LCP.
- **Skills used:** fluid-ux-motion (synced plugin), frontend-design (official plugin) and ponytail (marketplace plugin), read in place; nothing installed or copied.
