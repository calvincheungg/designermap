import { describe, expect, it } from 'vitest';
import { houses } from './houses';
import { Aesthetic, BrandCategory, CollectionTag, MarketPositioning, ProductTag, brandCategories, marketPositionings, productTags, matchesHouseFilters, filterOptionCounts, type HouseTags } from './tags';

// Use a brand with a distinctive primary product so broad catalogue tags cannot
// accidentally bring it back into unrelated results.
/** Both Menswear and Womenswear, with or without Couture. */
const isUnisex = (tags: HouseTags) => tags.collections.includes(CollectionTag.Menswear) && tags.collections.includes(CollectionTag.Womenswear);

describe('house tag filters', () => {
  it('filters High Luxury separately from Luxury and allows selecting both', () => {
    const highLuxury = { marketPositioning: [MarketPositioning.HighLuxury] };
    const luxury = { marketPositioning: [MarketPositioning.Luxury] };
    const both = { marketPositioning: [MarketPositioning.HighLuxury, MarketPositioning.Luxury] };
    for (const house of [houses.dior, houses.chanel, houses.hermes, houses.theRow, houses.loroPiana]) {
      expect(matchesHouseFilters(house.tags, highLuxury), house.name).toBe(true);
      expect(matchesHouseFilters(house.tags, luxury), house.name).toBe(false);
      expect(matchesHouseFilters(house.tags, both), house.name).toBe(true);
    }
    for (const house of [houses.lemaire, houses.acneStudios, houses.jilSander]) {
      expect(matchesHouseFilters(house.tags, highLuxury), house.name).toBe(false);
      expect(matchesHouseFilters(house.tags, luxury), house.name).toBe(true);
      expect(matchesHouseFilters(house.tags, both), house.name).toBe(true);
    }
    expect(matchesHouseFilters(houses.tedBaker.tags, both)).toBe(false);
    expect(matchesHouseFilters(houses.dior.tags, {
      ...highLuxury, collections: [CollectionTag.Couture],
    })).toBe(true);
    expect(matchesHouseFilters(houses.dior.tags, {
      ...highLuxury, brandCategory: [BrandCategory.Outdoor],
    })).toBe(false);
    expect(brandCategories).not.toContain('High Luxury');
  });

  it('matches all houses when filters are empty', () => {
    for (const house of Object.values(houses)) {
      expect(matchesHouseFilters(house.tags, {})).toBe(true);
    }
  });

  it('filters collection coverage independently from primary products', () => {
    expect(matchesHouseFilters(houses.chanel.tags, { collections: [CollectionTag.Menswear] })).toBe(false);
    expect(matchesHouseFilters(houses.chanel.tags, {
      collections: [CollectionTag.Menswear, CollectionTag.Womenswear],
      product: [ProductTag.Bags],
    })).toBe(true);
    expect(matchesHouseFilters(houses.brioni.tags, {
      collections: [CollectionTag.Menswear], product: [ProductTag.ReadyToWear],
    })).toBe(true);
    expect(matchesHouseFilters(houses.brioni.tags, { collections: [CollectionTag.Womenswear] })).toBe(false);
    expect(matchesHouseFilters(houses.dior.tags, { collections: [CollectionTag.Menswear] })).toBe(true);
    expect(matchesHouseFilters(houses.dior.tags, { collections: [CollectionTag.Womenswear] })).toBe(true);
    expect(matchesHouseFilters(houses.chanel.tags, {
      collections: [], product: [ProductTag.Footwear],
    })).toBe(false);
    expect(productTags).not.toContain('menswear');
    expect(productTags).not.toContain('womenswear');
  });

  it('records couture as a collection, current or historical', () => {
    expect(productTags).not.toContain('couture');
    expect(brandCategories).not.toContain('Couture');
    for (const house of [houses.dior, houses.chanel, houses.balenciaga, houses.saintLaurent, houses.irisVanHerpen]) {
      expect(matchesHouseFilters(house.tags, { collections: [CollectionTag.Couture] }), house.name).toBe(true);
    }
    expect(matchesHouseFilters(houses.brioni.tags, { collections: [CollectionTag.Couture] })).toBe(false);
    for (const house of Object.values(houses)) {
      expect(house.tags.collections.some((tag) => tag !== CollectionTag.Couture), house.name).toBe(true);
    }
  });

  it('finds specialist brands by their defining products', () => {
    for (const [tags, product] of [
      [houses.rimowa.tags, ProductTag.Luggage],
      [houses.venedaCarter.tags, ProductTag.Jewelry],
      [houses.oakley.tags, ProductTag.Eyewear],
      [houses.gShock.tags, ProductTag.Watches],
      [houses.telfar.tags, ProductTag.Bags],
    ] as const) {
      expect(matchesHouseFilters(tags, { product: [product] })).toBe(true);
      expect(matchesHouseFilters(tags, { product: [ProductTag.Denim] })).toBe(false);
    }
    expect(matchesHouseFilters(houses.telfar.tags, { product: [ProductTag.Leather] })).toBe(false);
    expect(brandCategories).toContain('Designer-Led');
    expect(brandCategories).not.toContain('Independent Designer');
  });

  it('matches primary products and combines groups with AND', () => {
    const tags = houses.missoni.tags;
    expect(matchesHouseFilters(tags, { product: [ProductTag.Knitwear] })).toBe(true);
    expect(matchesHouseFilters(tags, {
      marketPositioning: [MarketPositioning.Luxury],
      aesthetic: [Aesthetic.Maximalist],
      product: [ProductTag.Knitwear],
    })).toBe(true);
    expect(matchesHouseFilters(tags, {
      brandCategory: [BrandCategory.Outdoor],
      product: [ProductTag.Knitwear],
    })).toBe(false);
    expect(matchesHouseFilters(tags, { product: [ProductTag.Footwear] })).toBe(false);
  });

  it('allows removing one group while keeping the other filters', () => {
    const tags = houses.missoni.tags;
    expect(matchesHouseFilters(tags, {
      aesthetic: [Aesthetic.Minimalist], product: [ProductTag.Knitwear],
    })).toBe(false);
    expect(matchesHouseFilters(tags, {
      aesthetic: undefined, product: [ProductTag.Knitwear],
    })).toBe(true);
  });

  it('keeps market positioning independent of brand identity', () => {
    expect(marketPositionings).toEqual(['High Luxury', 'Luxury', 'Premium', 'Mid-market', 'Budget']);
    expect(brandCategories).not.toContain('Luxury');
    expect(brandCategories).not.toContain('Contemporary');
    const tags = houses.palmAngels.tags;
    expect(matchesHouseFilters(tags, {
      marketPositioning: [MarketPositioning.Luxury],
      brandCategory: [BrandCategory.Streetwear],
    })).toBe(true);
    expect(matchesHouseFilters(tags, {
      marketPositioning: [MarketPositioning.Budget],
      brandCategory: [BrandCategory.Streetwear],
    })).toBe(false);
    expect(matchesHouseFilters(tags, {
      marketPositioning: undefined,
      brandCategory: [BrandCategory.Streetwear],
    })).toBe(true);
  });

  it('matches any selection within a group and all selected groups', () => {
    const tags = houses.missoni.tags;
    expect(matchesHouseFilters(tags, {
      marketPositioning: [MarketPositioning.Premium, MarketPositioning.Luxury],
      aesthetic: [Aesthetic.Minimalist, Aesthetic.Maximalist],
      product: [ProductTag.Footwear, ProductTag.Knitwear],
    })).toBe(true);
    expect(matchesHouseFilters(tags, {
      marketPositioning: [MarketPositioning.Premium, MarketPositioning.MidMarket],
      product: [ProductTag.Knitwear, ProductTag.ReadyToWear],
    })).toBe(false);
    expect(matchesHouseFilters(tags, {
      product: [ProductTag.Footwear, ProductTag.Denim],
    })).toBe(false);
  });

  it('treats cleared arrays as unrestricted without removing other groups', () => {
    const tags = houses.missoni.tags;
    expect(matchesHouseFilters(tags, {
      marketPositioning: [], brandCategory: [], aesthetic: [], product: [],
    })).toBe(true);
    expect(matchesHouseFilters(tags, {
      aesthetic: [], product: [ProductTag.Footwear],
    })).toBe(false);
  });

  it('matches every checked value in an "all of" group, and any one otherwise', () => {
    const both = { collections: [CollectionTag.Menswear, CollectionTag.Womenswear] };
    const list = Object.values(houses);
    const unisex = list.filter((house) => isUnisex(house.tags));
    expect(unisex.length).toBeGreaterThan(0);
    expect(list.filter((house) => matchesHouseFilters(house.tags, { ...both, matchAll: ['collections'] }))).toEqual(unisex);
    expect(list.filter((house) => matchesHouseFilters(house.tags, both))).toHaveLength(list.length);
  });

  it('counts each option against the other groups, or the whole group when it needs all values', () => {
    const list = Object.values(houses);
    const luxury = { marketPositioning: [MarketPositioning.Luxury] };
    const counts = filterOptionCounts(list, luxury, 'product');
    for (const product of productTags) {
      expect(counts.get(product) ?? 0, product).toBe(list.filter((house) => house.tags.marketPositioning === MarketPositioning.Luxury && (house.tags.product as readonly string[]).includes(product)).length);
    }
    // Its own group is ignored for "any of", so checked market options still show their totals.
    const market = filterOptionCounts(list, luxury, 'marketPositioning');
    expect(market.get(MarketPositioning.Premium)).toBe(list.filter((house) => house.tags.marketPositioning === MarketPositioning.Premium).length);
    const menswear = { collections: [CollectionTag.Menswear], matchAll: ['collections'] as const };
    const all = filterOptionCounts(list, menswear, 'collections');
    expect(all.get(CollectionTag.Womenswear)).toBe(list.filter((house) => isUnisex(house.tags)).length);
  });
});
