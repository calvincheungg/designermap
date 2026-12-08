import { describe, expect, it } from 'vitest';
import { compactIds, compactModule, readCollaborations } from '../../scripts/compact-collaborations.mjs';
import type { CollaborationData } from '../types';
import { collaborations as records } from './collaborations';
import collaborationsSource from './collaborations.ts?raw';

const collaborations: Record<string, CollaborationData> = records;

/** Runs the generated module and returns its `collaborations` record. */
const evaluate = (code: string): Record<string, unknown> =>
  new Function(`${code.replace('export const collaborations', 'const collaborations')}\nreturn collaborations;`)();

describe('production collaboration tables', () => {
  it('rebuilds every release, with content ids, in source order', () => {
    const built = evaluate(compactModule(collaborationsSource!));
    const source = Object.values(collaborations).map(({ sources: _, ...release }) => release);
    expect(Object.values(built)).toEqual(source);
    expect(Object.keys(built)).toEqual(compactIds(source));
  });

  it('reads the same records the app does, and numbers repeat pairings within a year', () => {
    expect(readCollaborations(collaborationsSource!).map((release) => release.id)).toEqual(Object.keys(collaborations));
    expect(compactIds([{ houses: ['a', 'b'], year: 2020 }, { houses: ['a', 'b'], year: 2020 }, { houses: ['a', 'b'], year: 2021 }]))
      .toEqual(['2020:a+b', '2020:a+b#2', '2021:a+b']);
  });

  it('keeps names and notes, drops sources, and refuses values it cannot copy', () => {
    const built = evaluate(compactModule(`export const collaborations = { x: { houses: ['a', 'b'], year: 2020, name: 'N', sources: ['u'] } } satisfies R;`));
    expect(built).toEqual({ '2020:a+b': { houses: ['a', 'b'], year: 2020, name: 'N' } });
    expect(() => compactModule(`export const collaborations = { x: { houses: [A, 'b'], year: 2020 } };`)).toThrow(/plain literal/);
  });
});
