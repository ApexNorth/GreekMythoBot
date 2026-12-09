/**
 * Unit tests for capFavour: favour must always be a whole number from 0 to 100 before it is
 * saved, whatever a quiz or an offering adds or takes away. Run them with: npm test
 */
import {describe, test, expect} from 'vitest';
import {capFavour, MIN_FAVOUR, MAX_FAVOUR} from './favour.js';

describe('capFavour', () => {
  test('the limits are 0 and 100', () => {
    expect([MIN_FAVOUR, MAX_FAVOUR]).toEqual([0, 100]);
  });

  test('leaves a normal favour alone', () => {
    expect(capFavour(50)).toBe(50);
  });

  // Boundaries: on the limits stays the same, just past them is pulled back
  test.each([
    [-1, 0],
    [0, 0],
    [100, 100],
    [101, 100],
  ])('%i becomes %i', (value, expected) => {
    expect(capFavour(value)).toBe(expected);
  });

  test('a big offering can\'t push favour past 100', () => {
    // Arrange: favour 90, then a gift worth 95 from Zeus's own group
    const favour = 90;
    const giftValue = 95;

    // Act
    const result = capFavour(favour + giftValue);

    // Assert
    expect(result).toBe(100);
  });

  test('a wrong-group offering can\'t push favour below 0', () => {
    expect(capFavour(10 - 95)).toBe(0);
  });

  test('rounds to a whole number, because the database stores whole numbers', () => {
    expect(capFavour(49.4)).toBe(49);
    expect(capFavour(49.6)).toBe(50);
  });
});
