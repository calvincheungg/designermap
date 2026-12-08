import { useEffect, useState } from 'react';
import { loadNotesShard, type NotesShard } from '../data/notes';
import { noteShard } from '../../scripts/note-shard.mjs';

const loaded = new Map<number, NotesShard>();
const pending = new Map<number, Promise<NotesShard>>();

/** Fetch the descriptions download that holds `id` (see data/notes.ts). A failure is tried again next time. */
function loadNotes(id: string): Promise<NotesShard> {
  const shard = noteShard(id);
  let request = pending.get(shard);
  if (!request) {
    request = loadNotesShard(shard).then(
      (notes) => { loaded.set(shard, notes); return notes; },
      (error: unknown) => { pending.delete(shard); throw error; });
    pending.set(shard, request);
  }
  return request;
}

/** A brand's or designer's description: on its record in development, downloaded separately in production. */
export function useNotes(kind: keyof NotesShard, id: string, onRecord: string | undefined): string | undefined {
  const [, redraw] = useState(0);
  const shard = loaded.get(noteShard(id));
  const waiting = onRecord === undefined && !shard;
  useEffect(() => {
    if (!waiting) return;
    let open = true;
    loadNotes(id).then(() => { if (open) redraw((n) => n + 1); }, () => { /* no description this time */ });
    return () => { open = false; };
  }, [waiting, id]);
  return onRecord ?? (shard && Object.hasOwn(shard[kind], id) ? shard[kind][id] : undefined);
}
