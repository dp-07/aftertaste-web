# App sync report, 2026-12-05

Branch `task/sync-app-20261205` (from origin/work-branch). App `work-branch` at `7fc7f92`; last sync `d6360ba`. SPEC 1.12 → 1.13.

| #   | Area                                                  | Difference                                                                                                                                      | Class           | Done                                                                                                                                                                            |
| --- | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Legal                                                 | Privacy §8 reworded (30 days, weekly refresh, 3 manual refreshes); policy @ `73c6f7a`                                                           | AUTO (verbatim) | `sync:legal`                                                                                                                                                                    |
| 2   | Copy                                                  | "monthly look" on /taste-report (head, meta description) and the Features menu blurb                                                            | BUILD           | Now "A look at how you've eaten over the last 30 days" (app's own wording)                                                                                                      |
| 3   | Receipt                                               | v1.13 layout: cream paper, dish dots (Taste/Value), prices, MUST-TRY, quote, TOTAL PAID, OVERALL stars + verdict tag + score, "UNTIL NEXT BITE" | BUILD           | `Receipt.astro` rebuilt; `--receipt-*` tokens; sample data gets value/price                                                                                                     |
| 4   | Tokens                                                | New `vegan`, `paper`, `onPaper`, `noteInk`, type roles; dark doodle/letter opacity cut                                                          | none            | Not mirrored: the site has no vegan mark and its page doodle is its own. The app's "quieter backdrop" item in its next-sync list is superseded by the fix pass (light restored) |
| 5   | Fonts                                                 | Playfair Display Italic added to the app                                                                                                        | none            | Not adopted (see below)                                                                                                                                                         |
| 6   | Tagline                                               | App "The taste you want to remember"; the site already uses it (human decision 2026-12-04)                                                      | none            | No change                                                                                                                                                                       |
| 7   | Icons, brand assets, store/payments config, platforms | No change in the diff                                                                                                                           | none            | —                                                                                                                                                                               |
| 8   | Features                                              | v1.13 Place detail / Add dish / Add place / Profile, receipt nudge, profile photo viewer                                                        | none            | Not described on the site; no claim changes (the site never described those screens)                                                                                            |

## Deviations kept on purpose

- Receipt quote is upright Prata, not the app's italic serif: the site has no italic face and a synthetic slant is off-brand. Adding a font file is a human call.
- No DINER row and no doodle printed on the paper.

## STOP items

None. Optional for the human: add the weekly refresh and three-refresh limit to /taste-report (both are in policy §8).

## Verification

`npm run gates` all pass; `check:contrast` and `check:payments` pass; receipt text pairs on the cream paper checked by hand (4.65 to 13.8:1); axe 0 violations on all pages; Lighthouse 100/100/100/100 on every page (mobile LCP 0.90 s, CLS 0); screenshots of /receipt at 320, 375, 768, 1440 in light and dark reviewed (fixed a wrapping MUST-TRY tag at 320).
