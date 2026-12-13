import { useCallback, useId, useMemo, useState, type MouseEvent } from 'react';
import { houses } from '../data';
import { filterOptionCounts, hasHouseFilters, isMultiTagGroup, marketPositionings, matchesAll, matchesHouseFilters, tagFilterCount, type HouseFilters } from '../data/tags';
import type { ConnectionFilter } from '../graph/graph';
import type { House } from '../types';
import { collator } from '../text';
import { BrandSetEditor } from './brand-set-editor';
import { defaultSetsChanged, deleteBrandSet, getBrandSet, restoreDefaultSets, useBrandSets } from './brand-sets';
import { useStoredChoice } from './city-window';
import { ContextMenu, type MenuAction } from './context-menu';
import { Dialog } from './dialog';
import { filterFields, setFilterValue, setMatchAll } from './filters';
import { tagLabel } from './labels';
import { SelectBox } from './listbox';
import type { Selection } from './panel';
import { readSharedView, sharedViewHash } from './share-link';
import { readJson, writeJson } from './storage';
import { Tabs } from './tabs';

/**
 * Find Brands (Start ▸ Find Brands…, F3): every map filter in one modeless
 * window, after Win98's Find: Files or Folders. Tabs hold the tag, brand set,
 * date and connection filters, which apply as they change; the matching brands
 * are listed underneath.
 */

/** Saved searches: a name and the share-link hash of its filters and year (share-link.ts). */
export interface SavedSearch { name: string; hash: string }
const SAVED_SEARCHES_KEY = 'designer-map:saved-searches';
function readSavedSearches(): SavedSearch[] {
  const value = readJson(SAVED_SEARCHES_KEY);
  return (Array.isArray(value) ? value : []).filter((item): item is SavedSearch =>
    !!item && typeof item === 'object' && typeof (item as SavedSearch).name === 'string' && (item as SavedSearch).name.trim() !== ''
    && typeof (item as SavedSearch).hash === 'string');
}
/** Add or replace a search by name (names ignore case), keeping the list in name order. */
function saveSearch(list: readonly SavedSearch[], search: SavedSearch): SavedSearch[] {
  const name = search.name.trim();
  return [...list.filter((item) => collator.compare(item.name, name) !== 0), { name, hash: search.hash }].sort((a, b) => collator.compare(a.name, b.name));
}

const SORTS = [['name', 'Name'], ['location', 'Location'], ['market', 'Market'], ['founded', 'Founded']] as const;
type Sort = (typeof SORTS)[number][0];
const SORT_KEY = 'designer-map:find-sort';
const marketRank = (house: House) => marketPositionings.indexOf(house.tags.marketPositioning);
const sorters: Record<Sort, (a: House, b: House) => number> = {
  name: (a, b) => collator.compare(a.name, b.name),
  location: (a, b) => collator.compare(a.city, b.city) || collator.compare(a.name, b.name),
  market: (a, b) => marketRank(a) - marketRank(b) || collator.compare(a.name, b.name),
  founded: (a, b) => (a.founded ?? Infinity) - (b.founded ?? Infinity) || collator.compare(a.name, b.name),
};

export interface FindBrandsProps {
  filters: HouseFilters; onFilters: (filters: HouseFilters) => void;
  /** The taskbar year (`maxYear` = all years) and the brands it and the filters leave. */
  year: number; minYear: number; maxYear: number; onYear: (year: number) => void; playing: boolean; onPlay: () => void;
  visibleHouses: readonly House[];
  showLines: boolean; onShowLines: (on: boolean) => void;
  showCollaborations: boolean; onShowCollaborations: (on: boolean) => void;
  connectionFilter: ConnectionFilter; onConnectionFilter: (filter: ConnectionFilter) => void;
  onSelect: (selection: Selection, reveal?: boolean) => void;
  onShowOnMap: (houseId: string) => void;
  onShowBrands: (ids: readonly string[]) => void;
  onCopyLink: () => void;
}

