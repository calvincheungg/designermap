import { describe, expect, it } from 'vitest';
import { getHouse } from '../data';
import { choicesFor, newRound, ROUND_LENGTH, TRIVIA_QUESTIONS } from './trivia-questions';

describe('Fashion Trivia questions', () => {
  it('has enough distinct questions for varied rounds', () => {
    expect(TRIVIA_QUESTIONS.length).toBeGreaterThanOrEqual(ROUND_LENGTH * 4);
    expect(new Set(TRIVIA_QUESTIONS.map((q) => q.id)).size).toBe(TRIVIA_QUESTIONS.length);
    expect(new Set(TRIVIA_QUESTIONS.map((q) => q.question)).size).toBe(TRIVIA_QUESTIONS.length);
  });
  it('gives every question four different choices, a fact and a brand on the map', () => {
    for (const q of TRIVIA_QUESTIONS) {
      const choices = [q.answer, ...q.wrong].map((choice) => choice.trim().toLowerCase());
      expect(new Set(choices).size, q.id).toBe(4);
      expect(choices.every(Boolean), q.id).toBe(true);
      expect(q.question.endsWith('?'), q.id).toBe(true);
      expect(q.fact.length, q.id).toBeGreaterThan(20);
      expect(getHouse(q.house), q.id).toBeTruthy();
    }
  });
  it('deals rounds of distinct questions with all four choices shuffled', () => {
    const round = newRound();
    expect(round).toHaveLength(ROUND_LENGTH);
    expect(new Set(round).size).toBe(ROUND_LENGTH);
    for (const q of round) expect([...choicesFor(q)].sort()).toEqual([q.answer, ...q.wrong].sort());
  });
});
