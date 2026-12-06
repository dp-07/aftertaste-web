# SEO report, 2026-12-06 (`task/web-seo-20261206`)

Brief: owner prompt of 2026-12-06 (verify, quick wins, content, Search Console doc). Decisions: `decisions.md` 2026-12-06. Owner steps: `docs/search-console-setup.md`.

## Phase 1: verification findings

| Check                                         | Finding                                                                                                                                                                                                                                                                                            | Fix                                                                                          |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `robots.txt`                                  | Allowed all and pointed at `sitemap-index.xml`. Correct.                                                                                                                                                                                                                                           | Added `Disallow: /api/` (the beta endpoint is POST-only; no reason for a crawler to try it). |
| Sitemap                                       | `sitemap-index.xml` plus `sitemap-0.xml`; 9 URLs then (home, `/log`, `/today`, `/receipt`, `/taste-report`, `/support`, `/privacy`, `/terms`, `/patron`), legal pages included, `/404` excluded, no redirect-only URL. 12 now with the guides. The file is `sitemap-index.xml`, not `sitemap.xml`. | `/sitemap.xml` 301s to the index (crawlers and people guess it).                             |
| `_redirects`                                  | `/coffee` and `/coffee/` 301 straight to `/patron`. No chains (no target is also a source). One misaligned column (`/receipts`).                                                                                                                                                                   | Alignment only; three trailing-slash rules for the guides; `/sitemap.xml`.                   |
| Images                                        | **Zero `<img>` elements on any page.** Every visual is inline SVG or CSS. Meaningful ones carry `role="img"` and an `aria-label` (seal stamps, Must-try, dietary mark, UPI QR); stars are `aria-hidden` inside text such as "Rated 4.6 out of 5".                                                  | None needed. Nothing to give alt text. (Hero is a seal, not a screenshot.)                   |
| Title, description, canonical, og/twitter, h1 | All 10 pages (9 indexable plus `/404`) had a unique title and description, a canonical (omitted on the `noindex` 404), og and twitter tags and exactly one h1. The `seo` gate enforces it.                                                                                                         | None needed.                                                                                 |

## Final titles and descriptions

| Page                         | Title                                                  | Chars | Description                                                                                                                                                             | Chars |
| ---------------------------- | ------------------------------------------------------ | ----- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- |
| `/`                          | Aftertaste food diary: the taste you want to remember  | 53    | Aftertaste is a private food diary for Android, iOS coming later. Log every place and dish you eat, with a photo and a rating, and know what to order next time.        | 160   |
| `/log`                       | Log a place · Aftertaste food diary                    | 35    | Log every café, dhaba and bakery you eat at, rate each dish for taste and value, and keep every food photo, month by month.                                             | 123   |
| `/today`                     | Today’s pick · Aftertaste food diary                   | 36    | Today’s pick hands you one place a day from your own lists. Can’t decide? Pick for me answers the group chat in one tap.                                                | 120   |
| `/receipt`                   | The receipt · Aftertaste food diary                    | 35    | Turn any visit into a receipt: the dishes, your ratings, the total and a verdict, stamped LOGGED and ready to share as an image.                                        | 128   |
| `/taste-report`              | Your taste report · Aftertaste food diary              | 41    | An optional look at how you’ve eaten over the last 30 days, off until you turn it on. What is sent to the AI, what never is, and what we keep.                          | 142   |
| `/remember-what-you-ordered` | Remember what you ordered · Aftertaste food diary      | 49    | Forgot which dish was the good one? Aftertaste is a private food diary that keeps what you ordered at each place, with a photo, a rating and the price.                 | 151   |
| `/food-diary-no-calories`    | A food diary without calories · Aftertaste food diary  | 53    | A food diary for the taste of things, not the numbers. Aftertaste keeps the places you eat, the dishes you loved and what they cost, with no calorie counting.          | 158   |
| `/restaurant-journal-india`  | A restaurant journal for India · Aftertaste food diary | 54    | A private restaurant journal for cafés, dhabas and bakeries, with prices in ₹ and a Near you list. Keep every place you have eaten and every dish worth ordering again. | 167   |
| `/support`                   | Support · Aftertaste                                   | 20    | Get help with Aftertaste: delete your account, see what friends can see, how location is used, and export your data.                                                    | 116   |
| `/privacy`                   | Privacy policy · Aftertaste                            | 27    | What the Aftertaste app collects, why, who else handles it, and how to export or delete your data. Short and plain.                                                     | 115   |
| `/terms`                     | Terms of use · Aftertaste                              | 25    | The terms for using Aftertaste, a small, independently run food diary: your account, your content, and fair use.                                                        | 112   |
| `/patron`                    | Keep Aftertaste brewing · Aftertaste                   | 36    | Aftertaste is free and has no ads. If you enjoy it, support it with Buy Me a Coffee or UPI.                                                                             | 91    |
| `/404`                       | Page not found · Aftertaste (`noindex`)                | 27    | This page is not on the menu. Head back to the Aftertaste home page.                                                                                                    | 68    |

