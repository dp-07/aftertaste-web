# Legal refresh and /content-guidelines (2026-12-24)

Branch `task/legal-guidelines` (from `work-branch` @ `ca4d4d0`). App repo on `work-branch` @ `c16bfd6`, `docs/legal/` clean.

| Item                                                                            | Class   | Result                                      |
| ------------------------------------------------------------------------------- | ------- | ------------------------------------------- |
| privacy, terms, content-guidelines re-synced verbatim (0 TODO, no Draft banner) | AUTO    | bodies identical to source                  |
| `/content-guidelines` page, footer link, 301, sitemap, route lists              | BUILD   | done                                        |
| "Last updated" and version removed; effective date from the text only           | BUILD   | done                                        |
| Account deletion steps (FAQ, `/support`)                                        | BUILD   | done                                        |
| Place names and AI (`/taste-report`, `/food-diary-no-calories`)                 | BUILD   | done, matches section 8                     |
| Age (18+)                                                                       | n/a     | no age claim on the site; nothing to change |
| `sync-with-app` needs "approved"; `settings.local.json` untracked               | process | done                                        |

Verification: `npm run gates` 13/13; `audit:a11y` (axe, all pages incl. the new one, light and dark) clean; 320 px no overflow, light and dark; keyboard focus ring visible on "See also" links.

Not done (out of scope): Digested and 3-photo feature copy, "Try out Today" rename, screenshots, SEO changes.
