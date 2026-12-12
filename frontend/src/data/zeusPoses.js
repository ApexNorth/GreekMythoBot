/**
 * @module frontend/src/data/zeusPoses
 * @description Zeus's pictures for each mood and the thinking pose, and which one his favour shows (FE-43).
 */

import { describeRelationship } from '../utils/relationship.js';
// Zeus's pictures: assets/backgrounds/zeus/zeus-<pose>-<frame>.webp, e.g. zeus-happy-1.webp
const framePictures = import.meta.glob('../assets/backgrounds/zeus/zeus-*-[123].webp', { eager: true, import: 'default' });

/** The 3 frames of one pose, in order: 1 = standing still, 2 and 3 = the gesture. */
function framesFor(pose) {
  return [1, 2, 3].map((frame) => framePictures[`../assets/backgrounds/zeus/zeus-${pose}-${frame}.webp`]);
}

/**
 * Zeus's poses on the chat page, each with its own gesture: thinking strokes his beard, happy opens his
 * arms, neutral explains with an open palm, annoyed wags a finger, angry raises a thunderbolt.
 * The 3 frames play in turn while he talks (or thinks).
 */
export const zeusPoses = {
  thinking: { frames: framesFor('thinking') },
  happy: { frames: framesFor('happy') },
  neutral: { frames: framesFor('neutral') },
  annoyed: { frames: framesFor('annoyed') },
  angry: { frames: framesFor('angry') },
};

// The order the frames play in while Zeus talks: still, arm halfway, arm up, arm halfway, and round again
export const TALKING_FRAMES = [0, 1, 2, 1];

/** Which pose matches the player's favour (0-100), using the same groups as everywhere else. Unknown favour = neutral. */
export function poseForFavour(favor) {
  if (typeof favor !== 'number') return 'neutral';

  const mood = describeRelationship(favor).mood;
  if (mood === 'like') return 'happy';
  if (mood === 'dislike') return 'annoyed';
  if (mood === 'angry') return 'angry';
  return 'neutral';
}