`og:site_name` is "Aftertaste" on every page. The OG title equals the page title.

## Structured data (JSON-LD, home)

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://theaftertaste.app/#organization",
  "name": "Aftertaste",
  "url": "https://theaftertaste.app",
  "logo": "https://theaftertaste.app/icons/icon-512.png",
  "email": "hello@theaftertaste.app"
}
```

```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Aftertaste",
  "description": "Aftertaste is a private food diary for Android, iOS coming later. Log every place and dish you eat, with a photo and a rating, and know what to order next time.",
  "url": "https://theaftertaste.app",
  "image": "https://theaftertaste.app/icons/icon-512.png",
  "operatingSystem": "Android",
  "applicationCategory": "LifestyleApplication",
  "inLanguage": "en-IN",
  "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
  "author": { "@type": "Organization", "name": "Aftertaste", "url": "https://theaftertaste.app" }
}
```

No `aggregateRating`, no `review`, no `Person`. `FAQPage` is on `/support` (8 questions), `/log` (4), `/today` (4), `/receipt` (3), `/taste-report` (4) and the three guides (4, 5, 6). Each is generated from the list the page renders; a build-time check compared every `name` and answer `text` with the visible accordion text: 8 of 8 pages identical. `/support`'s FAQPage, as published:

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can I use it now?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It’s in private beta. Join the list and we’ll invite you as we open up."
      }
    },
    {
      "@type": "Question",
      "name": "When can I get it?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We’re letting people in a few at a time while we finish cooking. Android comes first and iOS comes later. Save your seat and we’ll tell you first."
      }
    },
    {
      "@type": "Question",
      "name": "Is Aftertaste free?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, it is free to use. A Play Store version is planned, with an optional in-app tip. It unlocks nothing."
      }
    },
    {
      "@type": "Question",
      "name": "Is there an iPhone app?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Not yet. Aftertaste is for Android first, and iOS is coming later. Both are still cooking."
      }
    },
    {
      "@type": "Question",
      "name": "How do I sign in?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "With your Google account. There is no password to remember and no other way to sign in."
      }
    },
    {
      "@type": "Question",
      "name": "Can my friends see my diary?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Only if you switch on sharing, and even then never your notes, favourites or Want to try list. See exactly what is shared."
      }
    },
    {
      "@type": "Question",
      "name": "Who can see my booking details?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Only you. The phone number, booking link and QR you save for a place stay private, even when your diary is shared."
      }
    },
    {
      "@type": "Question",
      "name": "How do I delete my account?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "In the app: Profile, Settings, Delete account. Other ways and what gets deleted."
      }
    }
  ]
}
```

Schema.org rules followed: every required and recommended property used is a real property of its type; `applicationCategory` uses a value on Google's list; `offers` is an `Offer` with `price` and `priceCurrency`; FAQ answers are plain text matching the page. Google's Rich Results Test and Schema Markup Validator were not run (they need the live URL): run them on the deployed preview. Expect "valid, not eligible for a rich result" for `SoftwareApplication` (Google wants a rating or review for that result) and no FAQ rich result (limited to a few site types since 2023).

## The three guides

Word counts are the visible page copy (h1 and lead, every section, the FAQ): **remember-what-you-ordered 762, food-diary-no-calories 736, restaurant-journal-india 748.** Counting the whole `<main>` (replica text and the closing links as well) gives 887, 844 and 851. One h1 each; each ends with a FAQ (with FAQPage schema) and a "Keep looking around" block linking `/log`, `/receipt`, `/taste-report`, the other guides and `/#join`.

### /remember-what-you-ordered: "Remember what you ordered, and where."

