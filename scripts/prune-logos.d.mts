import type { Plugin } from 'vite';

export function replacedLogos(manifest: Record<string, { file: string | null }>): string[];
export function pruneLogosPlugin(): Plugin;
