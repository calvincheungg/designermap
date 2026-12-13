# Brand and designer research workflow

Use this workflow whenever asked to research, add or correct a brand. Apply it
to each requested brand, including batches. An addition includes implementation
and validation; a research-only request does not authorize editing the dataset.
Follow the user's latest scope and the data conventions in `CLAUDE.md`.

## 1. Check the existing data

- Search `houses.ts`, `designers.ts` and `groups.ts` with `rg` for the name,
  aliases and likely spelling variants. Reuse existing IDs and profiles.
- Read the relevant entries and their sources before searching. Identify only
  missing, uncertain or potentially outdated facts. Do not re-research confirmed
  historical facts without a reason.
- Resolve the identity: label versus retailer, diffusion line, similarly named
  company or generic product term. Ask once if the name remains ambiguous;
  continue independent work on identifiable brands.
- A store can be a brand when it makes its own products or clothing (Goodhood,
  BEAMS, Kith). Tag it `Retailer` alongside its other categories and record its
  collaborations. Don't add shops that only stock other brands.
- When adding a brand that earlier searches listed as "not in the dataset", also add
  the collaborations already found for it, and add it to records that left it out.
- When adding a sub-label, move its collaborations over from the parent. Move only
  releases a source credits to that label by name (see "Sub-labels" below).

## 2. Establish the brand

Start with the official about/history page and current company information.
Research these fields:

| Field | What to establish |
| --- | --- |
| Identity | Canonical display name, useful aliases, official website |
| Origins | Launch/founding year, individual founders or founding organization |
| Location | Current creative/operating base and country; distinguish the founding city, factory and holding-company address |
| Origin & history | If founded in a different city: `origin: { city, country }` plus `history` events, oldest first: each `moved` (ending at the current base; omit `year` when unsourced), each `acquired` by an owner (link `group`, or `buyer` text), spin-offs and renames. Mark inferred years `approximate: true`; the latest owner must match `parentGroup` |
| Ownership | Current global owner, acquisition completion, and any relevant regional licence/operator |
| Creative identity | Design approach, signature materials/products, collection coverage |
| Classification | Existing market tier, categories, the aesthetics central to the brand (no maximum; see below) and up to 4 primary product specialties |

**Aesthetics** describe the brand's overall, lasting look, not one collection,
a trend it followed or a collaboration. There is no maximum: tag every
aesthetic that is a real core of the brand, and nothing more. Most brands need
one to three; a fourth is fine when each one would surprise nobody who knows
the brand. Drop a tag you would have to argue for. Each needs more than one
of its markers below, seen across the brand's history, not a single detail.
When two neighbouring tags both seem to fit, prefer the more specific one
(Gothic over Romantic for dark lace, Technical over Utilitarian for taped
shells), and add both only when both are signatures.

- **Minimalist**: restraint is the point. Clean lines, little or no visible
  branding, quiet or neutral palettes, few details. Plain basics from a
  mass-market or sportswear label are not Minimalist by default: the brand
  should be known for reduction as a design idea (Jil Sander, The Row, COS).
- **Maximalist**: excess is the signature. Bold or clashing colour, all-over
  and mixed prints, heavy embellishment, prominent logos, layered ornament
  (Versace, Gucci under Alessandro Michele, Moschino). One bright print or a
  big logo alone is not enough.
