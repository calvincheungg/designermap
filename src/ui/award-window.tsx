import { awardInfo, awardRecipients, formatAwardYear, getDesigner, getHouse, presenterInfo, presenterLabel, type AwardId } from '../data';
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { EntityLink, Fields, type Actions } from './panel';
import { AWARDS_ROOT, awardNodeName, awardNodeParent, awardNodePath, awardsIn, childrenOf, isAwardId, presenterNode, presenterOf, recipientCount, type AwardNode } from './award-nodes';

/**
 * The Awards window: an Explorer-style tree of presenters and their awards on
 * the left, and on the right the open folder's contents or an award's recipients.
 */
const plural = (n: number, word: string) => `${n} ${n === 1 ? word : `${word}s`}`;
const totalRecipients = (node: AwardNode) => awardsIn(node).reduce((sum, id) => sum + recipientCount(id), 0);

type Navigate = (node: AwardNode) => void;
function NodeLink({ node, current, onNavigate, children }: { node: AwardNode; current?: AwardNode; onNavigate: Navigate; children?: ReactNode }) {
  const go = (event: MouseEvent) => { event.preventDefault(); onNavigate(node); };
  return <a href="#" data-award-node={node} aria-current={node === current ? 'location' : undefined} onClick={go}>{children ?? awardNodeName(node)}</a>;
}

/** The left pane: Awards ▸ presenters ▸ awards, with State honours ▸ countries last; only awards someone received. */
function AwardTree({ node, onNavigate }: { node: AwardNode; onNavigate: Navigate }) {
  const [expanded, setExpanded] = useState<ReadonlySet<AwardNode>>(() => new Set(awardNodePath(node)));
  // Opening an award from elsewhere (a designer's Properties) unfolds the tree down to it.
  useEffect(() => { setExpanded((open) => awardNodePath(node).every((n) => open.has(n)) ? open : new Set([...open, ...awardNodePath(node)])); }, [node]);
  const tree = useRef<HTMLUListElement>(null);
  // …and scrolls it into view once it has unfolded.
  useEffect(() => { tree.current?.querySelector('[aria-current]')?.scrollIntoView?.({ block: 'nearest' }); }, [node, expanded]);
  const toggle = (folder: AwardNode, open: boolean) => setExpanded((current) => {
    if (current.has(folder) === open) return current;
    const next = new Set(current);
    if (open) next.add(folder); else next.delete(folder);
    return next;
  });
  const folder = (id: AwardNode, children: ReactNode) => <li key={id}>
    <details open={expanded.has(id)} onToggle={(event) => toggle(id, event.currentTarget.open)}>
      <summary><NodeLink node={id} current={node} onNavigate={(next) => { toggle(next, true); onNavigate(next); }} /></summary>
      <ul>{children}</ul>
    </details>
  </li>;
  const branch = (id: AwardNode): ReactNode => isAwardId(id)
    ? <li key={id}><NodeLink node={id} current={node} onNavigate={onNavigate} /></li>
    : folder(id, childrenOf(id).map(branch));
  return <ul ref={tree} className="tree-view award-tree" aria-label="Awards by presenter">{branch(AWARDS_ROOT)}</ul>;
}

/** A folder's contents: its presenters or awards, with how many awards and recipients each holds. */
function FolderContents({ node, onNavigate }: { node: AwardNode; onNavigate: Navigate }) {
  const children = childrenOf(node);
  const presenter = presenterOf(node), awards = !!presenter;
  const fullName = presenter && presenterInfo[presenter].fullName;
  return <>
    <h2>{awardNodeName(node)}</h2>
    {fullName && <p className="hint">{fullName}</p>}
    {children.length ? <div className="sunken-panel award-recipients"><table className="interactive"><thead><tr>
      <th>{awards ? 'Award' : 'Name'}</th>{!awards && <th>Awards</th>}<th>Recipients</th></tr></thead><tbody>
      {children.map((child) => <tr key={child} onClick={() => onNavigate(child)}>
        <td><NodeLink node={child} onNavigate={onNavigate} /></td>
        {!awards && <td className="award-count">{awardsIn(child).length}</td>}
        <td className="award-count">{totalRecipients(child)}</td>
      </tr>)}
    </tbody></table></div> : <p className="hint">This folder is empty.</p>}
  </>;
}

