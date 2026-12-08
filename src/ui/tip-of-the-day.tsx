import { useId, useMemo, useState } from 'react';
import { getHouse } from '../data';
import { EntityLink, type Actions } from './panel';
import { StartIcon } from './start-icons';
import { useSwitch } from './storage';
import { matchingItems, type ListItem } from './listbox';
import { tipFacts, type Tip, type TipLink } from './tips';
import { TIPS_AT_STARTUP_KEY } from './desktop';

/** A tip's text, with its brand names as links to their windows. */
function TipText({ tip, onSelect }: { tip: Tip } & Pick<Actions, 'onSelect'>) {
  return <>{tip.parts.map((part, i) => typeof part === 'string' ? part
    : <EntityLink key={i} kind={part.kind} id={part.id} onSelect={onSelect}>{part.text}</EntityLink>)}</>;
}

/** Each tip as a search item: its linked brands, with their aliases. */
function tipItems(tips: readonly Tip[]): ListItem<Tip>[] {
  return tips.map((tip) => {
    const brands = tip.parts.filter((part): part is TipLink => typeof part !== 'string');
    const names = brands.flatMap((link) => [link.text, ...(getHouse(link.id)?.aliases ?? [])]);
    return { label: names[0] ?? tip.id, aliases: names.slice(1), value: tip };
  });
}

/** Every tip in one scrolling list, narrowed by a brand search; matches keep their number in the full list. */
function AllTips({ tips, onSelect }: { tips: readonly Tip[] } & Pick<Actions, 'onSelect'>) {
  const [query, setQuery] = useState('');
  const id = useId();
  const items = useMemo(() => tipItems(tips), [tips]);
  const shown = useMemo(() => {
    if (!query.trim()) return tips;
    const found = new Set(matchingItems(items, query, Infinity).map((item) => item.value));
    return tips.filter((tip) => found.has(tip));
  }, [items, query, tips]);
  return <div className="tips-all">
    <div className="field-row tips-search">
      <label htmlFor={id}>Brand:</label>
      <input id={id} type="search" value={query} placeholder="Search tips by brand" autoComplete="off" onChange={(event) => setQuery(event.target.value)} />
    </div>
    <p className="tips-count" aria-live="polite">{shown.length === tips.length ? `${tips.length} tips` : `${shown.length} of ${tips.length} tips`}</p>
    <ol className="tips-list">
      {shown.map((tip) => <li key={tip.id} value={tips.indexOf(tip) + 1}><TipText tip={tip} onSelect={onSelect} /></li>)}
    </ol>
    {!shown.length && <p className="tips-empty">No tips mention that brand.</p>}
  </div>;
}

/** Win98's Tip of the Day: one fun fact at a time with Next Tip, or All Tips in a searchable list, and whether to show it at startup. */
export function TipsContent({ onSelect, onClose }: Pick<Actions, 'onSelect'> & { onClose: () => void }) {
  const tips = useMemo(() => tipFacts(), []);
  // Start somewhere new each visit, then walk the list in order.
  const [index, setIndex] = useState(() => Math.floor(Math.random() * Math.max(1, tips.length)));
  const [showAll, setShowAll] = useState(false);
  const [atStartup, setAtStartup] = useSwitch(TIPS_AT_STARTUP_KEY);
  const id = useId();
  const tip = tips[index % Math.max(1, tips.length)];
  return <div className="tips">
    <div className="tips-panel">
      <div className="tips-bulb"><StartIcon name="tip" size={32} className="tips-icon" /></div>
      <div className="tips-text" aria-live={showAll ? undefined : 'polite'}>
        <p className="tips-heading">{showAll ? 'All tips' : 'Did you know...'}</p>
        {showAll ? <AllTips tips={tips} onSelect={onSelect} />
          : tip ? <p><TipText tip={tip} onSelect={onSelect} /></p>
          : <p>There are no tips yet.</p>}
      </div>
    </div>
    <div className="tips-footer">
      <div className="field-row">
        <input type="checkbox" id={id} checked={atStartup} onChange={(event) => setAtStartup(event.target.checked)} />
        <label htmlFor={id}>Show tips at startup</label>
      </div>
      <span className="tips-buttons">
        {showAll ? <button type="button" onClick={() => setShowAll(false)}>One at a Time</button>
          : <>
            <button type="button" disabled={tips.length < 2} onClick={() => setIndex((i) => (i + 1) % tips.length)}>Next Tip</button>
            <button type="button" disabled={tips.length < 2} onClick={() => setShowAll(true)}>All Tips</button>
          </>}
        <button type="button" onClick={onClose}>Close</button>
      </span>
    </div>
  </div>;
}
