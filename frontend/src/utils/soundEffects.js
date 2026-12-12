/**
 * @module frontend/src/utils/soundEffects
 * @description Plays the sound effects, remembers the on/off setting and picks each god's voice.
 */

// Sound effects for the site, played through Alex's playSound (sound.jsx).
// One switch turns them all on or off, kept only while the page is open (nothing is saved in the browser).
import {playSound} from '../sound.jsx';

/** How loud the effects are, from 0 to 1, so they never drown out the page. */
export const EFFECT_VOLUME = 0.6;

let isSoundOn = true;

/** Turns every sound effect on (true) or off (false). */
export function setSoundOn(isOn){
  isSoundOn = isOn === true;
}

/** True if sound effects are switched on. */
export function soundIsOn(){
  return isSoundOn;
}

/** Plays one of Alex's sounds by name, e.g. 'clouds', unless sound is switched off. Never throws. */
export function playEffect(name){
  if (!isSoundOn) {return;}
  try {
    playSound(name, {volume: EFFECT_VOLUME}).catch(() => {});
  } catch {
    // A sound that can't play must never stop the page working
  }
}

// Goddesses use Alex's female voice (_f), every other god the male one (_m)
const GODDESSES = ['aphrodite', 'athena', 'rhea', 'themis', 'gaia', 'nyx'];

/** The voice for a god's sounds: 'f' for a goddess, 'm' for everyone else, e.g. 'athena' -> 'f'. */
export function voiceFor(godId){
  return GODDESSES.includes(String(godId).toLowerCase()) ? 'f' : 'm';
}

/** Plays a god's reaction ('approval', 'grunt' or 'thinking') in their own voice. */
export function playGodSound(godId, reaction){
  playEffect(`${reaction}_${voiceFor(godId)}`);
}
