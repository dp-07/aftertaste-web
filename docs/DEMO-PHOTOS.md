# Demo photos: sources and licences

The food photos in the site's app replicas (the demo diary, [`src/config/demo.ts`](../src/config/demo.ts)). **This list is never published on the site:** `docs/` is not part of the build, and the pages show no credits. (The repository itself is public on GitHub, so treat this file as public.)

## Rules for these photos (owner, 2026-12-27)

- **Sources:** Unsplash (free photos only, never Unsplash+), Pexels, or CC0 / public domain (for example Wikimedia Commons files marked CC0 or PD). Never Google Images, restaurant websites, Instagram or Google Places photos.
- **Licence:** must allow commercial use with no credit required. The [Unsplash License](https://unsplash.com/license) and [Pexels License](https://www.pexels.com/license/) both do; neither allows selling an unaltered copy or rebuilding a competing photo service, which the site does not do.
- **Content:** food only. No recognisable people (hands are fine only if no face and nothing identifying), no logos, packaging, brand names, menus, QR codes or shop signs. Crop them out or pick another photo.
- **Match:** each photo shows the dish it is named after.
- **Processing:** cropped to a 1200 × 1200 square master, re-encoded as JPEG (q84, mozjpeg), metadata stripped (sharp drops EXIF and GPS by default). Astro makes AVIF and WebP at the sizes each slot needs.
- **Adding one:** check the licence on the photo's own page (Unsplash: the page must not say "Unsplash+"; the site's search data shows `premium: false` and `plus: false`), look at it at full size, crop, add it under `src/assets/demo/`, add it to `photos` in `demo.ts` with alt text, and add a row here.

## The photos

All checked on 2026-12-27: free Unsplash photos (`premium: false`, `plus: false` on the photo's page data), Unsplash License, looked at full size for people, logos and text.

| File (`src/assets/demo/`) | Used as                           | Source (Unsplash photo)                                                                                         | Photographer                        | Original size |
| ------------------------- | --------------------------------- | --------------------------------------------------------------------------------------------------------------- | ----------------------------------- | ------------- |
| `jhol-momo.jpg`           | Jhol momo                         | [JKesyx66HBw](https://unsplash.com/photos/a-bowl-of-soup-on-a-wooden-table-JKesyx66HBw)                         | Paul (@paul19977)                   | 3776 × 4075   |
| `momos-steamer.jpg`       | Veg steamed momo                  | [yJd4jmyDIF0](https://unsplash.com/photos/a-bowl-of-ice-cream-yJd4jmyDIF0)                                      | Janesca (@janesca)                  | 5383 × 3589   |
| `thukpa.jpg`              | Thukpa                            | [H5Hj8QV2Tx4](https://unsplash.com/photos/noddle-dish-on-white-ceramic-bowl-H5Hj8QV2Tx4)                        | Mae Mu (@picoftasty)                | 3035 × 3794   |
| `ginger-lemon-tea.jpg`    | Ginger lemon tea                  | [GDpTZESzJDQ](https://unsplash.com/photos/a-cup-of-tea-with-lemon-and-ginger-on-a-cutting-board-GDpTZESzJDQ)    | Kelly Sikkema (@kellysikkema)       | 7008 × 4672   |
| `cutting-chai.jpg`        | Cutting chai                      | [c9nTmIvehyM](https://unsplash.com/photos/glass-of-masala-chai-on-wood-c9nTmIvehyM)                             | Tirth Patel (@piedcipher)           | 3000 × 4000   |
| `samosa.jpg`              | Samosa                            | [Vzvkp94lk_4](https://unsplash.com/photos/a-plate-of-food-next-to-a-cup-of-coffee-Vzvkp94lk_4)                  | prajakta bagade (@coraljasmine)     | 5472 × 3648   |
| `dal-makhani.jpg`         | Dal makhani                       | [WR13Tw8gmsA](https://unsplash.com/photos/dal-makhani-in-black-pot-WR13Tw8gmsA)                                 | Chetanya Sharma (@chetanya_designs) | 4672 × 7008   |
| `jalebi.jpg`              | Jalebi                            | [XIhn0hjmoPg](https://unsplash.com/photos/a-stack-of-golden-jalebi-with-rose-and-pistachio-garnish-XIhn0hjmoPg) | Shoeib Abolhassani (@shoeibabhn)    | 3088 × 4768   |
| `cinnamon-roll.jpg`       | Cinnamon roll                     | [1PEqqv4i2iM](https://unsplash.com/photos/brown-bread-on-brown-wooden-chopping-board-1PEqqv4i2iM)               | Yosep Sugiarto (@otjep)             | 4000 × 6000   |
| `cold-coffee.jpg`         | Cold coffee (Fernhouse Café)      | [vZOZJH_xkUk](https://unsplash.com/photos/clear-glass-filled-ice-coffee-vZOZJH_xkUk)                            | Nathan Dumlao (@nate_dumlao)        | 4480 × 6720   |
| `masala-dosa.jpg`         | Masala dosa (Coconut Tiffin Room) | [5oF7d_hPJG4](https://unsplash.com/photos/dosa-with-masala-and-chutney-breakfast-5oF7d_hPJG4)                   | Paul (@paul19977)                   | 8256 × 5504   |

Notes:

- `jhol-momo.jpg`: the original frame shows a drink can with a brand logo and a printed QR menu at the edge. The crop keeps only the bowl, so neither appears.
- `momos-steamer.jpg`: the photographer's automatic alt text says "ice cream"; the photo shows momos in a bamboo steamer.
- `dal-makhani.jpg`: titled "Dal makhani" by its photographer.
- Pexels blocks automated requests, so no Pexels photo was used this time; the rules above still allow it.
