/**
 * After `vite build`, delete the original logos that have a generated
 * thumbnail (src/graph/logo-assets.json): the map, place windows and
 * Properties all show the thumbnail, so only SVGs and logos without one are
 * still requested from logos/. The originals stay in public/logos/.
 */
import { readFile, rm } from 'node:fs/promises';
import { resolve } from 'node:path';

/** The original logo files the page never requests. */
export const replacedLogos = (manifest) => Object.entries(manifest).flatMap(([name, asset]) => asset.file ? [name] : []);

/** Vite plugin: applies the pruning to the build output. */
export function pruneLogosPlugin() {
  let outDir, root;
  return {
    name: 'designer-map:prune-logos',
    apply: 'build',
    configResolved(config) { root = config.root; outDir = resolve(config.root, config.build.outDir); },
    async closeBundle() {
      const manifest = JSON.parse(await readFile(resolve(root, 'src/graph/logo-assets.json'), 'utf8'));
      const names = replacedLogos(manifest);
      await Promise.all(names.map((name) => rm(resolve(outDir, 'logos', name), { force: true })));
      this.info?.(`pruned ${names.length} original logos replaced by thumbnails`);
    },
  };
}