export function FindBrandsContent(props: FindBrandsProps) {
  const { filters, onFilters, year, maxYear, onYear, visibleHouses, onSelect, onShowOnMap, onShowBrands, onCopyLink } = props;
  const [sort, setSort] = useStoredChoice<Sort>(SORT_KEY, SORTS, 'name');
  const [menu, setMenu] = useState<{ x: number; y: number; house: House } | null>(null);
  const closeMenu = useCallback(() => setMenu(null), []);
  const [saved, setSaved] = useState<SavedSearch[]>(readSavedSearches);
  const [naming, setNaming] = useState<string | null>(null);
  const [newSet, setNewSet] = useState<readonly string[] | null>(null);
  const store = (list: SavedSearch[]) => { setSaved(list); writeJson(SAVED_SEARCHES_KEY, list); };
  const hash = sharedViewHash({ selection: null, year, filters }, maxYear);
  const current = saved.find((item) => item.hash === hash)?.name ?? '';
  const filtered = hasHouseFilters(filters) || year < maxYear;

  const rows = useMemo(() => [...visibleHouses].sort(sorters[sort]), [visibleHouses, sort]);
  const open = (id: string) => onSelect({ kind: 'house', id }, true);
  const openMenu = (house: House) => (event: MouseEvent<HTMLElement>) => {
    event.preventDefault();
    const rect = event.currentTarget.getBoundingClientRect();
    const keyboard = event.clientX === 0 && event.clientY === 0;
    setMenu({ x: keyboard ? rect.left + rect.width / 2 : event.clientX, y: keyboard ? rect.top + rect.height / 2 : event.clientY, house });
  };
  const actions = (house: House): MenuAction[] => [
    { label: 'Properties', primary: true, run: () => open(house.id) },
    { label: 'Show on Map', run: () => onShowOnMap(house.id) },
  ];
  const applySaved = (name: string) => {
    const search = saved.find((item) => item.name === name);
    if (!search) return;
    const view = readSharedView(search.hash, props.minYear, maxYear);
    onFilters(view.filters);
    onYear(view.year ?? maxYear);
  };

  const tagCount = tagFilterCount(filters);
  return <div className="find-brands">
    <Tabs label="Find Brands" storageKey="designer-map:find-tab"
      tabs={[['tags', tagCount ? `Tags (${tagCount})` : 'Tags'], ['sets', filters.set ? 'Sets (1)' : 'Sets'], ['dates', year < maxYear ? 'Date (1)' : 'Date'], ['connections', 'Connections']]}
      panels={{ tags: () => <TagsPanel {...props} />, sets: () => <SetsPanel {...props} />, dates: () => <DatesPanel {...props} />, connections: () => <ConnectionsPanel {...props} /> }} />
    <div className="find-commands">
      <button type="button" disabled={!filtered} onClick={() => { onFilters({}); onYear(maxYear); }}>New Search</button>
      <button type="button" disabled={!hasHouseFilters(filters) || !rows.length} onClick={() => onShowBrands(rows.map((house) => house.id))}>Show All on Map</button>
      <button type="button" onClick={onCopyLink}>Copy Link</button>
      <button type="button" disabled={!filtered || !rows.length} title="A new brand set of the brands listed below" onClick={() => setNewSet(rows.map((house) => house.id))}>Save as Set…</button>
    </div>
    <div className="find-commands find-saved">
      <SelectBox label="Saved searches" className="find-saved-choice" values={['', ...saved.map((item) => item.name)]} value={current}
        text={(name) => name || (saved.length ? '(Saved searches)' : '(No saved searches)')} onChange={applySaved} />
      <button type="button" disabled={!filtered} onClick={() => setNaming(current)}>Save Search…</button>
      <button type="button" disabled={!current} onClick={() => store(saved.filter((item) => item.name !== current))}>Delete</button>
    </div>
    {rows.length ? <div className="city-details find-results sunken-panel"><table className="interactive" aria-label="Matching brands">
      <thead><tr>{SORTS.map(([key, text]) => <th key={key} aria-sort={sort === key ? 'ascending' : undefined}>
        <button type="button" className="city-sort" onClick={() => setSort(key)}>{text}{sort === key ? ' ▲' : ''}</button>
      </th>)}</tr></thead>
      <tbody>{rows.map((house) => <tr key={house.id} onClick={() => open(house.id)} onContextMenu={openMenu(house)}>
        <td><button type="button" className="city-row-name" onClick={(event) => { event.stopPropagation(); open(house.id); }}>{house.name}</button></td>
        <td>{house.city}</td>
        <td>{tagLabel(house.tags.marketPositioning)}</td>
        <td>{house.founded ?? ''}</td>
      </tr>)}</tbody>
    </table></div> : <p className="hint city-empty find-results">No brands match. Untick a box or choose New Search.</p>}
    <p className="status-bar-field city-count" role="status">{rows.length.toLocaleString()} of {houses.length.toLocaleString()} brands</p>
    {menu && <ContextMenu x={menu.x} y={menu.y} label={`${menu.house.name} actions`} actions={actions(menu.house)} onClose={closeMenu} />}
    {newSet && <BrandSetEditor houses={newSet} onCancel={() => setNewSet(null)} onSaved={(set) => { setNewSet(null); onFilters({ set }); onYear(maxYear); }} />}
    {naming !== null && <Dialog title="Save Search" disabled={!naming.trim()} onCancel={() => setNaming(null)}
      onSubmit={() => { store(saveSearch(saved, { name: naming, hash })); setNaming(null); }}>
      <div className="field-row-stacked"><label htmlFor="find-save-name">Save this search as:</label>
        <input id="find-save-name" data-autofocus value={naming} maxLength={60} onChange={(event) => setNaming(event.target.value)} /></div>
      {saved.some((item) => collator.compare(item.name, naming.trim()) === 0) && <p className="hint">This replaces the saved search with that name.</p>}
    </Dialog>}
  </div>;
}

