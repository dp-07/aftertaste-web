# Known issues and open items

- **Legal:** synced @ `04039aa`, 0 TODOs.
- **Hero screenshot is a placeholder** rendered from tokens (`src/assets/screenshots/home-placeholder.png`). The phone shows the light-theme screen in dark mode too.
- **Store badges:** hidden during the beta; each returns in the hero when `site.playStoreUrl` / `site.appStoreUrl` is set, with the store's official artwork.
- **Both D1 databases need the tables**: confirm `aftertaste-beta-preview` was set up in its Console as well as production.
- **No-JS sign-ups skip the minimum-time check** (by design; honeypot, rate limit and validation still apply).
- **Diary entries are placeholders** (`src/config/diary.ts`, `sample: true`), labelled on the page.
- **`www.theaftertaste.app` → apex** needs a Cloudflare Bulk Redirect plus a proxied `www` DNS record (`_redirects` cannot match hostnames); steps in README "Domain".
- **`hello@theaftertaste.app` must receive mail** (e.g. Cloudflare Email Routing) before launch.
- **Legal contact resolved:** the app repo's legal drafts (commit `95d7fbb`) use `hello@theaftertaste.app`; synced, no old-domain rewrites needed.
- **`.well-known/assetlinks.json`** absent on purpose: needs the release signing certificate SHA-256 fingerprint.
- **Node 22.23.5** (2026-11-11, security release) can replace 22.23.4 once it is 14 days old (2026-11-25).
- **Sample content:** place names in the demos (Hill Road Momos, Banyan Tree Dhaba, Little Ladoo Bakery, Saffron & Salt, Mosaic Café, Hill Road Bakehouse, Clock Tower Tea Stall), the sample receipts, the diary placeholders and the taste-report numbers and friend names (Ronnie, Meera, Kabir) are invented examples; the demo says so.
- **Full-page screenshots** must set `content-visibility: visible` on `.defer-render` (the audit script does), or Chrome leaves offscreen sections blank in the capture. Real browsing is unaffected.
- **Policy wording (2026-11-26):** the app's privacy policy §8 says both "a monthly look" and that the report "refreshes once a week", and the weekly refresh is not scheduled yet (app feature-status: cron not run). The site says "monthly" only. Fix the wording in the app repo later, then re-sync.
- **Privacy policy still says "for iOS and Android" (2026-12-06):** synced verbatim, so the site and the policy disagree on platform order and on iOS status. Reword in the app repo, then `npm run sync:legal`.
- **No named maker on the site (2026-12-06):** the owner's brief asked for "made by Paras"; RULES and `check:no-name` forbid the first name outside the legal pages, so the "Who makes Aftertaste" block says "made in India" and "we". Naming needs a RULES decision and a gate change.
- **Guides use replicas, not screenshots:** no real app screenshots exist yet; the replicas are labelled as samples.
- **Rich Results Test and Schema Markup Validator not run** (need the live URL). Run them on the deploy preview.
