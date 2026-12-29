# Known issues and open items

- **Home mobile LCP 2.1-2.3 s in Lighthouse** (simulated; perf 98-99, CLS 0.001) since 2026-12-29 on `task/homepage-first`: the LCP is now the hero's pick photo (eager, high priority, about 5 KB AVIF). The audit target is 2.0 s. A single stylesheet did not help (MEMORY). Check on the preview with real HTTP/2 before acting.
- **Open items from 2026-12-29:** Taste report text and the desktop gaps on feature pages were left out of the homepage round and the 2026-12-30 food moments round.
- **Home LCP after the food moments (2026-12-30):** unchanged at 2.14-2.27 s, but only because the hidden picks no longer fetch their photo and the plates ask for smaller files; the first build of the round measured 2.6 s. Anything new in the first phone screen that loads an image costs LCP (`docs/MEMORY.md`).

- **Legal:** synced @ `04039aa`, 0 TODOs.
- **Hero screenshot is a placeholder** rendered from tokens (`src/assets/screenshots/home-placeholder.png`). The phone shows the light-theme screen in dark mode too.
- **Store badges:** hidden during the beta; each returns in the hero when `site.playStoreUrl` / `site.appStoreUrl` is set, with the store's official artwork.
- **Both D1 databases need the tables**: confirm `aftertaste-beta-preview` was set up in its Console as well as production.
- **No-JS sign-ups skip the minimum-time check** (by design; honeypot, rate limit and validation still apply).
- **Sample data is the demo diary** (`src/config/demo.ts`, 2026-12-27): invented places and friends, real free-licence food photos (sources in `docs/DEMO-PHOTOS.md`), labelled as sample on every page.
- **`www.theaftertaste.app` → apex** needs a Cloudflare Bulk Redirect plus a proxied `www` DNS record (`_redirects` cannot match hostnames); steps in README "Domain".
- **`hello@theaftertaste.app` must receive mail** (e.g. Cloudflare Email Routing) before launch.
- **Legal contact resolved:** the app repo's legal drafts (commit `95d7fbb`) use `hello@theaftertaste.app`; synced, no old-domain rewrites needed.
- **`.well-known/assetlinks.json`** absent on purpose: needs the release signing certificate SHA-256 fingerprint.
- **Node 22.23.5** (2026-11-11, security release) can replace 22.23.4 once it is 14 days old (2026-11-25).
- **Sample content:** place names in the demos (Pleat & Broth, Second Kettle, Peepal Chhaon Dhaba, Butterpaper Bakery, Fernhouse Café, Coconut Tiffin Room; checked against real restaurants on 2026-12-27), the receipts, Digested and taste-report numbers and the friends (Ronnie, Meera) are invented; the pages say so.
- **Dish type and Gallery filters (resolved 2026-12-29):** the app merged them into its work-branch (`12de49b`) the same day the site went live with them. Whether its production build carries them yet is the app's release status; the app is in private beta.
- **`docs/DEMO-PHOTOS.md` is public on GitHub** (the repo is public), though never on the site. It holds only photo links, photographers' public names and licences.
- **`/patron` is reachable only from the 404 and by its URL** (2026-12-27: the feature pages and guides dropped the footer link because the app's website link reaches them in one tap). Promote it again only through a page the app cannot reach in one tap.
- **Full-page screenshots** must set `content-visibility: visible` on `.defer-render` (the audit script does), or Chrome leaves offscreen sections blank in the capture. Real browsing is unaffected.
- **Policy wording (2026-11-26):** the app's privacy policy §8 says both "a monthly look" and that the report "refreshes once a week", and the weekly refresh is not scheduled yet (app feature-status: cron not run). The site says "monthly" only. Fix the wording in the app repo later, then re-sync.
- **Privacy policy still says "for iOS and Android" (2026-12-06):** synced verbatim, so the site and the policy disagree on platform order and on iOS status. Reword in the app repo, then `npm run sync:legal`.
- **No named maker on the site (2026-12-06):** the owner's brief asked for "made by Paras"; RULES and `check:no-name` forbid the first name outside the legal pages, so the "Who makes Aftertaste" block says "made in India" and "we". Naming needs a RULES decision and a gate change.
- **Guides use replicas, not screenshots:** no real app screenshots exist yet; the replicas are labelled as samples.
- **Rich Results Test and Schema Markup Validator not run** (need the live URL). Run them on the deploy preview.
