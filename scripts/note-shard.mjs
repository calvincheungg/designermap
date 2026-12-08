/**
 * Which description download holds a record's notes. Shared by the build
 * (scripts/split-notes.mjs) and the page (src/ui/use-notes.ts), so both agree.
 */
export const NOTE_SHARDS = 32;

/** A stable shard number in [0, NOTE_SHARDS) for an id (FNV-1a). */
export function noteShard(id) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < id.length; i++) hash = Math.imul(hash ^ id.charCodeAt(i), 0x01000193);
  return (hash >>> 0) % NOTE_SHARDS;
}
