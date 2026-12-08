import type { Plugin } from 'vite';

export function splitNotes(code: string, name: string): { code: string; notes: Record<string, string> };
export function splitNotesPlugin(): Plugin;

type Notes = { houses: Record<string, string>; designers: Record<string, string> };
export function shardNotes(all: Notes): Notes[];
export function notesModule(): string;