- **Avant-garde**: conceptual work that questions what clothing is or how it
  shapes the body, presented as ideas before wardrobe staples (Comme des
  Garçons, Rick Owens' runway, Yohji Yamamoto). Reserve it for brands whose
  reputation rests on that; challenging one collection is not enough. Distinct
  from the Avant-garde brand category, which classifies the business.
- **Experimental**: persistent invention in materials, techniques, cuts or
  processes while still making wearable clothes (Issey Miyake pleats, Sacai
  hybrids). Being young, independent or "fresh" is not Experimental.
- **Deconstructed**: construction shown or undone: exposed seams, raw edges,
  linings on the outside, spliced or reworked garments, unfinished hems
  (Maison Margiela, Undercover, Greg Lauren). Patchwork or upcycling counts
  when garments are visibly taken apart and rebuilt.
- **Architectural**: sculpted, structural volume: geometric shapes,
  engineered pleats, cocoon or rigid forms that stand away from the body
  (Balenciaga under Cristóbal, Courrèges, Issey Miyake). Clean minimal cuts
  alone are Minimalist; bags with structured shapes alone are not enough.
- **Romantic**: softness and femininity: florals, lace, ruffles, bows, tulle,
  pastels, fluid and draped dresses (Chloé, Simone Rocha, Zimmermann). If the
  mood is dark and Victorian, use Gothic; if it is folk and craft, Bohemian.
- **Gothic**: dark drama: mostly black, Victorian, religious or occult
  references, corsetry, dark lace and leather, macabre motifs (Ann
  Demeulemeester, Rick Owens, Alexander McQueen). A black palette alone is
  Minimalist or nothing.
- **Punk**: rebellious subculture codes: tartan, safety pins, studs, bondage
  straps, slogans, DIY distressing and an anti-establishment attitude
  (Vivienne Westwood, Undercover). Skate or street attitude alone is not Punk.
- **Grunge**: 1990s undone anti-fashion: faded, worn or holed fabrics,
  oversized flannel and knits, slouchy layers, a deliberately unkempt finish
  (Marc Jacobs' 1993 Perry Ellis collection, R13). Washed denim alone is Vintage or nothing.
- **Preppy**: Ivy League and country-club dressing: button-downs, polos,
  chinos, blazers, cable knits, rugby stripes, crests and varsity details
  (Ralph Lauren, Tommy Hilfiger, J.Press, Aimé Leon Dore).
- **Classic**: timeless, traditional wardrobe pieces meant to last beyond
  trends, often with long-standing house codes (Burberry trench, Chanel
  tweed, Church's). It is also the fallback for brands built on everyday
  staples with no stronger look, such as sneaker shops and high-street basics.
  Don't use it as filler: a brand with a more specific look (Preppy, Tailored,
  Utilitarian, Romantic) carries that look, with Classic only if timelessness
  is also part of its identity. Avant-garde brands are rarely Classic.
- **Utilitarian**: function-first workwear and everyday utility: sturdy
  canvas, denim and twill, many pockets, practical cuts, chore coats, cargos,
  work boots (Carhartt, Dickies, Red Wing). Outdoor gear that is engineered
  rather than workwear is Technical.
- **Military**: uniforms and surplus as the source: field, flight and deck
  jackets, camouflage, olive drab, insignia, combat details (Alpha
  Industries, Maharishi, Nigel Cabourn's archive pieces). A single M-65 in the
  range is not enough.
- **Technical**: performance engineering is part of the look: technical
  fabrics, waterproof membranes, taped seams, modular or ergonomic
  construction (Arc'teryx, Acronym, Salomon, Stone Island). Sportswear that is
  simply athletic is not Technical unless the engineering is a signature.
- **Futuristic**: space-age or sci-fi vision: metallics, plastics, chrome,
  synthetic and tech-driven shapes, a forward-looking silhouette (Courrèges,
  Paco Rabanne, Pierre Cardin, Coperni). Technical gear is Technical unless
  it is also styled as a vision of the future.
- **Tailored**: cut and fit are the core: suiting, sharp shoulders, precise
  shirting, coats and trousers built from tailoring traditions (Savile Row
  houses, Giorgio Armani, Saint Laurent's Le Smoking). Brands that only offer
  a blazer among casual pieces aren't Tailored.
- **Vintage**: revives the past as a signature: archival reproductions, retro
  silhouettes and graphics, deadstock or vintage-inspired fabrics, decade
  references (Kapital, Bode, The Real McCoy's, Nigel Cabourn). A long history
  is not Vintage; Classic covers timeless heritage, Vintage covers deliberate
  revival.
- **Bohemian**: free-spirited dressing drawn from folk, craft and travel. Look
  for several of these at the core of the brand: loose, flowing shapes (peasant
  blouses, maxi and prairie dresses, kaftans, tunics); handwork such as
  embroidery, crochet, patchwork, fringe, block printing, tie-dye and natural
  dyes; layered, mixed prints; a 1960s–70s, festival or nomadic spirit. Rustic
  leather and western boots qualify when the brand is known for that look.
  Leave it off when only one ingredient is present: bright or graphic prints
  alone are Maximalist, ruffles and florals alone Romantic, vintage references
  alone Vintage. A heritage of craft or traditional dress is not Bohemian by
  itself either. Tag the brand's style, not its origin: tailored, structured
  or mainstream traditional wear stays Classic. Trend-led fast fashion is
  Bohemian only when boho or festival dressing is what it is known for.
- **Surrealist**: dreamlike wit: trompe-l'œil, body parts and everyday
  objects out of context, absurd proportions, objects turned into clothes
  (Schiaparelli, Loewe under Jonathan Anderson, Jacquemus' oversized and
  miniature pieces, MSCHF). Playful prints alone are Maximalist.

**Contemporary** (brand category) marks the contemporary segment: fashion-led
everyday ready-to-wear sold as accessible designer clothing, priced above the
high street and below designer luxury (Sandro, Maje, Ganni, Theory, Vince,
A.P.C., Reformation, Staud, Animale). Such brands are normally Premium in market
tier. Leave it off runway designer houses and Luxury labels, avant-garde
labels, heritage or workwear specialists, denim-only brands, basics and
high-street chains, and stores. It describes the segment, not a look, so it
sits alongside the brand's aesthetics.

**Origin check (do this for every history task, before searching):**

- Compare the founding place in *all* evidence against `city`/`country`. That
  includes the house's own `notes`, any user-supplied table, and each source.
  "British-origin", "founded in Lancashire" or a foreign founding country in the
  notes counts as evidence.
- If the founding place differs, `origin` is required. Use the most specific
  place sources support (town, else county/region, e.g. `Lancashire`) and add it
  to `cities.ts`. Never drop an origin because no exact town is given.
- A founding country that differs from `country` always means a relocation.
  So does an acquisition by an owner in another country, which often moves the
  brand to the buyer's base. Add a `moved` event (year omitted if unsourced) and
  report it; never conclude "no moves" from sources that simply don't mention one.
- When delegating research, give the agent the house's current notes and base,
  and ask it to report the founding place at the most specific level found,
  flagging any conflict with the existing notes.
- The dev console's research to-do list (`missingOrigins` in `validate.ts`)
  flags notes that say a brand was founded in a known city or US/Canadian state
  other than its base when no `origin` is recorded. Clear those after edits.

Write brand descriptions (`notes` in `houses.ts`) around what the brand is and
what it makes: clothing and accessory ranges, style, silhouettes, signature
pieces, materials and craft. Use concise, concrete language that helps readers
understand the clothes and creative identity. Include history when it explains
that identity. Keep corporate ownership, acquisitions, financing and business
structure secondary; use the dedicated ownership fields and sources for those
facts. Include business context in the description only when it is necessary to
understand the brand or distinguish it from another label. Avoid filling the
description with research-process commentary or lists of unverified business
details; report unresolved questions in the research summary instead.

Separate retail founding, label launch, incorporation, independence and relaunch
dates. Explain material differences in notes instead of silently choosing a date.
**Treat a brand currently on hiatus or paused as inactive: add its Ended year,
even when the hiatus was announced as temporary.** Record the verified year
operations stopped or paused in `closed`, just as for a shutdown; Properties
shows it as "Ended" beside `founded`. Check activity status for every brand
addition or correction. Verify the operational pause year rather than using an
announcement year or final runway presentation by default. Research a missing
pause year; if it remains unconfirmed, omit `closed` and report the gap rather
than inventing a date. If the brand has resumed activity, remove `closed` and
preserve its earlier pauses and relaunches in notes.
Judge market tier across core products and comparable existing brands, not one
expensive item, a collaboration or the owner's other labels. Treat tags as
editorial judgments rather than externally certified facts.

Verify ownership using the brand, owner portfolio, completed acquisition release
or current filing. A proposed purchase, stockist listing, distributor or regional
licence does not prove global ownership. Record regional relationships separately.
Do not invent a parent group for an independent or unverified business.

## 3. Research the people and creative succession

Identify all documented founders and the actual designers behind the brand.
Then check creative directors, artistic directors, head designers, sustained
co-designers and relevant line-specific leaders, including departures and returns.
Research creative roles first. Do not spend time building CEO or executive
histories unless requested; retain existing sourced business-leadership data.

For each relevant person, search their full name plus `biography`, `interview`,
`career`, `appointed`, `left`, and the brand name as needed. Establish:

- Preferred name/spelling and aliases; reuse their existing profile.
- Actual role and scope, including menswear/womenswear, accessories or a line.
- Start/end years, separate stints, and whether a role is demonstrably current.
- Prior and subsequent employment, apprenticeships, design-team roles and their
  own labels. Search existing houses first to find meaningful map connections.

Use official biographies, appointment/departure announcements and first-person
interviews. Reputable fashion reporting and specialist stockist interviews can
fill historical gaps. A founder is not automatically a creative director. Record
an assistant or leather designer as `Other` with the exact `roleDetail`, rather
than promoting them into creative succession. Do not infer dates from graduation,
a first runway show or an unrelated appointment.

Add confirmed employment at existing houses to `career`, even when dates are
unknown. If a connected house is missing, preserve the sourced context in notes;
do not recursively add every related brand unless the user requests expansion.
No one-off collaborations, capsules, endorsements, friendships, stockist
relationships or shared ownership as career entries or designer connections.
Record researched brand collaborations in `src/data/collaborations.ts` instead,
with at least two distinct existing house IDs and the release year. Each release
has its own stable ID, including repeat partnerships.
Do not generate descriptions for new collaborations or show collaboration
descriptions in the interface. Record participants and year; exact collection
names are not needed. The history links to a Google search for the brands and year.
An ongoing partnership requires evidence of a sustained creative role.

## Collaboration-only lookups

When asked only to find a brand's missing collaborations, skip sections 1–3 and
work in this order to keep searches cheap:

1. In one shell call, list the brand's existing records with
   `grep -n -A1 "'<houseId>'" src/data/collaborations.ts` and keep them as the
   "already recorded" list. Entries can span several lines (houses on one line,
   year on the next), so never match only one-line `houses … year` entries.
   In the same call, check `src/data/research-log.ts` for a `collabSearches`
   entry. If one exists with `complete: true`, the crawl in step 2 is
   **incremental**: read pages from page 1 only until you reach articles older
   than its `date` (usually 1–3 pages; pass `--to 3` to the crawl script). Tell
   the user it was searched before, and do a full crawl only if they ask for a
   refresh. If the entry has `complete: false`, resume from its `lastPage`.
   With `noArchive: true`, first check whether a Hypebeast tag exists now;
   if not, repeat only the web searches.
2. Find candidates from several angles. A single search favours recent,
   high-profile releases and misses a brand's early years.
   - **Full archive crawl (default, always do this first):** read every page
     of the brand's Hypebeast archive, `https://hypebeast.com/brands/<slug>`
     until a page returns 404. Do not stop at a fixed page count; established brands run to 50–90 pages, back to ~2007.
     **Crawl with the script, one brand at a time:**
     `node scripts/collab/crawl.mjs https://hypebeast.com/brands/<slug> <scratch>/<slug>.tsv`.
     It waits 4 seconds between pages, saves dates, titles and excerpts, and ends with
     `COMPLETE` or `INCOMPLETE`, the last page and the oldest article. Read all the
     saved rows, not only titles containing "x": many collaborations are worded
     "taps", "joins" or "exclusive". Articles about the same partner in different
     years are separate releases (MADNESS × Teva in 2018 and 2019): record each
     year. Resume a stopped crawl with `--from <page>`.
     Other addresses the script reports:
     - a redirect (some `/brands/` pages go to `/tags/`): crawl the address it names;
     - pages that repeat: crawl `/tags/<slug>`.
     Try alternate slugs too (`goodhood` and `the-goodhood-store`).
     **Empty HTTP 202 responses are a throttle, not missing pages.** The script waits
     and retries once, then stops after two in a row. Wait several minutes and resume
     from that page. If it's still blocked, try the **all-caps tag archive**,
     `/tags/<SLUG IN CAPITALS>` (for example `/tags/STUSSY`), which often serves pages
     the others block. Its page numbers are offset, so match pages by article dates.
     If every address stays blocked, stop, record the gap in the research log (step 6)
     and cover the missing years with the web searches below.
     Use agents only when the script can't reach the site: `web-fetch` agents with
     `model: "haiku"`, one at a time, about 12 pages each, reporting one line per
     collaboration, each page's date range and the last page that existed.
   - **Sub-labels (always):** crawl the tags of the brand's sub-labels and main lines
     as well (BEAMS PLUS, BEAMS T, monkey time), because many of their articles are
     missing from the parent's archive. See "Sub-labels" below for crediting them.
   - Use `model: "sonnet"` agents for history and career fact-checks.
   - **Second list source:** for Japanese brands, also read the Fashion Press
     collab list, `https://www.fashion-press.net/news/brand/<id>/collab` with
     every `?page=N`. Otherwise use the brand's own collab/news page or its
     Wikipedia page.
   - **Small archives (under about 5 pages):** a short Hypebeast archive covers
     only a fraction of the brand's collaborations, so it is not the main source.
     Always read the brand's own collaborations page and run the neutral and
     early-years searches below, even when the crawl is `COMPLETE`. Outdoor,
     footwear and women's-market brands (Teva) are mostly covered outside
     Hypebeast.
   - **Neutral search:** `"<Brand> x" collaboration` and `"x <Brand>"`. Do not
     put guessed partner names in this query; they steer results toward those
     partners.
   - **Early years:** one search such as `<Brand> collaboration <founding
     year>–<founding year + 5>`.
   - **Dataset reverse lookup:** list houses in the brand's city or scene
     (`grep -n "city: '<City>'" src/data/houses.ts`) and search
     `<Brand> <partner A> <partner B> …` for those likely partners. Local
     streetwear peers (for example Los Angeles labels) are the most often missed.
   Batch searches for several brands in the same turn. Use `extended` only when
   `standard` returns little.
3. Check every candidate partner with
   `node scripts/collab/lookup.mjs "Partner A, Partner B"` (it searches ids, names
   and aliases) before researching it further. Drop partners that aren't houses (artists,
   celebrities, shops that only stock brands, non-fashion companies, sports clubs) and list them
   once in the summary. Do not add houses unless asked.
4. A collaboration's release year from search results or reputable coverage is
   enough. Open a page only when sources conflict or the year is missing.
   Never infer a year from an announcement or runway date alone. Articles from
   late November and December often cover January releases: use the release date in
   the Fashion Press listing or the article itself.
5. Add one-line entries, `idPartnerYear: { houses: [...], year },`, before the
   closing `satisfies` line. Give repeat releases in one year distinct IDs (for
   example `Spring2026` and `Fall2026`). No names, notes or sources are needed.
   For archive bulk adds, record one entry per partner per year, plus separate
   entries for three-or-more-brand projects. List candidates one per line (house
   ids, then years) and run `node scripts/collab/add.mjs <file>`, then again with
   `--write`. It skips identical records and holds back REVIEW rows: the same year
   with the same partner recorded under another label of the family, or a record with
   more or fewer of the brands. Check each against its source: drop it if it's the
   same release, correct the old record if that one is wrong or leaves out a brand,
   and add it with `--include-review` only if it's a separate release.
6. Add or update the brand's entry in `collabSearches` in
   `src/data/research-log.ts` (keys in alphabetical order): today's `date`,
   `complete` (whether the crawl reached the archive's last page), and the
   `lastPage` and `oldestYear` the crawl reported. After an incremental crawl,
   update only `date`, keeping the earlier `lastPage` and `oldestYear`.
   **Unfinished crawls** get `complete: false`, `lastPage` and `oldestYear`
   for the furthest page read, and one comment line directly above the
   entry, in this format:
   `// Read to page 87 (Oct 2012). Still empty: 75–80 (2013) and 88+ (end not yet found).`
   Name the URL scheme only when it isn't `/brands/` (`Read /tags/STUSSY/ to
   page 151 (Jul 2009). …`), and append `; web searches only` when you
   covered the gaps with searches instead. When you resume, rewrite that one
   line in place to list only what is still missing; delete it once the crawl
   is complete. Don't record gaps that were filled, untried URLs or other
   history in these comments.
   Edit only the entries for brands you searched. Leave every other entry,
   comment and line order untouched; add a new key at its alphabetical
   position instead of re-sorting or rewriting the file.
   Then run `npm run check && npm test` once after all brands are added.
7. In the summary, say which angles were searched and how far the archive
   crawl reached (last page, oldest year), so gaps are visible. List partners
   that aren't houses once, so the user can ask for them to be added. Never
   describe the list as complete: archive crawls read titles only.

### Batch searches

For several brands, use these instead of reading archives row by row. They keep the
output small and follow the same rules as the steps above:

1. `node scripts/collab/todo.mjs --from 200 --to 250` lists brands without a full search.
2. `node scripts/collab/batch.mjs <scratch>/crawl slug1 slug2 …` crawls them in turn. Run
   it in the background, smallest archives first; it falls back to `/tags/`. A brand whose
   tag page is general news (`air-jordan`) needs its own slug (`jordan-brand`).
3. `node scripts/collab/filter.mjs <houseId> <scratch>/crawl/<slug>.tsv` shows only
   headlines naming a house with no record that year. Read each one: names match
   ordinary words, and pop-ups, customs and stockists still need leaving out. Use
   `--unmatched` to list partners that aren't houses.
   Small archives (about 100 rows) are cheap enough to read in full.
4. Japanese brands: `node scripts/collab/fashion-press.mjs houseId=brandId`
   (`--find <katakana>` gets the id).
5. Record with `add.mjs`, then `node scripts/collab/log.mjs <scratch>/crawl houseId=slug …`.

The filter hides repeat releases with a partner already recorded that year, and misses
spellings that aren't a house's name or alias. Say so in the summary. About 20–30 brands
per session is a good size.

### What counts as a collaboration

Record a product made by, or exclusively for, two or more named brands, including
a store's special-order version ("exclusive", "別注") of another brand's product.
Leave out:

- products a store merely stocks, and pop-ups, exhibitions, editorials or launch
  events without a co-branded product;
- fabric, sole or technology suppliers (GORE-TEX, Vibram), unless the supplier is
  a dataset brand credited as a collaborator;
- a store that only sells another pair's collaboration;
- teasers with no confirmed release.

For group projects, record one entry when the brands made one collection together.
When a host invites several brands to each make a piece with it (T-SHIRTNOW,
anniversary T-shirts), record a separate host × brand pair for each.

A joint label without its own entry (B JIRUSHI YOSHIDA) isn't a brand: record the
participants a source credits, normally Porter and the third brand.

### Sub-labels

- Credit a release to a sub-label only when a headline, listing or the article names
  it. A plain "BEAMS ×" release belongs to the parent.
- Credit a line without its own entry to its nearest parent that has one, and say so
  in the summary.
- When one year has both a parent and a sub-label release with the same partner,
  keep both. Never record a parent and its own label as each other's partners:
  a release by two labels of a family gets one record per label.

### Designer awards

Record awards and honours in the designer's `awards` list in `designers.ts`,
each one an `AwardId` from `src/data/awards.ts` with its year. Never write an
award name as free text: if an award or grade is missing, add an `AwardId` value
and its `awardInfo` entry first (one value per award and grade, grouped by
presenter). When an award was won for a brand in the dataset (CFDA Womenswear
for Calvin Klein), set `house` to its id so Properties can link it. Use `detail`
only for other short context, such as "shared with Miuccia Prada".

- For notable designers, read their Business of Fashion profile
  (`businessoffashion.com/people/<name>/`) for the awards they've won. Its
  pages refuse automated fetches, so open it in a browser or ask the user to
  paste the awards.
- `node scripts/awards/fashiondb.mjs --new` (or `--designer <id>`) lists FashionDB
  awards for matched designers. FashionDB is incomplete, has duplicates and
  errors (Miuccia Prada is credited with a Turner Prize), and often lacks the
  year, so treat it as leads only.
- Confirm each award with the presenter's announcement (CFDA, British Fashion
  Council, ANDAM, LVMH Prize, official gazettes) or reputable reporting. Use the
  ceremony year. Omit an unknown year rather than guessing it.

## 4. Resolve evidence and uncertainty

- Batch independent searches. Open the relevant pages and read the supporting
  passages; search snippets alone are discovery aids for important claims.
- Prefer primary sources; use reputable secondary sources when primary history
  is unavailable. Search in the brand's native language when useful.
- Source URLs are optional internal metadata. Preserve existing research links,
  but new links need not be provided. Keep source links out of the interface and
  task summaries unless explicitly requested; continue verifying the facts.
- Check source dates against event dates. Verify current roles and ownership
  against recent evidence, rather than assuming an old announcement still holds.
- Resolve conflicting dates or spellings with the strongest evidence. Explain
  unresolved differences briefly; do not turn uncertainty into a precise fact.
- Omit unknown years. `end: null` means confirmed current; omitted `end` means
  unknown. Use `approximate: true` only for an evidence-based estimated year,
  never to disguise a guess. Leave unsupported optional fields empty/omitted.

Stop searching when the requested fields and material creative connections have
adequate support. Follow up on specific gaps or contradictions, not arbitrary
source counts or exhaustive executive biographies. Summarize remaining unknowns.

## 5. Implement and verify an addition

1. Add/update the house in `src/data/houses.ts` using the existing enums and
   stable camelCase ID. Add useful search aliases; keep canonical spelling.
2. Add/reuse people in `src/data/designers.ts`. House `founders` must reference
   profile IDs with `as const`; career facts live only in the person's profile.
   Use corporate-founder fields for organizations. Never duplicate succession
   lists or derived moves on the house.
3. Add a sourced current owner in `groups.ts` only when necessary. Add missing
   city coordinates in `cities.ts` and state/province metadata for US/Canadian
   cities. Regional names belong only in the expanded right-hand city menus.
4. Look up the brand's official website and Instagram for every brand you
   research. Record the website as a full URL and Instagram as the bare handle,
   only once verified as the brand's own (not a retailer, fan or reseller page).
   Every house keeps both fields: set `website` and `instagram` to `''` when the
   brand has none or it can't be verified. Instagram follower counts, when recorded,
   go in `src/data/instagram-followers.ts` as `{ followers, date }` (whole number,
   `approximate: true` when the profile only shows a rounded figure like "1.2M"),
   never on the house. Remove the entry if the handle is cleared, and refresh it if
   the handle changes. Set `logo` to `''` when unknown; do
   not invent asset paths or overwrite user-provided logos. To find and add a
   logo, follow [docs/logos.md](logos.md).
5. Review the resulting diff for duplicate people, unsupported dates, accidental
   collaboration links and unrelated changes. Run `npm run check && npm test`.
   Update any affected existing membership expectations. For data-only edits,
   existing validation is usually sufficient; add tests for new behavior only.
6. Report the brands/creative links added, any unresolved facts, and check results.
   Do not claim a complete history when evidence is partial.