1. Good dishes are easy to lose (the problem)
2. What Aftertaste keeps for you (place, dish, two ratings, price, note) with the place-search replica
3. Log it while the plate is still warm (visit, verdict stamp, receipt) with the receipt replica
4. Finding the dish again (place page, Gallery, On this day, Today's pick, Pick for me, taste report)
5. Private, because it's your taste
6. Where Aftertaste is right now (private beta, Android, iOS later, join)
7. FAQ: how do I remember what I ordered; can I mark the dish worth ordering again; is my diary private; can I use it now

### /food-diary-no-calories: "A food diary that doesn't count calories."

1. Two kinds of food diary (measuring versus remembering; honest that a calorie tracker is the right tool for health tracking)
2. What you write down instead (photo, two ratings, price, note, veg/non-veg/vegan mark, tags)
3. Taste and value, side by side
4. Looking back, no scoreboard (Gallery, On this day, the taste report)
5. Every meal counts (the ₹40 chai receipt)
6. Yours alone (privacy, beta status)
7. FAQ: does it count calories; is it a diet or health app; what do I write down; can I mark veg, non-veg, vegan; is the taste report a calorie summary

### /restaurant-journal-india: "A restaurant journal for cafés, dhabas and bakeries."

1. Not only restaurants
2. Places near you, already listed (Near you, Google Places, location rules)
3. Prices in ₹
4. Everything you ate, in one place (Gallery, place page, receipt)
5. Friends' tips, without the noise (Want to try, Tried, From friends, Today's pick)
6. Looking back after a few weeks (taste report, beta status)
7. FAQ: what kinds of places; a small stall not in search; are prices in rupees; use outside India; is my location saved; can I use it now

## Fact list per guide and its source

Source keys: **FM** = `sync/feature-map.json` claim for that feature id; **Page** = a page of this site; **Policy** = synced privacy policy; **App** = a read-only check of the app repo (nothing copied), to re-verify on the next sync.

### /remember-what-you-ordered

| Fact in the guide                                                                                                 | Source                                                                               |
| ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Search a café, restaurant, dhaba or bakery, pick one near you, or type it in; each place keeps every visit        | FM `log-place` claims; Page `/log` head                                              |
| Snap the dish, taste and value out of 5, price, note for future you                                               | FM `rate-dish`; Page `/log#rate`                                                     |
| Tag a dish a must-try (FAQ)                                                                                       | Page `/log` (Must-try stamp on the dish card); App `tags.ts`                         |
| Close a visit with a verdict that gets stamped; open a place to see what you had, the cost, whether you'd go back | FM `visit-verdict-stamp`                                                             |
| A visit becomes a receipt: dishes, ratings, total, verdict, LOGGED stamp, shared as an image                      | FM `receipt`; Page `/receipt`                                                        |
| It works for a ₹40 cutting chai as for a birthday dinner                                                          | FM `every-meal`; Page `/receipt#every-meal`                                          |
| Gallery: every dish photo in a mosaic, month by month; On this day shows this date in earlier months or years     | FM `gallery`; Page `/log#gallery`                                                    |
| Today's pick: one place a day from Want to try, a place you would go back to, or a friend's favourite             | FM `todays-pick`; Page `/today`                                                      |
| Pick for me answers the group chat question in one tap                                                            | FM `what-should-we-eat`; Page `/today#pick-for-me`                                   |
| Taste report: optional, last 30 days, off until you turn it on                                                    | FM `taste-report`; Page `/taste-report`                                              |
| Diary private until sharing; notes, favourites and Want to try list private even then                             | Page `/support#what-friends-see`; Policy §7                                          |
| Private beta, for Android, iOS later, no download yet, free to use, join the beta                                 | FM `platforms-and-status`, `faq-free-and-tip`; owner 2026-12-06; Page `/support` FAQ |

### /food-diary-no-calories

