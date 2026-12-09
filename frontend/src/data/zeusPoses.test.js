/**
 * Unit tests for poseForFavour: which picture of Zeus matches his favour on the chat page and
 * the Profile, and for the pose pictures themselves (every pose needs its 3 frames, or Zeus
 * would vanish while he talks). Run them with: npm test
 */
import {describe, test, expect} from 'vitest';
import {poseForFavour, zeusPoses, TALKING_FRAMES} from './zeusPoses.js';

describe('poseForFavour', () => {
  // Boundaries: the same edges as the favour words (0, 33/34, 66/67)
  test.each([
    [0, 'angry'],
    [1, 'annoyed'],
    [33, 'annoyed'],
    [34, 'neutral'],
    [66, 'neutral'],
    [67, 'happy'],
    [100, 'happy'],
  ])('favour %i shows the %s pose', (favour, pose) => {
    expect(poseForFavour(favour)).toBe(pose);
  });

  // Before the favour has loaded, or if the server sends something odd, Zeus stays neutral (NFR-12)
  test.each([
    ['nothing yet', undefined],
    ['an empty value', null],
    ['a number written as text', '80'],
  ])('shows the neutral pose for %s', (_reason, favour) => {
    expect(poseForFavour(favour)).toBe('neutral');
  });
});

describe('zeusPoses pictures', () => {
  test('has all five poses', () => {
    expect(Object.keys(zeusPoses).sort()).toEqual(['angry', 'annoyed', 'happy', 'neutral', 'thinking']);
  });

  test.each(Object.keys(zeusPoses))('the %s pose has 3 pictures that all exist', (pose) => {
    const frames = zeusPoses[pose].frames;
    expect(frames).toHaveLength(3);
    frames.forEach((picture) => expect(picture).toEqual(expect.any(String)));
  });

  test('the talking order only uses frames 0, 1 and 2', () => {
    TALKING_FRAMES.forEach((frame) => expect([0, 1, 2]).toContain(frame));
  });
});
