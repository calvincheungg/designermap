/** Import these enums when editing a house to get autocomplete and typo checks. */
export enum MarketPositioning {
  /** Highest market tier; an editorial assessment of pricing and exclusivity. */
  HighLuxury = 'High Luxury',
  Luxury = 'Luxury',
  Premium = 'Premium',
  MidMarket = 'Mid-market',
  Budget = 'Budget',
}

export enum BrandCategory {
  DesignerFashion = 'Designer Fashion',
  /** The contemporary segment: fashion-led everyday ready-to-wear priced between the high street and designer luxury (Sandro, Ganni, Theory). Usually Premium. */
  Contemporary = 'Contemporary',
  Casualwear = 'Casualwear',
  AvantGarde = 'Avant-garde',
  Streetwear = 'Streetwear',
  Sportswear = 'Sportswear',
  Outdoor = 'Outdoor',
  Workwear = 'Workwear',
  Heritage = 'Heritage',
  Tailoring = 'Tailoring',
  FastFashion = 'Fast Fashion',
  /** Describes creative identity, not legal ownership or investor independence. */
  DesignerLed = 'Designer-Led',
  Footwear = 'Footwear',
  Accessories = 'Accessories',
  /** Also a retail store stocking other brands (for example, sneakers and outside labels). */
  Retailer = 'Retailer',
}

/**
 * A house's lasting overall look, not one collection, trend or collaboration. Tag every
 * aesthetic that is a real core of the brand, and no weak extras. Requirements and
 * neighbouring-tag distinctions: "Aesthetics" in docs/brand-research.md.
 */
export enum Aesthetic {
  /** Pared-back clothes defined by restraint: clean lines, quiet or neutral colour, little or no visible branding or ornament. */
  Minimalist = 'Minimalist',
  /** More is more: bold colour, clashing or all-over prints, heavy ornament, logos and layering as the signature. */
  Maximalist = 'Maximalist',
  /** Conceptual design that challenges what clothing is or how the body is shaped, shown as runway ideas more than wardrobe staples. */
  AvantGarde = 'Avant-garde',
  /** Unconventional materials, techniques, cuts or processes, explored season after season without rejecting wearability. */
  Experimental = 'Experimental',
  /** Visibly taken apart and rebuilt: exposed seams, raw edges, linings and construction shown, reworked or spliced garments. */
  Deconstructed = 'Deconstructed',
  /** Sculpted, structural volume: geometric shapes, engineered pleats, rigid fabrics that stand away from the body. */
  Architectural = 'Architectural',
  /** Soft and feminine: florals, lace, ruffles, bows, tulle, pastels and fluid draped dresses. */
  Romantic = 'Romantic',
  /** Dark and dramatic: predominantly black, Victorian or religious references, corsetry, lace, leather, occult or macabre motifs. */
  Gothic = 'Gothic',
  /** Rebellious subculture dress: tartan, safety pins, studs, bondage straps, slogans, DIY distressing. */
  Punk = 'Punk',
  /** Undone 1990s anti-fashion: worn and faded fabrics, oversized flannel, holes, layering, a deliberately unkempt look. */
  Grunge = 'Grunge',
  /** Ivy League and country-club dressing: button-downs, polos, chinos, blazers, cable knits, rugby stripes, varsity details. */
  Preppy = 'Preppy',
  /** Timeless, traditional wardrobe pieces made to last rather than to follow trends; refined staples and heritage codes. */
  Classic = 'Classic',
  /** Function-first workwear and everyday utility: sturdy fabrics, pockets, practical cuts, chore coats, cargos and boots. */
  Utilitarian = 'Utilitarian',
  /** Drawn from uniforms and military surplus: field jackets, flight jackets, camouflage, olive drab, insignia, combat details. */
  Military = 'Military',
  /** Performance engineering as the look: technical fabrics, membranes, taped seams, modular or weatherproof gear. */
  Technical = 'Technical',
  /** Space-age or sci-fi visions: metallics, plastics, chrome, synthetic or tech-driven shapes and a forward-looking silhouette. */
  Futuristic = 'Futuristic',
  /** Cut and fit as the core: suiting, sharp shoulders, precise shirting and coats from tailoring traditions. */
  Tailored = 'Tailored',
  /** Revives past decades: archival reproductions, retro silhouettes, deadstock or vintage-inspired fabrics and graphics. */
  Vintage = 'Vintage',
  /**
   * Free-spirited dressing drawn from folk, craft and travel: loose, flowing shapes (peasant
   * blouses, maxi dresses, kaftans, tunics), handwork such as embroidery, crochet, patchwork,
   * fringe, block printing and natural dyes, and layered prints, often with a 1960s–70s spirit.
   * Only when it is a lasting core of the brand's look.
   */
  Bohemian = 'Bohemian',
  /** Dreamlike and absurd: trompe-l'œil, body parts and everyday objects out of context, witty, unreal proportions. */
  Surrealist = 'Surrealist',
}

/** Collection coverage is independent of the house's primary product specialties. */
export enum CollectionTag {
  Menswear = 'Menswear',
  Womenswear = 'Womenswear',
  /** Haute couture or made-to-measure atelier collections, current or historical. */
  Couture = 'Couture',
}

