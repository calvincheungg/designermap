import { describe, expect, it } from 'vitest';
import { Aesthetic, MarketPositioning } from '../data';
import { readSharedView, sharedViewHash } from './share-link';

describe('share links', () => {
  it('round-trips the selection, year and filters', () => {
    const view = { selection: { kind: 'house' as const, id: 'dior' }, year: 1990, filters: { marketPositioning: [MarketPositioning.HighLuxury, MarketPositioning.Luxury] } };
    const hash = sharedViewHash(view, 2026);
    expect(hash).toBe('#brand=dior&year=1990&marketPositioning=High+Luxury,Luxury');
    expect(readSharedView(hash, 1800, 2026)).toEqual(view);
  });

  it('leaves the default view without a hash and drops unknown or out-of-range values', () => {
    expect(sharedViewHash({ selection: null, year: 2026, filters: {} }, 2026)).toBe('');
    expect(readSharedView('#brand=notABrand&year=3000&aesthetic=Nope', 1800, 2026)).toEqual({ selection: null, year: 2026, filters: {} });
    expect(readSharedView('#designer=karlLagerfeld', 1800, 2026).selection).toEqual({ kind: 'designer', id: 'karlLagerfeld' });
  });

  it('reads the old couture product and brand-type filters as the Couture collection', () => {
    expect(readSharedView('#product=couture,bags&collections=Womenswear', 1800, 2026).filters)
      .toEqual({ product: ['bags'], collections: ['Womenswear', 'Couture'] });
    expect(readSharedView('#product=couture&match=product', 1800, 2026).filters).toEqual({ collections: ['Couture'] });
    expect(readSharedView('#brandCategory=Couture,Streetwear&product=couture', 1800, 2026).filters)
      .toEqual({ brandCategory: ['Streetwear'], collections: ['Couture'] });
  });

  it('keeps "all of" groups that have checked values and drops the rest', () => {
    const filters = { aesthetic: [Aesthetic.Minimalist, Aesthetic.Tailored], matchAll: ['aesthetic' as const] };
    const hash = sharedViewHash({ selection: null, filters }, 2026);
    expect(hash).toContain('&match=aesthetic');
    expect(readSharedView(hash, 1800, 2026).filters).toEqual(filters);
    expect(readSharedView('#match=aesthetic,product,marketPositioning,nope', 1800, 2026).filters).toEqual({});
  });
});

