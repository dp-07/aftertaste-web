# Tasks

Backlog and launch checklist. Owner is **human** (the site owner) or **Claude**. Status as of 2026-11-13. Live status also lives in `.claude/project-state/`. Related: [PRD](PRD.md), [DEV-GUIDE](DEV-GUIDE.md), [RULES](RULES.md).

Target launch: **23 Nov 2026** (owner-stated).

## Web revamp (2026-11-27)

| Item                                                         | Owner                                      | Status                                    | Notes                                                                                              |
| ------------------------------------------------------------ | ------------------------------------------ | ----------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Short home + four feature pages (`task/web-revamp-20261127`) | human reviews; Claude merges on "approved" | **done** (approved and merged 2026-11-27) | Decisions 2026-11-27; recon `.claude/project-state/web-revamp-recon-20261127.md`.                  |
| Search a place or a craving, Menu and booking                | human decides                              | open                                      | Cut with the "More in Aftertaste" index; could return as one-line blocks on `/log`.                |
| Real app screenshots                                         | human supplies                             | open                                      | `PhoneFrame` is unused since the hero shows the seal; a screenshot could return on a feature page. |

## SEO and guides (2026-12-06)

| Item                                                                                                      | Owner                                      | Status                                                   | Notes                                                                                                                                                                             |
| --------------------------------------------------------------------------------------------------------- | ------------------------------------------ | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SEO pass: descriptor titles, JSON-LD, Android-first wording, three guides, FAQs (`task/web-seo-20261206`) | human reviews; Claude merges on "approved" | **done on the task branch, pushed, awaiting "approved"** | Decisions 2026-12-06; report `.claude/project-state/seo-report-20261206.md`.                                                                                                      |
| Search Console and Bing setup                                                                             | human                                      | open                                                     | [search-console-setup](search-console-setup.md): Domain property by DNS TXT, submit `sitemap-index.xml`, request indexing, import into Bing.                                      |
| Name the maker on the site?                                                                               | human decides                              | open                                                     | The "Who makes Aftertaste" block says "made in India" and no name, per RULES (privacy) and the `check:no-name` gate. Naming the founder needs a RULES decision and a gate change. |
| Privacy policy says "for iOS and Android"                                                                 | human (app repo); Claude re-syncs          | open                                                     | `src/content/legal/privacy.md` line 21 (synced verbatim). The site now says Android first, iOS later. Reword in the app repo, then `npm run sync:legal`.                          |
| `/support` FAQ "Is Aftertaste free?" Play Store wording                                                   | human                                      | **done** (2026-12-06)                                    | Owner wording: "A Play Store version is planned, with an optional in-app tip." (FAQPage JSON-LD follows the same list).                                                           |
| Real app screenshots on the guides                                                                        | human supplies                             | open                                                     | The guides use the site's replicas, labelled as samples.                                                                                                                          |
| Re-render OG images when platform wording changes                                                         | Claude                                     | done (home card)                                         | `npm run og`.                                                                                                                                                                     |

## Open placeholders