/** One fieldset per group: "any of" / "all of" where a brand can have several, then checkboxes with how many brands each would show. */
/** The brands the year leaves on the map (App's visibleHouses before the tag and set filters). */
function useYearPool(year: number, maxYear: number) {
  return useMemo(() => year >= maxYear ? houses : houses.filter((house) => (house.founded ?? -Infinity) <= year), [year, maxYear]);
}

function TagsPanel({ filters, onFilters, year, maxYear }: FindBrandsProps) {
  const id = useId();
  const sets = useBrandSets();
  const yearPool = useYearPool(year, maxYear);
  // Within the applied brand set, if any.
  const pool = useMemo(() => {
    const set = sets.find((item) => item.id === filters.set);
    return set ? yearPool.filter((house) => set.houses.includes(house.id)) : yearPool;
  }, [yearPool, sets, filters.set]);
  return <div className="find-tags">{filterFields.map(([group, label, options]) => {
    const counts = filterOptionCounts(pool, filters, group);
    const checked = (option: string) => filters[group]?.some((item) => item === option) ?? false;
    const all = matchesAll(filters, group);
    return <fieldset key={group} className="find-group">
      <legend>{label}{filters[group]?.length ? ` (${filters[group]!.length})` : ''}</legend>
      {isMultiTagGroup(group) ? <div className="find-match" role="radiogroup" aria-label={`${label}: match`}>
        <MatchRadio id={`${id}-${group}-any`} name={`${id}-${group}`} checked={!all} label="Any of these" onPick={() => onFilters(setMatchAll(filters, group, false))} />
        <MatchRadio id={`${id}-${group}-all`} name={`${id}-${group}`} checked={all} label="All of these" onPick={() => onFilters(setMatchAll(filters, group, true))} />
      </div> : <p className="hint find-match">A brand has one market position: any of these.</p>}
      <div className="find-options">{options.map((option, i) => {
        const count = counts.get(option) ?? 0;
        const on = checked(option);
        return <div className="field-row" key={option}>
          <input type="checkbox" id={`${id}-${group}-${i}`} checked={on} disabled={!on && !count}
            onChange={(event) => onFilters(setFilterValue(filters, group, option, event.target.checked))} />
          <label htmlFor={`${id}-${group}-${i}`}>{tagLabel(option)} <span className="find-option-count">({count.toLocaleString()})</span></label>
        </div>;
      })}</div>
    </fieldset>;
  })}</div>;
}

