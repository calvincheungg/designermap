import { AwardId, awardInfo, awardsBy, PresenterId, presenterInfo } from '../data/awards';
import { awardRecipients } from '../data';
import { collator } from '../text';

/**
 * Where the Awards window is: the list of presenters ('all'), the State honours
 * folder ('states'), one presenter's awards, or one award's recipients.
 */
export type AwardNode = 'all' | 'states' | `presenter:${PresenterId}` | AwardId;
export const AWARDS_ROOT: AwardNode = 'all';
export const presenterNode = (id: PresenterId): AwardNode => `presenter:${id}`;

const presenterIds = new Set<string>(Object.values(PresenterId));
/** The presenter a presenter node opens, if it is one. */
export const presenterOf = (node: string): PresenterId | undefined => {
  const id = node.startsWith('presenter:') ? node.slice('presenter:'.length) : undefined;
  return id !== undefined && presenterIds.has(id) ? id as PresenterId : undefined;
};
export const isAwardId = (node: string): node is AwardId => Object.hasOwn(awardInfo, node);

/** A saved node that still exists, or undefined. */
export function parseAwardNode(value: unknown): AwardNode | undefined {
  if (typeof value !== 'string') return undefined;
  if (value === 'all' || value === 'states' || isAwardId(value)) return value;
  return presenterOf(value) ? value as AwardNode : undefined;
}

const byName = (ids: readonly PresenterId[]) => [...ids].sort((a, b) => collator.compare(presenterInfo[a].name, presenterInfo[b].name));
/** Fashion bodies, prizes and companies, A–Z: the top level of the tree, before State honours. */
export const organizations = byName(Object.values(PresenterId).filter((id) => !presenterInfo[id].state));
/** States presenting orders and honours, A–Z, inside State honours. */
export const states = byName(Object.values(PresenterId).filter((id) => presenterInfo[id].state));

const recipientCounts = new Map<AwardId, number>();
/** How many designers received an award (cached: the data doesn't change). */
export function recipientCount(id: AwardId): number {
  if (!recipientCounts.has(id)) recipientCounts.set(id, awardRecipients(id).length);
  return recipientCounts.get(id)!;
}
/** Every award filed under a node, at any depth, received or not. */
function everyChild(node: AwardNode): AwardNode[] {
  if (node === 'all') return [...organizations.map(presenterNode), 'states'];
  if (node === 'states') return states.map(presenterNode);
  const presenter = presenterOf(node);
  return presenter ? awardsBy(presenter) : [];
}
/** The awards inside a node, at any depth, that someone has received. */
export const awardsIn = (node: AwardNode): AwardId[] =>
  isAwardId(node) ? (recipientCount(node) ? [node] : []) : everyChild(node).flatMap(awardsIn);
/**
 * What a folder node holds: presenters (and State honours) or awards. Awards nobody has
 * received are left out, and so are folders left empty by that.
 */
export const childrenOf = (node: AwardNode): AwardNode[] => everyChild(node).filter((child) => awardsIn(child).length > 0);

export function awardNodeName(node: AwardNode): string {
  if (node === 'all') return 'Awards';
  if (node === 'states') return 'State honours';
  if (isAwardId(node)) return awardInfo[node].name;
  return presenterInfo[presenterOf(node)!].name;
}

/** The folder above a node; null at the top. */
export function awardNodeParent(node: AwardNode): AwardNode | null {
  if (node === 'all') return null;
  if (node === 'states') return 'all';
  if (isAwardId(node)) return presenterNode(awardInfo[node].presenter);
  return presenterInfo[presenterOf(node)!].state ? 'states' : 'all';
}

/** The folders from the top down to a node, the node included. */
export function awardNodePath(node: AwardNode): AwardNode[] {
  const path: AwardNode[] = [];
  for (let at: AwardNode | null = node; at; at = awardNodeParent(at)) path.unshift(at);
  return path;
}
