/**
 * Production builds rewrite src/data/collaborations.ts as compact JSON tables:
 * a list of house ids, then one `[year, houseIndex, …]` row per release. The
 * hand-written camelCase keys were most of that download and the page never
 * shows them, so the built page derives each id from its content instead:
 * `<year>:<house>+<house>`, with `#2`, `#3`… for a repeat pairing in one year.
 * That keeps ids (which the Spreadsheet remembers hidden rows by) stable as
 * releases are added. Development and tests keep the source ids.
 *
 * Fields other than houses, year and sources (a few names and notes) travel
 * in a side table. Anything not written as plain literals fails the build.
 */
import { parseSync } from 'vite';

const unwrap = (node) => { while (node && /^(TS\w+Expression|ParenthesizedExpression)$/.test(node.type)) node = node.expression; return node; };
const keyOf = (property) => property.type !== 'Property' || property.computed ? undefined : property.key.name ?? property.key.value;
function literal(node) {
  node = unwrap(node);
  if (node.type === 'Literal' && (typeof node.value === 'string' || typeof node.value === 'number' || typeof node.value === 'boolean')) return node.value;
  if (node.type === 'TemplateLiteral' && !node.expressions.length) return node.quasis[0].value.cooked;
  if (node.type === 'ArrayExpression') return node.elements.map(literal);
  throw new Error(`compact-collaborations: expected a plain literal, found ${node.type} at ${node.start}`);
}

/** The releases of collaborations.ts, in source order: `{ id, houses, year, extra }`. */
export function readCollaborations(code) {
  const { program } = parseSync('collaborations.ts', code);
  for (const statement of program.body) {
    const declaration = statement.type === 'ExportNamedDeclaration' ? statement.declaration : undefined;
    if (declaration?.type !== 'VariableDeclaration') continue;
    for (const { id, init } of declaration.declarations) {
      const records = unwrap(init);
      if (id.name !== 'collaborations' || records?.type !== 'ObjectExpression') continue;
      return records.properties.map((record) => {
        const fields = unwrap(record.value);
        if (keyOf(record) === undefined || fields?.type !== 'ObjectExpression') throw new Error(`compact-collaborations: unexpected record at ${record.start}`);
        const release = { id: keyOf(record), houses: undefined, year: undefined, extra: {} };
        for (const field of fields.properties) {
          const key = keyOf(field);
          if (key === undefined) throw new Error(`compact-collaborations: unexpected field in ${release.id}`);
          if (key === 'sources') continue;
          const value = literal(field.value);
          if (key === 'houses' || key === 'year') release[key] = value; else release.extra[key] = value;
        }
        if (!Array.isArray(release.houses) || typeof release.year !== 'number') throw new Error(`compact-collaborations: ${release.id} needs houses and a year`);
        return release;
      });
    }
  }
  throw new Error('compact-collaborations: no `export const collaborations = { … }` found');
}

/** The content-derived ids the built page gives releases, in order. Kept in step with compactModule. */
export function compactIds(releases) {
  const seen = new Map();
  return releases.map(({ houses, year }) => {
    const base = `${year}:${houses.join('+')}`;
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    return n > 1 ? `${base}#${n}` : base;
  });
}

/** The production module: the same `collaborations` record, from compact tables. */
export function compactModule(code) {
  const releases = readCollaborations(code);
  const houses = [...new Set(releases.flatMap((release) => release.houses))];
  const index = new Map(houses.map((id, i) => [id, i]));
  const rows = releases.map((release) => [release.year, ...release.houses.map((id) => index.get(id))]);
  const extras = Object.fromEntries(releases.flatMap((release, i) => Object.keys(release.extra).length ? [[i, release.extra]] : []));
  const json = (value) => JSON.stringify(JSON.stringify(value));
  // A JSON string parses faster than the same object as code.
  return `const H = JSON.parse(${json(houses)});
const R = JSON.parse(${json(rows)});
const X = JSON.parse(${json(extras)});
const seen = new Map();
export const collaborations = {};
R.forEach((row, i) => {
  const houses = row.slice(1).map((h) => H[h]);
  const base = row[0] + ':' + houses.join('+');
  const n = (seen.get(base) ?? 0) + 1;
  seen.set(base, n);
  collaborations[n > 1 ? base + '#' + n : base] = { houses, year: row[0], ...X[i] };
});`;
}

const FILE = /\/src\/data\/collaborations\.ts$/;

/** Vite plugin: applies compactModule during `vite build`. */
export function compactCollaborationsPlugin() {
  return {
    name: 'designer-map:compact-collaborations',
    apply: 'build',
    enforce: 'pre',
    transform(code, id) {
      return FILE.test(id.split('?')[0]) ? { code: compactModule(code), map: null } : null;
    },
  };
}
