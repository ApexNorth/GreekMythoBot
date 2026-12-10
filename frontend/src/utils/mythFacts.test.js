/**
 * Unit tests for mythFacts.js: the facts come from the quizzes, and "Another fact" never repeats the
 * fact on screen. Run them with: npm test
 */
import {describe, test, expect} from 'vitest';
import {allFacts, pickFact} from './mythFacts.js';

describe('allFacts', () => {
  test('there is one fact for every quiz question (18 gods x 4)', () => {
    expect(allFacts()).toHaveLength(72);
  });

  test('each fact has its god (with a capital letter), question and right answer', () => {
    const fact = allFacts().find((item) => item.god === 'Zeus');
    expect(fact.question).toMatch(/\?$/);
    expect(fact.answer.length).toBeGreaterThan(0);
    expect(fact.text.length).toBeGreaterThan(10);
  });

  test('the answer is the right choice, not the first one', () => {
    const quizList = {hermes: {questions: [{question: 'What did Hermes wear?', choices: ['A crown', 'Winged sandals'], answer: 1, fact: 'They let him fly.'}]}};
    expect(allFacts(quizList)).toEqual([{god: 'Hermes', question: 'What did Hermes wear?', answer: 'Winged sandals', text: 'They let him fly.'}]);
  });

  test('questions with no fact, an empty fact, a missing answer or junk are skipped', () => {
    const good = {question: 'Who?', choices: ['Hermes'], answer: 0, fact: 'He wore winged sandals.'};
    const quizList = {
      hermes: {questions: [good, {...good, fact: '   '}, {...good, answer: 5}, {fact: 'No question'}, {}, null]},
      broken: {questions: 'not a list'},
      empty: null,
    };
    expect(allFacts(quizList)).toHaveLength(1);
  });
});

describe('pickFact', () => {
  test('with no facts there is nothing to pick', () => {
    expect(pickFact(0)).toBe(-1);
    expect(pickFact(undefined)).toBe(-1);
  });

  test('with one fact it is always that one', () => {
    expect(pickFact(1, 0)).toBe(0);
  });

  test('the first pick can be any fact', () => {
    expect(pickFact(5, -1, () => 0)).toBe(0);
    expect(pickFact(5, -1, () => 0.99)).toBe(4);
  });

  // Whatever the random number, the new fact is never the one already showing
  test.each([0, 0.2, 0.5, 0.75, 0.999])('random %s never repeats the current fact', (number) => {
    for (let current = 0; current < 5; current++) {
      const next = pickFact(5, current, () => number);
      expect(next).not.toBe(current);
      expect(next).toBeGreaterThanOrEqual(0);
      expect(next).toBeLessThan(5);
    }
  });

  test('a random number of exactly 1 still stays in range', () => {
    expect(pickFact(5, 4, () => 1)).toBe(3);
  });
});
