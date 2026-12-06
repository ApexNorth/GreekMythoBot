import { describeRelationship } from '../utils/relationship.js';
import zeusFigure from '../assets/backgrounds/zeus/zeus-character.webp';

/**
 * Zeus's poses on the chat page. Each pose has 3 frames: frame 1 is him standing still, frames 2 and 3
 * move his arm, and they play in turn while he talks (or thinks). PLACEHOLDERS: every frame uses today's
 * Zeus picture until the new art is ready. To add the real art, import the 3 frames of a pose
 * (e.g. zeus-happy-1.webp, -2, -3) and put them in its `frames` list, in that order.
 */
export const zeusPoses = {
  thinking: { frames: [zeusFigure, zeusFigure, zeusFigure] },
  happy: { frames: [zeusFigure, zeusFigure, zeusFigure] },
  neutral: { frames: [zeusFigure, zeusFigure, zeusFigure] },
  annoyed: { frames: [zeusFigure, zeusFigure, zeusFigure] },
  angry: { frames: [zeusFigure, zeusFigure, zeusFigure] },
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