/** Brand sets: pick one to show only its brands (with the tags and year); make, change and delete sets. */
function SetsPanel({ filters, onFilters, year, maxYear }: FindBrandsProps) {
  const id = useId();
  const sets = useBrandSets();
  const yearPool = useYearPool(year, maxYear);
  const shown = useMemo(() => new Set(yearPool.filter((house) => matchesHouseFilters(house.tags, filters)).map((house) => house.id)), [yearPool, filters]);
  const [editing, setEditing] = useState<'new' | 'edit' | null>(null);
  const [confirming, setConfirming] = useState(false);
  const applied = getBrandSet(filters.set);
  const apply = (set: string | undefined) => {
    const { set: _, ...rest } = filters;
    onFilters(set ? { ...rest, set } : rest);
  };
  return <div className="find-sets">
    <p>Show only the brands in a set:</p>
    <div className="find-set-options" role="radiogroup" aria-label="Brand set">
      <div className="field-row"><input type="radio" id={`${id}-none`} name={`${id}-set`} checked={!applied} onChange={() => apply(undefined)} />
        <label htmlFor={`${id}-none`}>All brands</label></div>
      {sets.map((set) => <div className="field-row" key={set.id}>
        <input type="radio" id={`${id}-${set.id}`} name={`${id}-set`} checked={applied?.id === set.id} onChange={() => apply(set.id)} />
        <label htmlFor={`${id}-${set.id}`}>{set.name} <span className="find-option-count">({set.houses.filter((house) => shown.has(house)).length.toLocaleString()})</span></label>
      </div>)}
    </div>
    <div className="find-commands">
      <button type="button" onClick={() => setEditing('new')}>New Set…</button>
      <button type="button" disabled={!applied} onClick={() => setEditing('edit')}>Edit Set…</button>
      <button type="button" disabled={!applied} onClick={() => setConfirming(true)}>Delete</button>
      <button type="button" disabled={!defaultSetsChanged()} onClick={restoreDefaultSets}>Restore Default Sets</button>
    </div>
    <p className="hint">Add a brand to a set from its Properties window (Sets…). Counts follow the tags and year.</p>
    {editing && <BrandSetEditor {...(editing === 'edit' && applied ? applied : {})} onCancel={() => setEditing(null)}
      onSaved={(set) => { setEditing(null); apply(set); }} />}
    {confirming && applied && <Dialog title="Delete Brand Set" submitLabel="Yes" onCancel={() => setConfirming(false)}
      onSubmit={() => { setConfirming(false); apply(undefined); deleteBrandSet(applied.id); }}>
      <p>Delete the set “{applied.name}”?{applied.builtIn ? ' Restore Default Sets brings it back.' : ''}</p>
    </Dialog>}
  </div>;
}

function MatchRadio({ id, name, checked, label, onPick }: { id: string; name: string; checked: boolean; label: string; onPick: () => void }) {
  return <div className="field-row"><input type="radio" id={id} name={name} checked={checked} onChange={onPick} /><label htmlFor={id}>{label}</label></div>;
}

/** The taskbar clock's year slider, here too: brands founded by then. */
function DatesPanel({ year, minYear, maxYear, onYear, playing, onPlay }: FindBrandsProps) {
  const id = useId();
  const all = year >= maxYear;
  return <div className="find-dates">
    <p>Show brands founded by:</p>
    <div className="field-row year-row">
      <input id={`${id}-year`} type="range" aria-label="Founded by" min={minYear} max={maxYear} step={1} value={year} onChange={(event) => onYear(Number(event.target.value))} />
      <output htmlFor={`${id}-year`}>{all ? 'All' : year}</output>
    </div>
    <div className="find-commands">
      <button type="button" onClick={onPlay}>{playing ? '■ Stop' : '▶ Play'}</button>
      <button type="button" disabled={all} onClick={() => onYear(maxYear)}>All Years</button>
    </div>
    <p className="hint">The same year as the clock in the taskbar.</p>
  </div>;
}

function ConnectionsPanel({ showLines, onShowLines, showCollaborations, onShowCollaborations, connectionFilter, onConnectionFilter }: FindBrandsProps) {
  const id = useId();
  return <div className="find-connections">
    <fieldset><legend>Lines</legend>
      <div className="field-row"><input type="checkbox" id={`${id}-lines`} checked={showLines} onChange={(event) => onShowLines(event.target.checked)} /><label htmlFor={`${id}-lines`}>Show move lines</label></div>
      <div className="field-row"><input type="checkbox" id={`${id}-collabs`} checked={showCollaborations} onChange={(event) => onShowCollaborations(event.target.checked)} /><label htmlFor={`${id}-collabs`}>Show collaboration lines</label></div>
    </fieldset>
    <fieldset><legend>Connections shown</legend>
      <div role="radiogroup" aria-label="Connection filter">
        {([['all', 'All connections'], ['designers', 'Designers only'], ['collaborations', 'Collaborations only']] as const).map(([filter, label]) =>
          <div className="field-row" key={filter}>
            <input type="radio" id={`${id}-${filter}`} name={`${id}-connections`} checked={connectionFilter === filter} onChange={() => onConnectionFilter(filter)} />
            <label htmlFor={`${id}-${filter}`}>{label}</label>
          </div>)}
      </div>
    </fieldset>
  </div>;
}
