import { useSyncExternalStore } from 'react';
import { getHouse } from '../data';
import { defaultBrandSets, type BrandSetData } from '../data/brand-sets';
import { readJson, writeJson } from './storage';

/**
 * Brand sets: named lists of brands applied as a map filter (`HouseFilters.set`).
 * The built-in sets come from data/brand-sets.ts; the user's own sets, edits to
 * built-ins and deleted built-ins are kept in this browser (`designer-map:brand-sets`).
 * One shared store, so Find Brands, Properties, the toolbar and App agree.
 */
export interface BrandSet {
  id: string; name: string; houses: readonly string[];
  /** One of the built-in sets (data/brand-sets.ts). */
  builtIn: boolean;
}

const BRAND_SETS_KEY = 'designer-map:brand-sets';
interface StoredSet { id: string; name: string; houses: string[] }
/** `sets`: the user's own sets and changed built-ins (same id); `removed`: built-ins the user deleted. */
interface Stored { sets: StoredSet[]; removed: string[] }

const defaults: Record<string, BrandSetData> = defaultBrandSets;
const isDefault = (id: string) => Object.hasOwn(defaults, id);
/** Known brands only, each once (a brand removed from the data drops out of saved sets). */
const cleanHouses = (list: readonly string[]) => [...new Set(list)].filter((id) => !!getHouse(id));

function readStored(): Stored {
  const value = readJson(BRAND_SETS_KEY) as Partial<Stored> | undefined;
  const sets = (Array.isArray(value?.sets) ? value.sets : []).filter((item): item is StoredSet => !!item && typeof item === 'object'
    && typeof item.id === 'string' && !!item.id && typeof item.name === 'string' && !!item.name.trim()
    && Array.isArray(item.houses) && item.houses.every((id) => typeof id === 'string'));
  const removed = (Array.isArray(value?.removed) ? value.removed : []).filter((id): id is string => typeof id === 'string' && isDefault(id));
  return { sets: sets.filter((item, i) => sets.findIndex((other) => other.id === item.id) === i), removed };
}

function build({ sets, removed }: Stored): BrandSet[] {
  const changed = new Map(sets.map((item) => [item.id, item]));
  return [
    ...Object.entries(defaults).filter(([id]) => !removed.includes(id)).map(([id, set]) => {
      const own = changed.get(id);
      return { id, name: own?.name ?? set.name, houses: cleanHouses(own?.houses ?? set.houses), builtIn: true };
    }),
    ...sets.filter((item) => !isDefault(item.id)).map((item) => ({ id: item.id, name: item.name.trim(), houses: cleanHouses(item.houses), builtIn: false })),
  ];
}

let stored = readStored();
let current = build(stored);
const listeners = new Set<() => void>();
function commit(next: Stored) {
  stored = next;
  current = build(next);
  writeJson(BRAND_SETS_KEY, next);
  for (const listener of [...listeners]) listener();
}
/** Read the sets from storage again (tests, after clearing localStorage). */
export function reloadBrandSets() {
  stored = readStored();
  current = build(stored);
  for (const listener of [...listeners]) listener();
}
const subscribe = (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener); }; };

/** Every set, built-ins first (in their order), then the user's own in the order made. */
const brandSets = (): readonly BrandSet[] => current;
export const getBrandSet = (id: string | undefined) => id === undefined ? undefined : current.find((set) => set.id === id);
export function useBrandSets(): readonly BrandSet[] {
  return useSyncExternalStore(subscribe, brandSets, brandSets);
}
/** Another set already has this name (case and surrounding spaces ignored). */
export const brandSetNameTaken = (name: string, exceptId?: string) =>
  current.some((set) => set.id !== exceptId && set.name.toLocaleLowerCase() === name.trim().toLocaleLowerCase());
/** Some built-in set was changed or deleted, so Restore Default Sets has something to do. */
export const defaultSetsChanged = () => stored.removed.length > 0 || stored.sets.some((item) => isDefault(item.id));

/** Create a set (no id) or replace one's name and brands; returns its id. */
export function saveBrandSet({ id, name, houses }: { id?: string; name: string; houses: readonly string[] }): string {
  let key = id;
  if (!key) {
    key = `set-${Date.now().toString(36)}`;
    for (let n = 2; isDefault(key) || stored.sets.some((item) => item.id === key); n++) key = `set-${Date.now().toString(36)}-${n}`;
  }
  const entry = { id: key, name: name.trim(), houses: cleanHouses(houses) };
  const exists = stored.sets.some((item) => item.id === key);
  commit({ ...stored, sets: exists ? stored.sets.map((item) => item.id === key ? entry : item) : [...stored.sets, entry] });
  return key;
}
/** Add a brand to a set, or take it out. */
export function setBrandInSet(id: string, houseId: string, on: boolean) {
  const set = getBrandSet(id);
  if (!set || set.houses.includes(houseId) === on) return;
  saveBrandSet({ id, name: set.name, houses: on ? [...set.houses, houseId] : set.houses.filter((house) => house !== houseId) });
}
export function deleteBrandSet(id: string) {
  commit({ sets: stored.sets.filter((item) => item.id !== id), removed: isDefault(id) && !stored.removed.includes(id) ? [...stored.removed, id] : stored.removed });
}
/** Bring every built-in set back as shipped; the user's own sets stay. */
export function restoreDefaultSets() {
  commit({ sets: stored.sets.filter((item) => !isDefault(item.id)), removed: [] });
}