export enum ProductTag {
  ReadyToWear = 'Ready-to-wear',
  Bridal = 'bridal',
  Swimwear = 'swimwear',
  Footwear = 'footwear',
  Denim = 'denim',
  Knitwear = 'knitwear',
  Outerwear = 'outerwear',
  Accessories = 'accessories',
  Leather = 'leather',
  Bags = 'bags',
  Jewelry = 'jewelry',
  Watches = 'watches',
  Eyewear = 'eyewear',
  Luggage = 'luggage',
  Textiles = 'textiles',
}

export const brandCategories = Object.values(BrandCategory);
export const marketPositionings = Object.values(MarketPositioning);
export const aesthetics = Object.values(Aesthetic);
export const productTags = Object.values(ProductTag);
export const collectionTags = Object.values(CollectionTag);

/** Tuple lengths also enforce the editorial limits while editing houses.ts (aesthetics have no maximum). */
type OneToThree<T> = readonly [T] | readonly [T, T] | readonly [T, T, T];
type OneToFour<T> = OneToThree<T> | readonly [T, T, T, T];

export interface HouseTags {
  readonly marketPositioning: MarketPositioning;
  readonly brandCategory: readonly [BrandCategory, ...BrandCategory[]];
  /** At least one; as many as are a real core of the brand's look. */
  readonly aesthetic: readonly [Aesthetic, ...Aesthetic[]];
  /** Unisex ranges can be represented in both collections; Couture is added for houses with a couture line. */
  readonly collections: OneToThree<CollectionTag>;
  /** Empty only for couture-only houses (Couture is a collection, not a product). */
  readonly product: readonly [] | OneToFour<ProductTag>;
}

export interface HouseFilters {
  marketPositioning?: readonly MarketPositioning[];
  brandCategory?: readonly BrandCategory[];
  aesthetic?: readonly Aesthetic[];
  collections?: readonly CollectionTag[];
  product?: readonly ProductTag[];
  /** Groups that need every checked value instead of any one of them (a house has one market position, so it's never listed). */
  matchAll?: readonly MultiTagGroup[];
  /** A brand set's id (ui/brand-sets.ts): only its brands. Applied by App, since a set lists houses rather than tags. */
  set?: string;
}

/** The filter groups, in the order the interface lists them. */
export type FilterGroup = Exclude<keyof HouseFilters, 'matchAll' | 'set'>;
/** Groups where a house can carry several values, so "all of" means something. */
export type MultiTagGroup = Exclude<FilterGroup, 'marketPositioning'>;
export const FILTER_GROUPS = ['marketPositioning', 'brandCategory', 'aesthetic', 'collections', 'product'] as const satisfies readonly FilterGroup[];
export const MULTI_TAG_GROUPS = ['brandCategory', 'aesthetic', 'collections', 'product'] as const satisfies readonly MultiTagGroup[];
export const isMultiTagGroup = (group: FilterGroup): group is MultiTagGroup => group !== 'marketPositioning';

const tagValues = (tags: HouseTags, group: FilterGroup): readonly string[] =>
  group === 'marketPositioning' ? [tags.marketPositioning] : tags[group];
/** "All of" for a group with several values checked; otherwise "any of". */
export const matchesAll = (filters: HouseFilters, group: FilterGroup) => isMultiTagGroup(group) && !!filters.matchAll?.includes(group);
/** Number of checked tag values across every group. */
export const tagFilterCount = (filters: HouseFilters) => FILTER_GROUPS.reduce((sum, group) => sum + (filters[group]?.length ?? 0), 0);
/** Checked tag values, plus one for a brand set. */
export const filterCount = (filters: HouseFilters) => tagFilterCount(filters) + (filters.set ? 1 : 0);
export const hasHouseFilters = (filters: HouseFilters) => filterCount(filters) > 0;

function matchesGroup(tags: HouseTags, group: FilterGroup, selected: readonly string[] | undefined, all: boolean) {
  if (!selected?.length) return true;
  const values = tagValues(tags, group);
  return all ? selected.every((v) => values.includes(v)) : selected.some((v) => values.includes(v));
}

/** Any of the checked values within a group (or all, for groups in `matchAll`), and every group; an empty group matches all houses. */
export function matchesHouseFilters(tags: HouseTags, filters: HouseFilters): boolean {
  return FILTER_GROUPS.every((group) => matchesGroup(tags, group, filters[group], matchesAll(filters, group)));
}

/**
 * How many of `list` each option of `group` would show. For an "any of" group
 * it is the brands with that tag that pass the other groups (what the option
 * adds); for an "all of" group, the brands left once that tag is also required.
 */
export function filterOptionCounts(list: readonly { tags: HouseTags }[], filters: HouseFilters, group: FilterGroup): Map<string, number> {
  const all = matchesAll(filters, group);
  const others = list.filter(({ tags }) => FILTER_GROUPS.every((other) => other === group || matchesGroup(tags, other, filters[other], matchesAll(filters, other))));
  const counts = new Map<string, number>();
  for (const { tags } of others) {
    if (all && !matchesGroup(tags, group, filters[group], true)) continue;
    for (const value of tagValues(tags, group)) counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return counts;
}
