/**
 * @module frontend/src/sound
 * @description The sound files the site can play, by name, and a helper that plays one.
 */

/*README: Place all sounds into the frontend/public/sound
All Sounds MUST be in .mp3, use online/offline software to convert, don't just change the file extension!
*/

/** Create a key followed by the exact filename of the sound.*/
const soundLib = {
  "test": "test_sound.mp3",
  "clouds": "clouds.mp3",
  "approval_m": "approval_m.mp3",
  "approval_f": "approval_f.mp3",
  "gift": "gift.mp3",
  "grunt_f": "grunt_f.mp3",
  "grunt_m": "grunt_m.mp3",
  "thinking_f": "thinking_f.mp3",
  "thinking_m": "thinking_m.mp3"
}

/**
 * Plays the desired sound or wanrs if the sound cannot be played.
 * @param {string} soundToPlay - The filename of the sound to play.
 * @param {integer} volume - The volume of the sound.
 * @param {boolean} bLoop - Should the sound loop?
 */
export async function playSound(soundToPlay, {volume=1.0,  bLoop = false}) {
  soundToPlay = soundToPlay.toLowerCase();
  if (!(soundToPlay in soundLib)) {
    console.warn('AUDIO: Key does not exist');
    return;
  }

  const beat = new Audio(`/sound/${soundLib[soundToPlay]}`);
  beat.loop = bLoop;
  beat.volume = volume;
  
  try {
    await beat.play();
    console.log("Playing Sound");
  } catch (err) {
    console.error("Playback failed:", err);
  }
}