| Item                                                                  | Owner                                                     | Status                               | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --------------------------------------------------------------------- | --------------------------------------------------------- | ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hero screenshot (superseded 2026-11-27: the hero shows the seal)      | human supplies; Claude swaps in                           | open (placeholder)                   | `src/assets/screenshots/home-placeholder.png` is rendered from tokens. Steps: [DEV-GUIDE](DEV-GUIDE.md#replace-the-hero-screenshot).                                                                                                                                                                                                                                                                                                                                             |
| D1 beta list setup                                                    | human                                                     | **done** (2026-11-14)                | `aftertaste-beta` (production) and `aftertaste-beta-preview` (preview) exist, IDs in `wrangler.toml`, tables created in the Console, `RATE_LIMIT_SALT` set.                                                                                                                                                                                                                                                                                                                      |
| Diary entries and photos                                              | human decides                                             | **dropped** (web revamp 2026-11-27)  | The "From the diary" strip and `src/config/diary.ts` were cut to shorten the site. If real photos come, add a section to a feature page: [DEV-GUIDE](DEV-GUIDE.md#diary-photos-retired).                                                                                                                                                                                                                                                                                         |
| Beta list in the app's policy                                         | human (in the app repo); Claude re-syncs                  | **done** (@ `04039aa`)               | Section 13 "Website beta list"; the site's temporary addendum is gone. Synced @ `2d33417`, with the rate-limiting sentence and the stable `#beta-list` anchor.                                                                                                                                                                                                                                                                                                                   |
| Store listing URLs and badges                                         | human supplies URLs; Claude implements                    | blocked on live listings             | Google Play and the App Store: set `playStoreUrl` / `appStoreUrl`, add each store's official badge, update the FAQ. Steps: [DEV-GUIDE](DEV-GUIDE.md#add-the-store-badges-and-listing-urls). iOS is parked for now.                                                                                                                                                                                                                                                               |
| `assetlinks.json` fingerprint                                         | human supplies; Claude adds file and header rule          | blocked                              | Needs the app's package name and the release-signing SHA-256 (Play Console → App integrity). Not needed for launch unless App Links are wanted.                                                                                                                                                                                                                                                                                                                                  |
| Policy behind the app (sync 2026-11-17)                               | human (in the app repo); Claude re-syncs and mirrors      | open                                 | Menu photos are shared with a discoverable place, booking details are owner-only, the export now holds menu photos, booking details, QR images and a README, and deletion removes them. The policy (§1, §6, §7, §8) does not say so yet. Proposed wording: `.claude/project-state/app-sync-report-20261117.md` §3. After the app change: `npm run sync:legal`, then update `/support#what-friends-see`, `#export`, `#delete-account` and the landing promise "Take it with you". |
| AI taste report: policy + site section (sync 2026-11-26)              | Claude                                                    | **done** (merged into `work-branch`) | Policy synced verbatim @ `c4d9e81`; the human accepted the policy's own effective date, 23 December 2026. Section 12 text is sourced from policy §8 (`app-sync-report-20261126-legal.md`).                                                                                                                                                                                                                                                                                       |
| Mention the menu's "Your taste report" tag on the site                | Claude, once the human confirms production-direct is live | open                                 | Left out on 2026-11-26: no released build with the mushroom menu is recorded. Then add it to the Today's pick / taste report copy and update `sync/feature-map.json`.                                                                                                                                                                                                                                                                                                            |
| Restore the mushroom wording on `/today` ("Tap the mushroom on Home") | Claude, once the human confirms production-direct is live | open                                 | Replaced on 2026-11-27 with "Open Today’s pick in the app", true for the released app. Update `src/pages/today.astro` and the `todays-pick` claims in `sync/feature-map.json`.                                                                                                                                                                                                                                                                                                   |
| Legal TODOs                                                           | human (in the app repo); Claude re-syncs                  | **done** (@ `04039aa`)               | 0 TODOs, no Draft banner. See below.                                                                                                                                                                                                                                                                                                                                                                                                                                             |

### Legal text

Synced from the app repo @ `04039aa` (2026-11-13): **0 TODOs** in both documents, no Draft banner. The legal name appears only as "Paras D Prasad" (privacy "Who is responsible", terms intro); `check:no-name` reports no warnings. Section 13 of the privacy policy covers the website beta list.

## Coffee page

| Item                                                     | Owner  | Status                                                                                                                                   | Notes                                                                                                                |
| -------------------------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `/patron` (was `/coffee`): Buy Me a Coffee and UPI cards | Claude | **done** (2026-11-14; redesigned 2026-11-28, tap-to-load Buy Me a Coffee checkout added; Bondin removed 2026-12-05; awaiting "approved") | Build-time QR (`qrcode-generator@2.0.4`), payment-link gate, footer variant. See [RULES](RULES.md#payments-patron).  |
| Prefer a business UPI ID                                 | human  | open                                                                                                                                     | The ID in `site.upiId` is personal-looking; swapping to a business VPA is a one-line change in `src/config/site.ts`. |

## Launch checklist (23 Nov 2026)

### Before launch

- [ ] Real hero screenshot in place (human, then Claude).
- [x] D1 beta list set up (production and preview databases) and `wrangler.toml` filled in (human, 2026-11-14).
- [ ] Real "From the diary" entries and photos, or a decision to keep the labelled samples for now (human).
- [ ] Decide launch-day copy: the site stays in "still cooking" mode until the store URLs are set ([DEV-GUIDE](DEV-GUIDE.md#add-the-store-badges-and-listing-urls)).
- [x] Legal TODOs resolved and legal re-synced; Draft banner gone (2026-11-14).
- [ ] `npm run gates` passes on `work-branch` (Claude).
- [ ] Human promotes `work-branch` → `main` (human only). Production deploys from `main`.

### Cloudflare (human)

- [ ] Pages project: production branch `main`, build `npm run build`, output `dist`, `NODE_VERSION=22.23.4`.
- [ ] Custom domain `theaftertaste.app` added; HTTPS works.
- [ ] `www` → apex Bulk Redirect (list entry, rule, proxied `A www → 192.0.2.1`). Check: `curl --head -i https://www.theaftertaste.app/privacy` returns `301` and `location: https://theaftertaste.app/privacy`.
- [ ] Zone settings off: Email Address Obfuscation, Rocket Loader, automatic Web Analytics, JavaScript detections. "Always Use HTTPS" on.
- [ ] Response headers on production include the CSP and HSTS (`curl -I https://theaftertaste.app`), and the browser console shows no CSP errors.
- [ ] `https://theaftertaste.app/sitemap-index.xml` and `/robots.txt` load.
- [ ] Beta form works on production with and without JS; the row appears in the D1 Console; **Settings → Bindings** shows `BETA_DB`; the `RATE_LIMIT_SALT` secret exists for Production and Preview.

### Email

- [ ] Cloudflare Email Routing on, `hello@theaftertaste.app` forwards to a real inbox.
- [ ] **Test:** send a mail to `hello@` from another account and confirm it arrives; then click the email link in the footer and confirm the mail app opens. Removal requests for the beta list arrive here.

### Phone checks (human, a real Android phone; an iPhone too when iOS resumes)

- [ ] Landing in Chrome: light and dark, System follows the phone setting, theme toggle persists after reload.
- [ ] Hero, "What should we eat?" demo and receipt animation work; with "Remove animations" on, everything is static and complete.
- [ ] No horizontal scroll; text readable; taps comfortable.
- [ ] `/privacy`, `/terms`, `/content-guidelines`, `/support`, a bad URL (404) look right; `/privacy#delete-your-data` and `/support#delete-account` land on the right section.
- [ ] Link previews (OG image) look right when shared in a chat.

### Google Play listing (human)

- [ ] Privacy policy URL `https://theaftertaste.app/privacy`; account-deletion URL `https://theaftertaste.app/privacy#delete-your-data` (or `/support#delete-account`).
- [ ] Once the listing is live: Play URL and badge task above.

## Known follow-ups

| Item                                                                                                                                                                                                            | Owner            | Status                      |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- | --------------------------- |
| Adopt Node 22.23.5 (security release of 2026-11-11) in `.nvmrc`, `engines`, README and Pages `NODE_VERSION`: only once it is 14 days old (2026-11-25), so after launch                                          | Claude           | open                        |
| The app's AA contrast gaps ([DESIGN](DESIGN.md#contrast-deviations-from-the-app)): paprika small text, cream on dark paprika, paprika stamp on dark raised (herb on herbSoft is gone: the app retired herb in v1.17). Consider the web roles in the app | human (app repo) | open                        |
| Hero phone shows the light-theme screenshot in dark mode; consider a dark screenshot when real ones exist                                                                                                       | Claude           | open, after real screenshot |
| Add `downloadUrl` (and the iOS `operatingSystem`) to the `SoftwareApplication` JSON-LD when the listings are live (the free `Offer` is in since 2026-12-06)                                                     | Claude           | open, after Play URL        |
| Re-run `npm run audit:a11y` and `npm run audit:lighthouse` after real screenshot and legal changes                                                                                                              | Claude           | open                        |
| Verify the production Cloudflare setup end to end (not verifiable from this repo)                                                                                                                               | human            | open                        |
| Delete the beta list six months after launch (`DELETE FROM beta_signups;`), as the privacy policy (section 13) promises                                                                                         | human            | after launch                |
| Confirm both D1 databases (production and preview) have the tables: `SELECT name FROM sqlite_master WHERE type = 'table';` in each Console                                                                      | human            | open                        |