| Fact in the guide                                                                                                                                                                                      | Source                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| No calorie counter, macros or nutrition database                                                                                                                                                       | App: no calorie, kcal, macro or nutrition feature anywhere in `src` (grep, 2026-12-06)   |
| Log the place; every visit stays under it; photo, taste and value out of 5, price, note                                                                                                                | FM `log-place`, `rate-dish`                                                              |
| Veg, non-veg or vegan mark on each dish; tags spicy, sweet, shareable, overpriced, must-try                                                                                                            | App `dietaryTypes.ts`, `tags.ts` (the site's dish card also shows the mark and Must-try) |
| Taste is how good it was, value is whether it was worth the price; ₹40 chai can be 5 and 5                                                                                                             | FM `rate-dish` (two ratings); the example values are illustrative                        |
| Gallery and On this day                                                                                                                                                                                | FM `gallery`                                                                             |
| Taste report: last 30 days; go-to dishes, rhythm, best-value bite; our code calculates every number, an AI model writes the short lines; off until turned on; notes, photos and place names never sent | Page `/taste-report` (head, "Numbers by us. Words by AI.", data blocks); Policy §8       |
| Receipt for any visit, shared as an image; ₹40 chai gets the same paper and stamp                                                                                                                      | FM `receipt`, `every-meal`                                                               |
| Private until sharing, notes, favourites and Want to try list always private; no ads, no trackers, no cookies                                                                                          | Page `/support#what-friends-see`; Page home privacy line (Policy §1, §7)                 |
| A calorie tracker is the right tool if you track food for health reasons                                                                                                                               | Editorial (honest scope statement, no health claim)                                      |

### /restaurant-journal-india

| Fact in the guide                                                                                                                                                                | Source                                                                                                              |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Log a café, restaurant, dhaba or bakery; type in any place yourself; each place keeps every visit                                                                                | FM `log-place`; App `categories.ts` (Café, Restaurant, Dhaba, Bakery, Other)                                        |
| Tap Log a place and nearby spots are listed, with distances                                                                                                                      | FM `near-you`; Page `/log#near-you`; Page `/support#location` ("shows distances")                                   |
| Search and Near you use Google Places; location only while the app is in use and only when you search; held in memory, not saved in database or logs; search works if you say no | Page `/support#location`; Policy §3; FM `location-use`                                                              |
| "The places in your city are usually there; if one is not, type it in"                                                                                                           | Hedged inference from Google Places data; no city or coverage claim. Not tested city by city.                       |
| Price starts in rupees; each dish can use another currency                                                                                                                       | FM `rate-dish` ("price in your own currency"); App `currencies.ts` (INR default), `AddDishScreen` (currency picker) |
| Rate value out of 5 next to taste                                                                                                                                                | FM `rate-dish`                                                                                                      |
| Gallery, On this day, place page, receipt, ₹40 chai                                                                                                                              | FM `gallery`, `visit-verdict-stamp`, `receipt`, `every-meal`                                                        |
| Want to try from search or a friend's diary; moves to Tried; From friends read-only with a must-try dish; diary private unless sharing is on                                     | FM `want-to-try`, `from-friends`, `diary-sharing`; Page `/today`                                                    |
| Today's pick and Pick for me draw on those lists                                                                                                                                 | FM `todays-pick`, `what-should-we-eat`                                                                              |
| Taste report: last 30 days, go-to dishes, rhythm, best-value bite, off until turned on                                                                                           | FM `taste-report`                                                                                                   |
| Private beta, Android, iOS later, no download yet                                                                                                                                | FM `platforms-and-status`; owner 2026-12-06                                                                         |

## Gates and audits

Run on the final build (`779a329`).

- `npm run gates`: all 13 pass (build, astro check, ESLint, Prettier, html-validate, links, SEO, CSP, JS budget, contrast, payment links, no app code, no personal name). `npm run test:beta` not run: the beta form and function were not touched.
- axe (`npm run audit:a11y`, now including the three guides): **0 violations on all 13 pages × light and dark × 375 and 1440 px (52 of 52)**; keyboard checks pass.
- Lighthouse (`npm run audit:lighthouse`, home and the three guides, mobile and desktop): **100 / 100 / 100 / 100 everywhere, CLS 0.000, TBT 0**. Mobile LCP 0.90 s on `/`, 1.66 s on the guides.
- Screenshots at 320 and 1440 px (light) of `/`, `/log`, the three guides and `/support`: no horizontal overflow, reviewed by eye.

Problems found and fixed on the way: Lighthouse `heading-order` on two guides (a dish card's h3 straight after the h1; `DishCard` now takes `nameTag`); CLS 0.011 on `/restaurant-journal-india` (a label chip's font swap; the head now uses the search replica); CLS 0.001 on `/` from the longer hero eyebrow (eyebrow kept on one line from 40rem, three block lines below it, seal tag list at a fixed width); 30 px overflow at 320 px from the sample receipt in two guides; link spaces lost before inline links. The `MEMORY.md` entry on the hero eyebrow is updated.

Not done (needs the live site): Google Rich Results Test and Schema Markup Validator, and the Cloudflare preview checks.
