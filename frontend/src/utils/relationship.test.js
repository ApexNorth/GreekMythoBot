/**
 * Unit tests for describeRelationship: the words shown for Zeus's favour on the chat page,
 * the Quiz and the Profile. The groups (0, 1-33, 34-66, 67-100) are the same ones Nick's
 * chat server uses, so the page and Zeus's replies always agree. Run them with: npm test
 */
import {describe, test, expect} from 'vitest';
import {describeRelationship} from './relationship.js';

describe('describeRelationship', () => {
  test('says "Not met yet" when the server sent no favour for the god', () => {
    expect(describeRelationship(undefined)).toEqual({word: 'Not met yet', mood: 'new'});
  });

  // Boundaries: test both sides of every edge between two groups
  test.each([
    [0, "Angry: won't talk to you", 'angry'],
    [1, 'Dislikes you', 'dislike'],
    [33, 'Dislikes you', 'dislike'],
    [34, 'Neutral', 'neutral'],
    [50, 'Neutral', 'neutral'],
    [66, 'Neutral', 'neutral'],
    [67, 'Likes you', 'like'],
    [100, 'Likes you', 'like'],
  ])('favour %i gives "%s"', (favour, word, mood) => {
    expect(describeRelationship(favour)).toEqual({word, mood});
  });

  // Outside 0-100 shouldn't happen, but the page mustn't show nonsense if it does (NFR-12)
  test('treats favour below 0 as angry', () => {
    expect(describeRelationship(-5).mood).toBe('angry');
  });

  test('treats favour above 100 as liking you', () => {
    expect(describeRelationship(150).mood).toBe('like');
  });
});
