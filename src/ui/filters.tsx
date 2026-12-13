import { useLayoutEffect, useRef } from 'react';
import { aesthetics, brandCategories, collectionTags, filterCount, marketPositionings, matchesAll, productTags, type FilterGroup, type HouseFilters, type MultiTagGroup } from '../data/tags';
import { getBrandSet, useBrandSets } from './brand-sets';
import { tagLabel } from './labels';

export type { FilterGroup } from '../data/tags';
export const filterFields = [
  ['marketPositioning', 'Market', marketPositionings],
  ['brandCategory', 'Category', brandCategories],
  ['aesthetic', 'Aesthetic', aesthetics],
  ['collections', 'Collections', collectionTags],
  ['product', 'Product', productTags],
] as const satisfies readonly (readonly [FilterGroup, string, readonly string[]])[];

/** Validate values against the group's enum before updating the typed filter state. */
export function setFilterValue(filters: HouseFilters, group: FilterGroup, value: string, selected: boolean): HouseFilters {
  const field = filterFields.find(([key]) => key === group);
  if (!field || !field[2].some((option) => option === value)) return filters;
  const current: readonly string[] = filters[group] ?? [];
  if (current.includes(value) === selected) return filters;
  const next = selected ? [...new Set([...current, value])] : current.filter((item) => item !== value);
  return { ...filters, [group]: next };
}

/** Switch a group between "any of" and "all of" its checked values. */
export function setMatchAll(filters: HouseFilters, group: MultiTagGroup, all: boolean): HouseFilters {
  if (matchesAll(filters, group) === all) return filters;
  const rest = (filters.matchAll ?? []).filter((other) => other !== group);
  const matchAll = all ? [...rest, group] : rest;
  const { matchAll: _, ...plain } = filters;
  return matchAll.length ? { ...plain, matchAll } : plain;
}

/** Toolbar strip listing the brand set and active filters as removable chips; hidden when none are set. Clicking the count opens Find Brands. */
export function ActiveFilters({ value, onChange, count, total, onEdit }: {
  value: HouseFilters; onChange: (filters: HouseFilters) => void; count: number; total: number; onEdit?: () => void;
}) {
  const list = useRef<HTMLDivElement>(null);
  const restoreFocus = useRef(false);
  useBrandSets();
  const set = getBrandSet(value.set);
  const selected = filterCount(value);
  useLayoutEffect(() => {
    if (!restoreFocus.current) return;
    restoreFocus.current = false;
    (list.current?.querySelector<HTMLButtonElement>('button') ?? document.getElementById('graph'))?.focus();
  }, [value]);
  if (!selected) return null;
  const countText = `${count} of ${total} brands`;
  return <div className="active-filters" role="group" aria-label="Selected Filters">
    <span id="filter-count" role="status" aria-live="polite">{onEdit
      ? <button type="button" className="filter-count-button" title="Change filters (F3)" onClick={onEdit}>{countText}</button> : countText}</span>
    <div id="selected-filters" className="selected-filter-list" ref={list}>
      {set && <button type="button" className="filter-chip" aria-label={`Remove the ${set.name} set`} onClick={() => {
        restoreFocus.current = true;
        const { set: _, ...rest } = value;
        onChange(rest);
      }}>Set: {set.name} ×</button>}
      {filterFields.flatMap(([group, label, options]) => options.filter((option) => value[group]?.some((item) => item === option)).map((option) =>
        <button type="button" key={`${group}:${option}`} className="filter-chip" aria-label={`Remove ${tagLabel(option)} from ${label}`} onClick={() => {
          restoreFocus.current = true;
          onChange(setFilterValue(value, group, option, false));
        }}>{tagLabel(option)} ×</button>))}
    </div>
    <button type="button" id="clear-filters" onClick={() => onChange({})}>Clear All</button>
  </div>;
}
