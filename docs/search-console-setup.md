# Search Console and Bing setup

Steps for the site owner. Claude cannot do these: they need your Google, Bing and Cloudflare logins. Allow about 20 minutes, then a few days for Google to crawl. Related: [ARCHITECTURE](ARCHITECTURE.md#seo-social-cards-sitemap-robots-json-ld), [TASKS](TASKS.md#seo-and-guides-2026-12-06).

Do this **after the SEO branch is live on `main`**, so the new pages exist when Google looks.

## 1. Google Search Console

1. Open [search.google.com/search-console](https://search.google.com/search-console) and sign in with the Google account that should own the site data.
2. **Add property** and choose **Domain** (the left box), not "URL prefix". Enter `theaftertaste.app`. A Domain property covers `https://theaftertaste.app`, `www`, and any later subdomain in one place.
3. Google shows a **TXT record** that starts `google-site-verification=`. Copy it.
4. In the Cloudflare dashboard: select the `theaftertaste.app` zone, then **DNS**, then **Records**, then **Add record**.
   - Type `TXT`, Name `@` (the apex), Content the full string you copied (paste it exactly, with no extra quotes or spaces), TTL Auto.
   - A TXT record is not proxied, so there is no orange cloud to set.
5. Back in Search Console press **Verify**. If it says the record is not found yet, wait a few minutes and try again (DNS can take up to an hour). Keep the TXT record in place afterwards: removing it un-verifies the property.

## 2. Submit the sitemap

1. In the property, open **Sitemaps** in the left menu.
2. Under "Add a new sitemap" enter `sitemap-index.xml` and press **Submit**. (This is the file `robots.txt` points to. `/sitemap.xml` also works: it 301s to it.)
3. Status should read **Success** and list 13 discovered pages: home, `/log`, `/today`, `/receipt`, `/taste-report`, the three guides, `/support`, `/privacy`, `/terms`, `/content-guidelines`, `/patron`. The 404 page is deliberately not in it.

## 3. Request indexing

Use the **URL inspection** bar at the top. Paste each URL, wait for the result, then press **Request indexing**. (Google limits manual requests to a small number a day, so if it stops you after a few, carry on tomorrow.)

1. `https://theaftertaste.app/`
2. `https://theaftertaste.app/log`
3. `https://theaftertaste.app/today`
4. `https://theaftertaste.app/receipt`
5. `https://theaftertaste.app/taste-report`
6. `https://theaftertaste.app/remember-what-you-ordered`
7. `https://theaftertaste.app/food-diary-no-calories`
8. `https://theaftertaste.app/restaurant-journal-india`

If inspection says "URL is not on Google" that is expected for new pages; request indexing anyway. A page can take days to weeks to appear. Do not request the same URL repeatedly.

Useful checks in the same inspection result: **Page indexing** shows "Crawled" or "Indexed", **Mobile usability** and **Page experience** should be clean, and **Enhancements** (after a few days) lists the structured data it found.

## 4. Bing Webmaster Tools (import from Search Console)

1. Open [bing.com/webmasters](https://www.bing.com/webmasters) and sign in (a Microsoft, Google or Facebook account works).
2. Choose **Import** (from Google Search Console), sign in to the same Google account and allow access, then select `theaftertaste.app`.
3. Bing imports the verified site and its sitemap. Confirm under **Sitemaps** that `https://theaftertaste.app/sitemap-index.xml` is listed; add it if not.
4. Optional: in **URL submission** submit the same eight URLs as above. Bing's quota is larger than Google's.

## 5. Afterwards

- Look at **Performance** weekly for the first month: queries, clicks, pages. Nothing is collected on the site itself (no analytics, by rule); Search Console is the only measure.
- If you change copy or add a page, `npm run build` regenerates the sitemap on its own. Re-request indexing only for pages that changed a lot.
- **Do not** add a Google Analytics or Search Console script tag to the site: the CSP forbids it and verification by DNS needs none.
- `www.theaftertaste.app` redirects to the apex, so only the apex needs verifying; the Domain property already covers `www`.
