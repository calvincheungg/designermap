/**
 * Production builds move the `notes` of houses and designers (about 900 KB of
 * text that only Properties shows) out of the data modules and into
 * NOTE_SHARDS separate downloads, which src/data/notes.ts loads one at a time:
 * a record's shard is noteShard(id) (scripts/note-shard.mjs).
 *
 * Only a record's own string `notes` move; nested notes (on a tenure, say) and
 * anything that isn't plain text stay where they are, and the page reads those
 * from the record.
 */
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { parseSync } from 'vite';
import { NOTE_SHARDS, noteShard } from './note-shard.mjs';

/** The text of a string literal, a template without values, or those joined with +. */
function textOf(node) {
  if (node.type === 'Literal' && typeof node.value === 'string') return node.value;
  if (node.type === 'TemplateLiteral' && !node.expressions.length) return node.quasis[0].value.cooked;
  if (node.type === 'BinaryExpression' && node.operator === '+') {
    const left = textOf(node.left), right = textOf(node.right);
    return left === undefined || right === undefined ? undefined : left + right;
  }
  return undefined;
}
const keyOf = (property) => property.type !== 'Property' || property.computed ? undefined : property.key.name ?? property.key.value;
const unwrap = (node) => { while (node && /^(TS\w+Expression|ParenthesizedExpression)$/.test(node.type)) node = node.expression; return node; };

/** Split `export const <name> = { id: { notes: '…' } }`: the code without those notes, and the notes by id. */
export function splitNotes(code, name) {
  const { program } = parseSync(`${name}.ts`, code);
  const notes = {};
  const cuts = [];
  for (const statement of program.body) {
    const declaration = statement.type === 'ExportNamedDeclaration' ? statement.declaration : statement;
    if (declaration?.type !== 'VariableDeclaration') continue;
    for (const { id, init } of declaration.declarations) {
      const records = unwrap(init);
      if (id.name !== name || records?.type !== 'ObjectExpression') continue;
      for (const record of records.properties) {
        const fields = unwrap(record.value);
        if (keyOf(record) === undefined || fields?.type !== 'ObjectExpression') continue;
        for (const field of fields.properties) {
          const text = keyOf(field) === 'notes' ? textOf(unwrap(field.value)) : undefined;
          if (text === undefined) continue;
          notes[keyOf(record)] = text;
          const comma = /^\s*,/.exec(code.slice(field.end));
          cuts.push([field.start, field.end + (comma ? comma[0].length : 0)]);
        }
      }
    }
  }
  let output = '', at = 0;
  for (const [from, to] of cuts.sort((a, b) => a[0] - b[0])) { output += code.slice(at, from); at = to; }
  return { code: output + code.slice(at), notes };
}

const RECORDS = /\/src\/data\/(houses|designers)\.ts$/;
const NOTES = /\/src\/data\/notes\.ts$/;
const SHARD = 'virtual:designer-map/notes/';
const RESOLVED = '\0designer-map-notes-';

/** Every description, grouped by shard: `[{ houses, designers }, …]`, NOTE_SHARDS long. */
export function shardNotes(all) {
  const shards = Array.from({ length: NOTE_SHARDS }, () => ({ houses: {}, designers: {} }));
  for (const kind of ['houses', 'designers']) {
    for (const [id, text] of Object.entries(all[kind])) shards[noteShard(id)][kind][id] = text;
  }
  return shards;
}

/** The production notes.ts: one dynamic import per shard. */
export const notesModule = () => `const shards = [${Array.from({ length: NOTE_SHARDS }, (_, i) => `() => import(${JSON.stringify(SHARD + i)})`).join(', ')}];
export const loadNotesShard = (shard) => shards[shard]().then((module) => module.default);`;

/** Vite plugin: applies splitNotes during `vite build`. */
export function splitNotesPlugin() {
  let root = process.cwd();
  let shards;
  const files = () => ['houses', 'designers'].map((name) => [name, resolve(root, `src/data/${name}.ts`)]);
  return {
    name: 'designer-map:split-notes',
    apply: 'build',
    enforce: 'pre',
    configResolved(config) { root = config.root; },
    buildStart() { shards = undefined; },
    resolveId(id) { return id.startsWith(SHARD) ? RESOLVED + id.slice(SHARD.length) : null; },
    async load(id) {
      if (!id.startsWith(RESOLVED)) return null;
      if (!shards) {
        const all = {};
        for (const [name, path] of files()) all[name] = splitNotes(await readFile(path, 'utf8'), name).notes;
        shards = shardNotes(all);
      }
      for (const [, path] of files()) this.addWatchFile(path);
      // A JSON string parses faster than the same object as code.
      return { code: `export default JSON.parse(${JSON.stringify(JSON.stringify(shards[Number(id.slice(RESOLVED.length))]))});`, map: null };
    },
    transform(code, id) {
      const file = id.split('?')[0];
      const records = RECORDS.exec(file);
      if (records) return { code: splitNotes(code, records[1]).code, map: null };
      return NOTES.test(file) ? { code: notesModule(), map: null } : null;
    },
  };
}
