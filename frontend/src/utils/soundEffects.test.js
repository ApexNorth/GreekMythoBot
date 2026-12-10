/**
 * Unit tests for soundEffects.js: effects play at a set volume through Alex's playSound, the
 * on/off switch really silences them, and a sound that fails can never break the page.
 * playSound is replaced with a fake, so no audio plays. Run them with: npm test
 */
import {describe, test, expect, vi, beforeEach} from 'vitest';
import {playEffect, setSoundOn, soundIsOn, EFFECT_VOLUME, voiceFor, playGodSound} from './soundEffects.js';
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

describe('voiceFor', () => {
  // The six goddesses with a quiz use the female voice
  test.each(['aphrodite', 'athena', 'rhea', 'themis', 'gaia', 'nyx'])('%s is f', (god) => {
    expect(voiceFor(god)).toBe('f');
  });

  test.each(['zeus', 'poseidon', 'kronos', 'chaos', 'ouranos'])('%s is m', (god) => {
    expect(voiceFor(god)).toBe('m');
  });

  test('a capital letter makes no difference', () => {
    expect(voiceFor('Athena')).toBe('f');
  });

  // Anything odd falls back to the male voice instead of a sound that doesn't exist
  test.each([undefined, null, '', 42])('%s gives m', (value) => {
    expect(voiceFor(value)).toBe('m');
  });
});

describe('playGodSound', () => {
  beforeEach(() => {
    playSound.mockClear();
    setSoundOn(true);
  });

  test('a goddess approves in the female voice', () => {
    playGodSound('athena', 'approval');
    expect(playSound).toHaveBeenCalledWith('approval_f', {volume: EFFECT_VOLUME});
  });

  test('a god grunts in the male voice', () => {
    playGodSound('zeus', 'grunt');
    expect(playSound).toHaveBeenCalledWith('grunt_m', {volume: EFFECT_VOLUME});
  });

  test('stays quiet when sound is switched off', () => {
    setSoundOn(false);
    playGodSound('zeus', 'thinking');
    expect(playSound).not.toHaveBeenCalled();
  });
});
