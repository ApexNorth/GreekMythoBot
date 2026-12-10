/**
 * Unit tests for the profile pictures. The pages use names like 'phoenix', but the database
 * stores a number (user.avatar: 0 = owl ... 5 = phoenix), so the two must always convert the
 * same way, and anything unexpected from the server must fall back to the owl (NFR-12).
 * Run them with: npm test
 */
import {describe, test, expect} from 'vitest';
import {
  avatars, DEFAULT_AVATAR, isAvatar, avatarToNumber, avatarFromNumber, avatarPicture, avatarName,
} from './avatars.js';

describe('the six pictures', () => {
  test('there are six, numbered 0 to 5 with no gaps or repeats', () => {
    expect(avatars.map((avatar) => avatar.number)).toEqual([0, 1, 2, 3, 4, 5]);
  });

  test('new players start with the owl, which the database stores as 0', () => {
    expect(DEFAULT_AVATAR).toBe('owl');
    expect(avatarToNumber(DEFAULT_AVATAR)).toBe(0);
  });

  test.each(avatars.map((avatar) => avatar.id))('%s survives being saved and loaded again', (id) => {
    // Arrange: the number that would be saved in the database
    const saved = avatarToNumber(id);

    // Act: read it back the way the Profile page does
    const loaded = avatarFromNumber(saved);

    // Assert
    expect(loaded).toBe(id);
  });
});

describe('converting', () => {
  test('phoenix is 5 and 5 is phoenix', () => {
    expect(avatarToNumber('phoenix')).toBe(5);
    expect(avatarFromNumber(5)).toBe('phoenix');
  });

  test('an unknown picture name is saved as the owl (0)', () => {
    expect(avatarToNumber('zeus')).toBe(0);
  });

  // Anything the server might send that isn't 0-5 as a number
  test.each([
    ['6 (one past the last)', 6],
    ['-1', -1],
    ['nothing', undefined],
    ['an empty value', null],
    ['a number written as text', '5'],
  ])('%s from the server shows the owl', (_reason, value) => {
    expect(avatarFromNumber(value)).toBe('owl');
  });
});

describe('names and pictures', () => {
  test('knows which names are real pictures', () => {
    expect(isAvatar('dolphin')).toBe(true);
    expect(isAvatar('zeus')).toBe(false);
    expect(isAvatar(undefined)).toBe(false);
  });

  test('gives the name shown on the page', () => {
    expect(avatarName('cerberus-pup')).toBe('Cerberus pup');
  });

  test('an unknown picture shows the owl\'s name and picture', () => {
    expect(avatarName('zeus')).toBe('Owl');
    expect(avatarPicture('zeus')).toBe(avatarPicture('owl'));
  });

  test.each(avatars.map((avatar) => avatar.id))('the %s picture file exists', (id) => {
    expect(avatarPicture(id)).toEqual(expect.any(String));
  });
});
