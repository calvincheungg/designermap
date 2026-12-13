// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { getHouse } from '../data';
import { defaultBrandSets } from '../data/brand-sets';
import { brandSetNameTaken, defaultSetsChanged, deleteBrandSet, getBrandSet, reloadBrandSets, restoreDefaultSets, saveBrandSet, setBrandInSet } from './brand-sets';
import { readSharedView, sharedViewHash } from './share-link';

afterEach(() => {
  localStorage.clear();
  reloadBrandSets();
});

describe('built-in brand sets', () => {
  it('list existing brands, each once, under distinct names', () => {
    const names = Object.values(defaultBrandSets).map((set) => set.name.toLowerCase());
    expect(new Set(names).size).toBe(names.length);
    for (const [id, set] of Object.entries(defaultBrandSets)) {
      expect(new Set(set.houses).size, id).toBe(set.houses.length);
      for (const house of set.houses) expect(getHouse(house), `${id}: ${house}`).toBeDefined();
    }
  });

  it('include the Archive and Gorpcore examples', () => {
    expect(getBrandSet('archive')?.houses).toEqual(expect.arrayContaining(['numberNine', 'helmutLang', 'yohjiYamamoto', 'rafSimonsLabel']));
    expect(getBrandSet('gorpcore')?.houses).toEqual(expect.arrayContaining(['arcteryx', 'salomon', 'acronym']));
  });
});

describe('brand set store', () => {
  it('creates, edits and deletes the user\'s own sets', () => {
    const id = saveBrandSet({ name: '  Tailoring ', houses: ['zegna', 'zegna', 'notABrand'] });
    expect(getBrandSet(id)).toEqual({ id, name: 'Tailoring', houses: ['zegna'], builtIn: false });
    expect(brandSetNameTaken('tailoring')).toBe(true);
    expect(brandSetNameTaken('tailoring', id)).toBe(false);
    setBrandInSet(id, 'brioni', true);
    expect(getBrandSet(id)?.houses).toEqual(['zegna', 'brioni']);
    setBrandInSet(id, 'zegna', false);
    expect(getBrandSet(id)?.houses).toEqual(['brioni']);
    deleteBrandSet(id);
    expect(getBrandSet(id)).toBeUndefined();
  });

  it('keeps changes to built-in sets until Restore Default Sets', () => {
    expect(defaultSetsChanged()).toBe(false);
    setBrandInSet('archive', 'dior', true);
    deleteBrandSet('gorpcore');
    expect(getBrandSet('archive')?.houses).toContain('dior');
    expect(getBrandSet('gorpcore')).toBeUndefined();
    expect(defaultSetsChanged()).toBe(true);
    restoreDefaultSets();
    expect(getBrandSet('archive')?.houses).not.toContain('dior');
    expect(getBrandSet('gorpcore')?.builtIn).toBe(true);
    expect(defaultSetsChanged()).toBe(false);
  });

  it('shares an applied set in the link, dropping unknown ones', () => {
    const hash = sharedViewHash({ selection: null, filters: { set: 'archive' } }, 2026);
    expect(hash).toBe('#set=archive');
    expect(readSharedView(hash, 1800, 2026).filters).toEqual({ set: 'archive' });
    expect(readSharedView('#set=nope', 1800, 2026).filters).toEqual({});
  });
});
