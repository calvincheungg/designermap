/**
 * Brand and designer descriptions, by id. In development and tests `notes`
 * stay on the records and this loads nothing. Production builds move them out
 * of the data modules into NOTE_SHARDS small downloads (scripts/split-notes.mjs),
 * so opening one Properties window fetches only the shard holding its id
 * (scripts/note-shard.mjs).
 */
export interface NotesShard {
  houses: Readonly<Record<string, string>>;
  designers: Readonly<Record<string, string>>;
}

/** Production builds replace this module with one whose loader downloads the shard. */
export const loadNotesShard = (_shard: number): Promise<NotesShard> => Promise.resolve({ houses: {}, designers: {} });