/** An award's recipients: who received it, when, and for which brand. */
function AwardContents({ award, onSelect, onNavigate }: { award: AwardId; onNavigate: Navigate } & Pick<Actions, 'onSelect'>) {
  const [ascending, setAscending] = useState(false);
  const recipients = useMemo(() => {
    const all = awardRecipients(award); // oldest first, undated last
    if (ascending) return all;
    const dated = all.filter((record) => record.year !== undefined);
    // Newest first; same-year names stay A–Z and undated recipients stay at the end.
    return [...dated.sort((a, b) => b.year! - a.year!), ...all.filter((record) => record.year === undefined)];
  }, [award, ascending]);
  return <>
    <h2>{awardInfo[award].name}</h2>
    <Fields rows={[['Presented by', <NodeLink node={presenterNode(awardInfo[award].presenter)} onNavigate={onNavigate}>{presenterLabel(award)}</NodeLink>]]} />
    <fieldset><legend>Recipients ({recipients.length})</legend>
      {recipients.length ? <div className="sunken-panel award-recipients"><table className="interactive"><thead><tr>
        <th aria-sort={ascending ? 'ascending' : 'descending'}><button type="button" className="award-sort" onClick={() => setAscending(!ascending)}>Year{ascending ? ' ▲' : ' ▼'}</button></th><th>Designer</th><th>Brand</th></tr></thead><tbody>
        {recipients.map((record, index) => <tr key={index}>
          <td className="nowrap">{formatAwardYear(record)}</td>
          <td><EntityLink kind="designer" id={record.designerId} onSelect={onSelect}>{getDesigner(record.designerId)?.name ?? record.designerId}</EntityLink>
            {record.detail && <span className="hint"> ({record.detail})</span>}</td>
          <td>{record.house && <EntityLink kind="house" id={record.house} onSelect={onSelect}>{getHouse(record.house)?.name ?? record.house}</EntityLink>}</td>
        </tr>)}
      </tbody></table></div> : <p className="hint">No recipients recorded.</p>}
    </fieldset>
  </>;
}

export function AwardWindowContent({ node, onNavigate, onSelect }: { node: AwardNode; onNavigate: Navigate } & Pick<Actions, 'onSelect'>) {
  const parent = awardNodeParent(node);
  const status = isAwardId(node) ? plural(recipientCount(node), 'recipient') : plural(childrenOf(node).length, 'object');
  // Win98 Explorer: Backspace goes up a folder.
  const keys = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Backspace' && parent) { event.preventDefault(); onNavigate(parent); }
  };
  return <div className="awards-content" onKeyDown={keys}>
    <div className="computer-toolbar" role="toolbar" aria-label="Standard Buttons">
      <button type="button" className="computer-nav" disabled={!parent} onClick={() => parent && onNavigate(parent)} title="Up one level (Backspace)"><span aria-hidden="true">▲ </span>Up</button>
      <span className="awards-path">{awardNodePath(node).map((step, i, path) => <span key={step}>
        {i > 0 && <span aria-hidden="true"> ▸ </span>}
        {i === path.length - 1 ? awardNodeName(step) : <NodeLink node={step} onNavigate={onNavigate} />}
      </span>)}</span>
    </div>
    <div className="awards-panes">
      <AwardTree node={node} onNavigate={onNavigate} />
      <div className="awards-pane">
        {isAwardId(node) ? <AwardContents key={node} award={node} onSelect={onSelect} onNavigate={onNavigate} /> : <FolderContents node={node} onNavigate={onNavigate} />}
      </div>
    </div>
    <p className="status-bar-field city-count">{status}</p>
  </div>;
}
