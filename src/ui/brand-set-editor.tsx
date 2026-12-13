import { useCallback, useId, useMemo, useState } from 'react';
import { getHouse, houses } from '../data';
import { collator } from '../text';
import { brandSetNameTaken, saveBrandSet, setBrandInSet, useBrandSets } from './brand-sets';
import { ContextMenu } from './context-menu';
import { Dialog } from './dialog';
import { SearchBox, type ListItem } from './listbox';

const brandItems: ListItem<string>[] = houses.map((house) => ({ label: house.name, aliases: house.aliases, hint: house.city, value: house.id }))
  .sort((a, b) => collator.compare(a.label, b.label));

/** New Set… / Edit Set…: a name, a box to add brands and the set's brands with Remove. Saves through brand-sets.ts. */
export function BrandSetEditor({ id, name: startName = '', houses: startHouses = [], onCancel, onSaved }: {
  /** The set being edited; none for a new set. */
  id?: string; name?: string; houses?: readonly string[];
  onCancel: () => void; onSaved: (id: string) => void;
}) {
  const field = useId();
  const [name, setName] = useState(startName);
  const [list, setList] = useState<readonly string[]>(startHouses);
  const [query, setQuery] = useState('');
  const items = useMemo(() => brandItems.filter((item) => !list.includes(item.value)), [list]);
  const rows = useMemo(() => list.flatMap((house) => getHouse(house) ?? []).sort((a, b) => collator.compare(a.name, b.name)), [list]);
  const taken = !!name.trim() && brandSetNameTaken(name, id);
  return <Dialog title={id ? 'Edit Brand Set' : 'New Brand Set'} className="brand-set-dialog" disabled={!name.trim() || taken} submitLabel="Save"
    onCancel={onCancel} onSubmit={() => onSaved(saveBrandSet({ id, name, houses: list }))}>
    <div className="field-row-stacked"><label htmlFor={`${field}-name`}>Set name:</label>
      <input id={`${field}-name`} data-autofocus value={name} maxLength={60} onChange={(event) => setName(event.target.value)} /></div>
    {taken && <p className="hint">Another set already has this name.</p>}
    <SearchBox items={items} value={query} onChange={setQuery} onPick={(item) => { setList((current) => [...current, item.value]); setQuery(''); }}
      label="Add brand:" inputId={`${field}-add`} placeholder="Brand name" previewAll={false} limit={30} />
    <p className="brand-set-count">{rows.length.toLocaleString()} {rows.length === 1 ? 'brand' : 'brands'}</p>
    {rows.length ? <ul className="sunken-panel favorites-list brand-set-list">{rows.map((house) => <li key={house.id}>
      <span>{house.name}</span><button type="button" aria-label={`Remove ${house.name}`} onClick={() => setList((current) => current.filter((other) => other !== house.id))}>Remove</button>
    </li>)}</ul> : <p className="hint">Find a brand above to add it.</p>}
  </Dialog>;
}

/** A brand window's Sets… button: a menu of every set, ticked where the brand is in it; picking one adds or removes it. */
export function BrandSetsButton({ houseId }: { houseId: string }) {
  const sets = useBrandSets();
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null);
  const close = useCallback(() => setMenu(null), []);
  const count = sets.filter((set) => set.houses.includes(houseId)).length;
  return <>
    <button type="button" aria-haspopup="menu" aria-expanded={!!menu} disabled={!sets.length} title="Add to or remove from brand sets"
      onClick={(event) => { const rect = event.currentTarget.getBoundingClientRect(); setMenu({ x: rect.left, y: rect.bottom }); }}>
      {count ? `Sets (${count})…` : 'Sets…'}</button>
    {menu && <ContextMenu x={menu.x} y={menu.y} label="Brand sets" onClose={close} actions={sets.map((set) => {
      const on = set.houses.includes(houseId);
      return { key: set.id, label: set.name, checked: on, run: () => setBrandInSet(set.id, houseId, !on) };
    })} />}
  </>;
}
