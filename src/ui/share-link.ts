import { aesthetics, brandCategories, collectionTags, getDesigner, getGroup, getHouse, marketPositionings, productTags, type HouseFilters } from '../data';
import { FILTER_GROUPS, MULTI_TAG_GROUPS, type FilterGroup, type MultiTagGroup } from '../data/tags';
import { getBrandSet } from './brand-sets';
import type { Selection } from './panel';

/**
 * Shareable view state in the URL hash: `#brand=dior&year=2010&marketPositioning=Luxury,Premium`;
 * `match=aesthetic,product` lists the groups that need every checked value; `set=archive` applies a brand set
 * (the user's own sets only open in their browser).
 * Unknown ids, tag values and out-of-range years are dropped when reading, so
 * an old or hand-edited link still opens.
 */
export interface SharedView { selection: Selection; year?: number; filters: HouseFilters }

const SELECTION_KEYS = { house: 'brand', designer: 'designer', group: 'group' } as const;
const FILTER_VALUES: { [K in FilterGroup]: readonly string[] } = {
  marketPositioning: marketPositionings, brandCategory: brandCategories, aesthetic: aesthetics,
  collections: collectionTags, product: productTags,
};
const FILTER_KEYS = FILTER_GROUPS;

export function readSharedView(hash: string, minYear: number, maxYear: number): SharedView {
  const params = new URLSearchParams(hash.replace(/^#/, ''));
  let selection: Selection = null;
  const brand = params.get('brand'), designer = params.get('designer'), group = params.get('group');
  if (brand && getHouse(brand)) selection = { kind: 'house', id: brand };
  else if (designer && getDesigner(designer)) selection = { kind: 'designer', id: designer };
  else if (group && getGroup(group)) selection = { kind: 'group', id: getGroup(group)!.id };
  const yearValue = Number(params.get('year'));
  const year = params.has('year') && Number.isInteger(yearValue) ? Math.min(maxYear, Math.max(minYear, yearValue)) : undefined;
  const filters: Record<string, readonly string[] | string> = {};
  // Couture moved from Primary Products and Brand Type to Collections; old links and saved searches keep working.
  for (const [key, old] of [['product', 'couture'], ['brandCategory', 'Couture']] as const) {
    const values = (params.get(key) ?? '').split(',');
    if (!values.includes(old)) continue;
    params.set(key, values.filter((value) => value !== old).join(','));
    const collections = (params.get('collections') ?? '').split(',').filter(Boolean);
    if (!collections.includes('Couture')) params.set('collections', [...collections, 'Couture'].join(','));
  }
  for (const key of FILTER_KEYS) {
    const values = (params.get(key) ?? '').split(',').filter((value) => FILTER_VALUES[key].includes(value));
    if (values.length) filters[key] = values;
  }
  const matchAll = (params.get('match') ?? '').split(',').filter((group): group is MultiTagGroup => MULTI_TAG_GROUPS.some((g) => g === group) && !!filters[group]);
  if (matchAll.length) filters.matchAll = [...new Set(matchAll)];
  const set = params.get('set');
  if (set && getBrandSet(set)) filters.set = set;
  return { selection, year, filters: filters as HouseFilters };
}

/** The hash for a view; empty for the default view (nothing selected, all years, no filters). */
export function sharedViewHash({ selection, year, filters }: SharedView, maxYear: number): string {
  const params = new URLSearchParams();
  if (selection) params.set(SELECTION_KEYS[selection.kind], selection.id);
  if (year !== undefined && year < maxYear) params.set('year', String(year));
  for (const key of FILTER_KEYS) if (filters[key]?.length) params.set(key, filters[key]!.join(','));
  const matchAll = filters.matchAll?.filter((group) => filters[group]?.length);
  if (matchAll?.length) params.set('match', matchAll.join(','));
  if (filters.set) params.set('set', filters.set);
  const query = params.toString();
  return query ? `#${query.replace(/%2C/g, ',')}` : '';
}
