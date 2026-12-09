/**
 * Unit tests for favour.js: favour must always be a whole number from 0 to 100 before it is
 * saved, whatever a quiz or an offering adds or takes away. applyFavourChange talks to the
 * server, so its tests use a pretend server (a fake fetch and a fake updateFavor) to check
 * what it would save, without a real server running. Run them with: npm test
 */
import {describe, test, expect, vi, beforeEach, afterEach} from 'vitest';
import {capFavour, MIN_FAVOUR, MAX_FAVOUR, applyFavourChange} from './favour.js';
import {updateFavor} from '../../../backend/dbquery.js';

// Replace Alex's save helper with a fake, so we can see what would have been saved
vi.mock('../../../backend/dbquery.js', () => ({updateFavor: vi.fn()}));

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

describe('applyFavourChange (with a pretend server)', () => {
  /** Makes the pretend server answer "what is the favour now?" with this reply. */
  function serverSays(rows, ok = true){
    vi.stubGlobal('fetch', vi.fn(async () => ({ok, json: async () => rows})));
  }

  beforeEach(() => {
    vi.mocked(updateFavor).mockReset();
    vi.mocked(updateFavor).mockResolvedValue(true);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test('adds the change to the latest favour, saves it and gives back the new favour', async () => {
    // Arrange: the server says Zeus's favour is 50
    serverSays([{godName: 'Zeus', favor: 50}]);

    // Act: one right answer in Zeus's quiz (+5) for player 16
    const result = await applyFavourChange(16, 6, 5);

    // Assert
    expect(result).toBe(55);
    expect(fetch).toHaveBeenCalledWith('/api/user/userRelationship?userID=16&godID=6');
    expect(updateFavor).toHaveBeenCalledWith({favor: 55, userID: 16, godID: 6});
  });

  test('never saves more than 100', async () => {
    serverSays([{favor: 98}]);
    expect(await applyFavourChange(16, 6, 5)).toBe(100);
    expect(updateFavor).toHaveBeenCalledWith({favor: 100, userID: 16, godID: 6});
  });

  test('never saves less than 0', async () => {
    serverSays([{favor: 2}]);
    expect(await applyFavourChange(16, 6, -3)).toBe(0);
    expect(updateFavor).toHaveBeenCalledWith({favor: 0, userID: 16, godID: 6});
  });

  test('saves nothing if the server can\'t say what the favour is now', async () => {
    serverSays([], false);
    expect(await applyFavourChange(16, 6, 5)).toBeNull();
    expect(updateFavor).not.toHaveBeenCalled();
  });

  test('saves nothing if the favour in the reply isn\'t a number', async () => {
    serverSays([{favor: 'lots'}]);
    expect(await applyFavourChange(16, 6, 5)).toBeNull();
    expect(updateFavor).not.toHaveBeenCalled();
  });

  test('gives null if the server couldn\'t save it, so the page doesn\'t show a favour that wasn\'t saved', async () => {
    serverSays([{favor: 50}]);
    vi.mocked(updateFavor).mockResolvedValue(false);
    expect(await applyFavourChange(16, 6, 5)).toBeNull();
  });

  test('does nothing when nobody is logged in', async () => {
    serverSays([{favor: 50}]);
    expect(await applyFavourChange(null, 6, 5)).toBeNull();
    expect(fetch).not.toHaveBeenCalled();
  });

  test('does nothing when the change isn\'t a number', async () => {
    serverSays([{favor: 50}]);
    expect(await applyFavourChange(16, 6, NaN)).toBeNull();
    expect(fetch).not.toHaveBeenCalled();
  });
});
