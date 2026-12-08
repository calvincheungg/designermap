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

export enum Aesthetic {
  Minimalist = 'Minimalist',
  Maximalist = 'Maximalist',
  AvantGarde = 'Avant-garde',
  Experimental = 'Experimental',
  Deconstructed = 'Deconstructed',
  Architectural = 'Architectural',
  Romantic = 'Romantic',
  Gothic = 'Gothic',
  Punk = 'Punk',
  Grunge = 'Grunge',
  Preppy = 'Preppy',
  Classic = 'Classic',
  Utilitarian = 'Utilitarian',
  Military = 'Military',
  Technical = 'Technical',
  Futuristic = 'Futuristic',
  Tailored = 'Tailored',
  Vintage = 'Vintage',
  Bohemian = 'Bohemian',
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

/** Tuple lengths also enforce the editorial limits while editing houses.ts. */
type OneToThree<T> = readonly [T] | readonly [T, T] | readonly [T, T, T];
type OneToFour<T> = OneToThree<T> | readonly [T, T, T, T];

export interface HouseTags {
  readonly marketPositioning: MarketPositioning;
  readonly brandCategory: readonly [BrandCategory, ...BrandCategory[]];
  readonly aesthetic: OneToThree<Aesthetic>;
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
}

/** The filter groups, in the order the interface lists them. */
export type FilterGroup = Exclude<keyof HouseFilters, 'matchAll'>;
/** Groups where a house can carry several values, so "all of" means something. */
export type MultiTagGroup = Exclude<FilterGroup, 'marketPositioning'>;
export const FILTER_GROUPS = ['marketPositioning', 'brandCategory', 'aesthetic', 'collections', 'product'] as const satisfies readonly FilterGroup[];
export const MULTI_TAG_GROUPS = ['brandCategory', 'aesthetic', 'collections', 'product'] as const satisfies readonly MultiTagGroup[];
export const isMultiTagGroup = (group: FilterGroup): group is MultiTagGroup => group !== 'marketPositioning';

const tagValues = (tags: HouseTags, group: FilterGroup): readonly string[] =>
  group === 'marketPositioning' ? [tags.marketPositioning] : tags[group];
/** "All of" for a group with several values checked; otherwise "any of". */
export const matchesAll = (filters: HouseFilters, group: FilterGroup) => isMultiTagGroup(group) && !!filters.matchAll?.includes(group);
/** Number of checked values across every group. */
export const filterCount = (filters: HouseFilters) => FILTER_GROUPS.reduce((sum, group) => sum + (filters[group]?.length ?? 0), 0);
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
