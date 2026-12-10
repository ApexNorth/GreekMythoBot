/**
 * Unit tests for soundEffects.js: effects play at a set volume through Alex's playSound, the
 * on/off switch really silences them, and a sound that fails can never break the page.
 * playSound is replaced with a fake, so no audio plays. Run them with: npm test
 */
import {describe, test, expect, vi, beforeEach} from 'vitest';
import {playEffect, setSoundOn, soundIsOn, EFFECT_VOLUME} from './soundEffects.js';
import {playSound} from '../sound.jsx';

// Replace Alex's playSound with a fake, so we can see what would have played
vi.mock('../sound.jsx', () => ({playSound: vi.fn(() => Promise.resolve())}));

describe('playEffect', () => {
  beforeEach(() => {
    playSound.mockClear();
    setSoundOn(true);
  });

  test('plays the named sound at the effect volume', () => {
    playEffect('clouds');
    expect(playSound).toHaveBeenCalledWith('clouds', {volume: EFFECT_VOLUME});
  });

  test('the volume is quieter than full', () => {
    expect(EFFECT_VOLUME).toBeGreaterThan(0);
    expect(EFFECT_VOLUME).toBeLessThan(1);
  });

  test('plays nothing when sound is switched off', () => {
    setSoundOn(false);
    playEffect('clouds');
    expect(playSound).not.toHaveBeenCalled();
  });

  test('plays again once sound is switched back on', () => {
    setSoundOn(false);
    setSoundOn(true);
    playEffect('gift');
    expect(playSound).toHaveBeenCalledTimes(1);
  });

  test('does not throw if the sound fails to play', () => {
    playSound.mockImplementationOnce(() => Promise.reject(new Error('blocked')));
    expect(() => playEffect('clouds')).not.toThrow();
  });

  test('does not throw if playSound itself breaks', () => {
    playSound.mockImplementationOnce(() => {throw new Error('broken');});
    expect(() => playEffect('clouds')).not.toThrow();
  });
});

describe('the on/off switch', () => {
  test('starts on', async () => {
    vi.resetModules();
    const fresh = await import('./soundEffects.js');
    expect(fresh.soundIsOn()).toBe(true);
  });

  // Only a real true turns sound on, so an odd value can't switch it on by accident
  test.each([
    [true, true],
    [false, false],
    ['yes', false],
    [undefined, false],
  ])('setSoundOn(%s) gives %s', (value, expected) => {
    setSoundOn(value);
    expect(soundIsOn()).toBe(expected);
  });
});
