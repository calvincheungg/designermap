import { describe, expect, it } from 'vitest';
import { designers, getHouse, houses } from '../data';
import { tipFacts } from './tips';

describe('Tip of the Day facts', () => {
  const tips = tipFacts();
  it('has a good number of distinct tips', () => {
    expect(tips.length).toBeGreaterThanOrEqual(10);
    expect(new Set(tips.map((tip) => tip.id)).size).toBe(tips.length);
  });
  it('links every tip to at least one brand', () => {
    for (const tip of tips) expect(tip.parts.some((part) => typeof part !== 'string' && part.kind === 'house'), tip.id).toBe(true);
  });
  it('links only brands, never designers or places', () => {
    for (const tip of tips) for (const part of tip.parts) if (typeof part !== 'string') expect(part.kind, tip.id).toBe('house');
  });
  it('links every brand from the map that a tip names', () => {
    // Words that are also a profile's name but mean something else in a tip.
    const notNames: Record<string, readonly string[]> = { 'new-look': ['newLook'], 'westwood-obe': ['palace'], 'paul-frank-name': ['julius'], 'burton-bulgari': ['burton'], 'safety-pin-dress': ['hurley'], mondrian: ['piet'], 'liberty-warships': ['tudor'], 'snow-peak': ['sanjo'], 'hope-diamond-mail': ['hope'], 'wrap-dress': ['chanel'], 'js-wings': ['forum'], 'g-star-name': ['elwood'], 'lombardi-trophy': ['vince'], 'wool-prize': ['saintLaurent'], 'battle-of-versailles': ['palace'], 'rue-lepic': ['newLook'] };
    // Designers are plain text: a designer's full name (Raf Simons, Ralph Lauren) means the person, not their brand.
    const people = designers.map((person) => person.name).sort((a, b) => b.length - a.length);
    const names = houses.filter((item) => item.name.length >= 4)
      .map((item) => ({ id: item.id, pattern: new RegExp(`(^|[^\\p{L}])${item.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^\\p{L}])`, 'u') }));
    const missing = tips.flatMap((tip) => {
      const linked = new Set(tip.parts.flatMap((part) => typeof part === 'string' ? [] : [part.id]));
      const text = people.reduce((rest, name) => rest.replaceAll(name, ' '), tip.parts.filter((part): part is string => typeof part === 'string').join(' '));
      return names.filter(({ id, pattern }) => !linked.has(id) && !notNames[tip.id]?.includes(id) && pattern.test(text)).map(({ id }) => `${tip.id}: ${id}`);
    });
    expect(missing).toEqual([]);
  });
  it('links only to things that exist', () => {
    for (const tip of tips) for (const part of tip.parts) {
      if (typeof part === 'string') continue;
      expect(getHouse(part.id), `${tip.id}: ${part.kind} ${part.id}`).toBeTruthy();
    }
  });
});
