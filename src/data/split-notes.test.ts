import { describe, expect, it } from 'vitest';
import { notesModule, shardNotes, splitNotes } from '../../scripts/split-notes.mjs';
import { NOTE_SHARDS, noteShard } from '../../scripts/note-shard.mjs';
import { designers, houses } from './index';
import designersSource from './designers.ts?raw';
import housesSource from './houses.ts?raw';

describe('production description split', () => {
  it.each([['houses', housesSource, houses], ['designers', designersSource, designers]] as const)('moves every description out of %s.ts, unchanged', (name, source, records) => {
    const { code, notes } = splitNotes(source!, name);
    expect(notes).toEqual(Object.fromEntries(records.flatMap((record) => record.notes === undefined ? [] : [[record.id, record.notes]])));
    // Nothing is left to move, and what's left still parses.
    expect(splitNotes(code, name).notes).toEqual({});
  });

  it('leaves nested notes and anything that is not plain text', () => {
    const code = `export const houses = { a: { notes: 'one' + " two", history: [{ notes: 'kept' }] }, 'b': { notes: SHARED, x: 1 } } satisfies X;`;
    const split = splitNotes(code, 'houses');
    expect(split.notes).toEqual({ a: 'one two' });
    expect(split.code).toContain(`notes: 'kept'`);
    expect(split.code).toContain('notes: SHARED');
    expect(split.code).not.toContain('one');
  });
});

describe('description shards', () => {
  it('puts every description in exactly the shard the page asks for', () => {
    const all = {
      houses: splitNotes(housesSource!, 'houses').notes,
      designers: splitNotes(designersSource!, 'designers').notes,
    };
    const shards = shardNotes(all);
    expect(shards).toHaveLength(NOTE_SHARDS);
    for (const kind of ['houses', 'designers'] as const) {
      expect(Object.assign({}, ...shards.map((shard) => shard[kind]))).toEqual(all[kind]);
      for (const id of Object.keys(all[kind])) expect(shards[noteShard(id)]![kind][id]).toBe(all[kind][id]);
    }
    // Spread evenly enough that no download is more than about twice the average.
    const sizes = shards.map((shard) => JSON.stringify(shard).length);
    expect(Math.max(...sizes)).toBeLessThan(2 * sizes.reduce((a, b) => a + b) / NOTE_SHARDS);
  });

  it('loads each shard with its own import', () => {
    const code = notesModule();
    for (let i = 0; i < NOTE_SHARDS; i++) expect(code).toContain(`import("virtual:designer-map/notes/${i}")`);
    expect(code).toContain('export const loadNotesShard');
  });
});
