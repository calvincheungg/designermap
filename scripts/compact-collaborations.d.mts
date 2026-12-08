import type { Plugin } from 'vite';

export interface SourceRelease { id: string; houses: string[]; year: number; extra: Record<string, unknown> }
export function readCollaborations(code: string): SourceRelease[];
export function compactIds(releases: readonly { houses: readonly string[]; year: number }[]): string[];
export function compactModule(code: string): string;
export function compactCollaborationsPlugin(): Plugin;
