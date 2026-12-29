# Current state (2026-11-13)

- **2026-12-29:** `task/digested-update` (the 2026-12-26 app sync, the demo diary and photos, app wording, dish type and Gallery filters, the compact scale, `/patron` only from the 404) is approved, merged into `work-branch` (PR #18) and live on `main` (PR #19). The app merged its wording, dish type and Gallery filters into its work-branch (`12de49b`), so the feature map now marks them merged. Local `work-branch` fast-forwarded; gates 13/13.

- **2026-12-27 (later):** compact type and components on `task/digested-update` (pushed for a preview): headings about 20% smaller, other text about 10%, tighter cards and controls, section spacing kept; header, banner and legal pages pinned to the first scale (`.scale-classic`, pixel-identical); `/patron` linked only from the 404. Decisions 2026-12-27.

- **2026-12-27:** on `task/digested-update` (pushed for a preview, not merged): one demo diary (`src/config/demo.ts`) with eleven free-licence food photos in every replica, app wording from the unmerged `task/wording-type-gallery` ("What are we having?", had / tried instead of eat / ate), dish type and a working Gallery filters replica on `/log`, no `/patron` link on `/`. Gates 13/13, axe clean, Lighthouse 99-100 (all LCP < 2 s, CLS ≤ 0.003). Decisions 2026-12-27.

- **2026-12-26:** app sync committed on `task/digested-update` (with the Play-readiness session's `eaa48e3`), approved by the owner and merged into `work-branch`: App UI v1.15-v1.22 colour roles and `DietMark`, Try out Today rename and v1.22 replica, Pick for me Polaroid, new `/digested`, up to three dish photos, Gallery rings. Gates 13/13, axe clean, Lighthouse 100 everywhere. STOP items in `app-sync-report-20261226.md`.

- **2026-12-24:** legal refresh on `task/legal-guidelines` (committed, not pushed): privacy and terms re-synced @ `16fc606` / `5b30305`, new `/content-guidelines` @ `16fc606` (0 TODOs, no Draft banner), effective date is the only date shown. See `active-work.md`.

- **2026-12-06:** SEO pass on `task/web-seo-20261206` (pushed, not merged): descriptor titles ("Aftertaste food diary"), JSON-LD (Organization, SoftwareApplication, FAQPage), platform wording "Android first, iOS later", three guides, FAQ blocks, "Who makes Aftertaste" on `/support`. Search Console is a human task (`docs/search-console-setup.md`). Report: `seo-report-20261206.md`.

- **2026-11-27:** web revamp on `task/web-revamp-20261127` (pushed, not merged): home cut from 18,326 to about 3,900 px at 375 px; new pages `/log`, `/today`, `/receipt`, `/taste-report`. See `active-work.md`.

- **Site:** static Astro site for https://theaftertaste.app (contact `hello@theaftertaste.app`), deployed by Cloudflare Pages from `main`, plus one Pages Function (`functions/api/beta.ts`) for the private-beta list in Cloudflare D1. Aftertaste is a native app for Android and iOS, both in private beta (iOS parked); the site says "still cooking" and offers no download. Target launch 23 Nov 2026 (owner-stated).
- **Branches:** `task/website-v2` approved by the owner on 2026-11-14 and merged into `work-branch` (see git log); `main` is promoted by the human only.
- **Docs:** `docs/` (PRD, ARCHITECTURE, RULES, DESIGN, TASKS, MEMORY, DEV-GUIDE) is the source of truth for rules and architecture; this folder keeps live status and decisions.
- **Gates:** `npm run gates` (12 gates) pass; `npm run test:beta` (28 end-to-end checks on a local D1) passes. Audits on v2: axe 0 violations (5 pages × 2 themes × 2 widths, plus the four form outcome states); Lighthouse 100 in every category on mobile and desktop (mobile LCP on `/` 1.81 s).
- **Legal:** synced from the app repo: privacy @ `2d33417`, terms @ `04039aa`: 0 TODOs, no Draft banner; the name only as "Paras D Prasad" on `/privacy` and `/terms`. Privacy section 13 covers the beta list (the site's temporary addendum is removed).
- **Placeholders:** no real app screenshots (replicas use the demo diary and its free-licence photos, labelled as sample), no `assetlinks.json`. The rendered hero screenshots in `src/assets/screenshots/` are unused since the 2026-11-27 revamp (the hero is the seal). Store badges hidden while `playStoreUrl` and `appStoreUrl` are null. D1 is set up: `aftertaste-beta` (production) and `aftertaste-beta-preview` (preview), both bound in `wrangler.toml`.
