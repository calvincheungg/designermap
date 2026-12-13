# Finding and adding brand logos

How to find, prepare and add a logo for a house (`logo:` in `src/data/houses.ts`,
file in `public/logos/`). The brand box shows the logo `contain`-fitted in a square,
so a logo with whitespace or padding around it renders small: crop it tight, then
add back a thin 3% margin (see Processing). The map paints the box in the logo's
corner colour, so lettering touching a corner turns the whole box that colour
(Falke and MVMT once rendered solid black).

## What a good logo is

- The brand's **current** primary logo: the wordmark or lockup it uses today on its
  own site, not a seasonal, anniversary or campaign version (e.g. Kalevala's
  "90 years" mark), a sub-line (Bouchra Jarrar's "Edition No 2") or a licence mark
  (Cerruti's "Swiss Watches"). For a closed brand, use the logo it last traded under.
- Dark artwork on a transparent or white background. White-on-transparent and
  white-on-black logos are inverted to dark (see Processing).
- High resolution: SVG first, otherwise a raster at least ~400px on the long side.
- No icons, taglines, product photos, hang tags, store fronts or social-media avatars.
- If only an outdated logo can be found, it is acceptable as a stopgap; say so in the
  report (Hackett and & Other Stories were added with their pre-rebrand logos).

## Where to look, in order

1. **The brand's official website.** Look in the page header for an `<img>` whose
   `src`, `alt` or `class` mentions "logo", or an inline `<svg>` inside an element
   with a logo class/aria-label. Some sites use `<use xlink:href="#id">`: copy the
   matching `<symbol id="id">` from the same page into a standalone SVG with its
   `viewBox`. The `og:image` sometimes is the logo, but often a campaign photo.
   Shopify/CDN URLs: drop `width`/`height`/`crop` query parameters to get the original.
   Prefer the dark header version over a white footer or overlay version.
2. **Wikimedia Commons**, most reliably via **Wikidata**: search the brand
   (`wbsearchentities`), check the entity's description matches, and read its
   *logo image* property (`P154`). A Commons search (`intitle:"<brand>" intitle:logo`
   in the File namespace) also works; keep only filenames that contain the brand name.
   English Wikipedia infobox logos are often small non-free uploads; use them only
   if nothing better exists.
3. **1000logos.net** and **logos-world.net**: pages at `https://1000logos.net/<slug>-logo/`
   (same pattern for logos-world), slug = lowercase name with hyphens. Take the
   main `…/wp-content/uploads/…/<Brand>-Logo.png` (not the `-history`, `-symbol`
   or thumbnail `-300x169` variants).
4. **worldvectorlogo**: SVGs at `https://cdn.worldvectorlogo.com/logos/<slug>.svg`,
   also `-1`, `-2` variants. Coverage is broad but full of same-name brands.

Always check the result is **this** brand: same-name traps found so far include
Fred Meyer/Fred Perry vs FRED, Kickers Stuttgart vs Kickers shoes, the Montana flag
vs Claude Montana, K2 Sports vs K2 Korea, LMC (Livestock & Meat Commission) vs LMC,
Invicta (Italian backpacks) vs Invicta watches, Titan luggage vs Titan watches.

## Fetching etiquette

- **Wikimedia** requires a descriptive `User-Agent` (e.g. `logo-lookup/1.0 (research
  script)`); a browser UA gets HTTP 429. Its API and `Special:FilePath` redirects are
  rate-limited hard: keep to one request every few seconds, back off on 429, and
  batch API queries (`titles=A|B|C`). Download Commons files straight from
  `upload.wikimedia.org/wikipedia/commons/<h0>/<h0h1>/<File_name>`, where `h` is the
  MD5 of the underscored filename, instead of `Special:FilePath`. URL-encode
  characters like `&` (`%26`).
- **Do not work around bot protection.** If a brand site answers 403/429 or a
  challenge page, use another source rather than spoofing browser headers.

## Processing

Use `sharp` (already a dependency):

```js
// raster: trim the uniform border, cap at 512px, then add a 3% transparent margin
const trimmed = await sharp(input).trim({ threshold: 12 })
  .resize(512, 512, { fit: 'inside', withoutEnlargement: true }).png().toBuffer();
const { width, height } = await sharp(trimmed).metadata();
const m = Math.max(2, Math.round(Math.max(width, height) * 0.03));
await sharp(trimmed).ensureAlpha()
  .extend({ top: m, bottom: m, left: m, right: m, background: { r: 255, g: 255, b: 255, alpha: 0 } })
  .png({ compressionLevel: 9 }).toFile(out);
```

- **Margin:** keep the corner pixels background, never lettering. Skip the margin
  only when the logo's own box is meant to fill the frame in its colour (Robert
  Clergerie's brown box). Check `background` in `src/graph/logo-assets.json` after
  `npm run logos:prepare`: it should be white unless the logo really sits on a colour.
- **SVG:** rasterize it (`sharp(svg, { density })`) and trim. If trimming removes
  less than ~5% on each axis, keep the SVG; otherwise save the trimmed raster as a
  ≤512px PNG. A kept SVG **must have `width` and `height` attributes** on its root
  `<svg>`: without them the browser treats it as 300×150 and the map crops it
  (ODEEH), although the brand window looks fine. Set them from the `viewBox`, and
  expand the `viewBox` by the same 3% margin on each side.
- **SVGs taken from web pages** may need `xmlns` / `xmlns:xlink` added, framework
  attributes (`data-v-…`) removed and `currentColor` replaced with a real colour.
  Remove `url(#id)` references (`clip-path`, `mask`, `fill`) whose `id` isn't in
  the file.
- **Keep the corners clear.** The brand box's background colour is read from the logo's
  corner pixels (`prepare-map-logos.mjs`, and `cornerColour` in the browser when the
  manifest has no entry), so if lettering touches a corner the box turns that colour
  (black lettering → a black box). After trimming, if any corner pixel is opaque ink,
  `extend` by a ~2% transparent margin; an SVG that needs this becomes a padded PNG.
- **White logos:** after trimming, `.negate({ alpha: false })` to make them dark.
- **Framed logos** (a thin border box around the wordmark): crop inside the frame
  in one `extract` step, then `flatten` + `trim` in a second step (sharp applies
  `trim` before `extract` when both are in one pipeline).
- The format must match the extension (`logos.test.ts` decodes every file).

## Naming and wiring up

- File name: snake_case of the brand name, accents removed, `&` → `and`
  (`paul_and_shark.png`, `haglofs.svg`, `marc_opolo.svg`). Check `public/logos/`
  first so you never overwrite an existing file.
- Set `logo: '<file>'` on the house. Only fill a `logo: ''`; never replace a
  logo the user provided.
- Run `npm run logos:prepare` (or just `npm test`, which runs it) to build the map
  thumbnails in `src/graph/logo-assets.json`, then `npm run check && npm run lint && npm test`.

## Review before adding

Look at every logo before wiring it up: render the candidates side by side on
white squares like the brand box (a small contact sheet of composited thumbnails
labelled by house id) and check that each is the right brand, current, dark,
tightly cropped and legible. Reject and keep searching rather than accepting a
wrong or cropped image. When a logo can't be found, leave `logo: ''` and list the
brand in the report.
