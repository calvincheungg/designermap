import { collaborationsOf, tenuresAt } from '../data';
import { MULTI_TAG_GROUPS, type FilterGroup } from '../data/tags';
import type { House } from '../types';

// What a place is known for: tags its brands have noticeably more of than the brands elsewhere.
// Place windows show them ("Known for"); Statistics' Superlatives and Tip of the Day reuse the pieces.

/** Tag groups a place's traits come from (market tier isn't one). */
const TRAIT_GROUPS = MULTI_TAG_GROUPS;
export type TraitGroup = typeof TRAIT_GROUPS[number];
export const TRAIT_GROUP_NAMES: Record<TraitGroup, string> = { brandCategory: 'Category', aesthetic: 'Aesthetic', collections: 'Collections', product: 'Product' };
/** A lift as text: "×1.6", "×12", or "only here" when no brand elsewhere has the tag. */
export const liftText = (lift: number) => lift === Infinity ? 'only here' : `×${lift >= 10 ? Math.round(lift) : lift.toFixed(1)}`;
export const tagValues = (house: House, group: FilterGroup): readonly string[] => {
  const value: string | readonly string[] = house.tags[group];
  return typeof value === 'string' ? [value] : value;
};

/** A tag a place has noticeably more of than everywhere else. */
export interface Trait {
  group: TraitGroup; value: string;
  /** The place's brands with the tag (most connected first), how many, and their share of the place's brands. */
  houses: House[]; count: number; share: number;
  /** The tag's share of the brands elsewhere. */
  base: number;
  /** `share ÷ base`: 2 = twice as common here (Infinity when no brand elsewhere has it). */
  lift: number;
  /** The highest lift any place could reach, `1 ÷ base`: common tags can't go far past ×1, so their bars stop early. */
  ceiling: number;
  /** How confidently the tag sets the place apart: a z-score of its smoothed log-odds here against elsewhere. */
  score: number;
}

/** Fewest of a place's brands that make a tag one of its traits. */
const MIN_TRAIT_BRANDS = 2;
/** How many times more common than elsewhere a tag must be to count as a trait. */
export const MIN_TRAIT_LIFT = 1.5;
/** Lowest score (z) a trait needs, so a tag or two on a small place doesn't count as chance-proof. */
export const MIN_TRAIT_SCORE = 2;
/** Strength of the prior pulling a place's share toward the overall share, in brands (smooths small places). */
const TRAIT_PRIOR = 10;

/**
 * z-score of the log-odds that a brand here has a tag against a brand elsewhere, each smoothed by a prior of
 * `TRAIT_PRIOR` brands at the overall share (the "informative Dirichlet prior" of Monroe, Colaresi & Quinn 2008).
 */
export function traitScore(count: number, n: number, elsewhere: number, rest: number): number {
  const p = (count + elsewhere) / (n + rest);
  const a = TRAIT_PRIOR * p, b = TRAIT_PRIOR * (1 - p);
  const delta = Math.log((count + a) / (n - count + b)) - Math.log((elsewhere + a) / (rest - elsewhere + b));
  return delta / Math.sqrt(1 / (count + a) + 1 / (n - count + b) + 1 / (elsewhere + a) + 1 / (rest - elsewhere + b));
}

/** A brand's connections on the map (creative tenures and collaborations), for picking well-known examples. */
export const connections = (house: House) => tenuresAt(house.id).length + collaborationsOf(house.id).length;

/** What a place is known for: its best trait from each tag group, the highest scores first. */
export function knownFor(traits: readonly Trait[], limit: number): Trait[] {
  const seen = new Set<TraitGroup>();
  return traits.filter((trait) => !seen.has(trait.group) && seen.add(trait.group)).slice(0, limit);
}

/** How many of `houses` have each of a group's tags. */
export function tagCounts(houses: readonly House[], group: FilterGroup): Map<string, number> {
  const counts = new Map<string, number>();
  for (const house of houses) for (const value of tagValues(house, group)) counts.set(value, (counts.get(value) ?? 0) + 1);
  return counts;
}

/** `list`'s traits against the rest of `total` brands, given every brand's tag mix and connection rank; the highest score first. */
function traitsAgainst(list: readonly House[], total: number, overall: ReadonlyMap<FilterGroup, ReadonlyMap<string, number>>, rank: ReadonlyMap<string, number>): Trait[] {
  const n = list.length, rest = total - n;
  const traits: Trait[] = [];
  for (const group of TRAIT_GROUPS) {
    const all = overall.get(group)!;
    const byValue = new Map<string, House[]>();
    for (const house of list) for (const value of tagValues(house, group)) byValue.set(value, [...(byValue.get(value) ?? []), house]);
    for (const [value, tagged] of byValue) {
      const count = tagged.length, elsewhere = all.get(value)! - count;
      const share = count / n, base = elsewhere / rest;
      const lift = base ? share / base : Infinity;
      const score = traitScore(count, n, elsewhere, rest);
      if (count < MIN_TRAIT_BRANDS || lift < MIN_TRAIT_LIFT || score < MIN_TRAIT_SCORE) continue;
      tagged.sort((a, b) => rank.get(b.id)! - rank.get(a.id)! || a.name.localeCompare(b.name));
      traits.push({ group, value, houses: tagged, count, share, base, lift, ceiling: base ? 1 / base : Infinity, score });
    }
  }
  return traits.sort((a, b) => b.score - a.score || a.value.localeCompare(b.value));
}

/**
 * The traits of one place's brands (`list`, all of them among `houses`) against the rest of `houses`:
 * what a place window shows as "Known for". Empty when nothing is elsewhere.
 */
export function placeTraits(list: readonly House[], houses: readonly House[]): Trait[] {
  if (!list.length || list.length >= houses.length) return [];
  const overall = new Map(TRAIT_GROUPS.map((group) => [group, tagCounts(houses, group)] as const));
  const rank = new Map(list.map((house) => [house.id, connections(house)]));
  return traitsAgainst(list, houses.length, overall, rank);
}
