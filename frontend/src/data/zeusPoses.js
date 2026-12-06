import { describeRelationship } from '../utils/relationship.js';
import zeusFigure from '../assets/backgrounds/zeus/zeus-character.webp';

/**
 * Zeus's poses on the chat page. PLACEHOLDERS: every pose uses today's Zeus picture until the new art
 * is ready. To add a real pose, import its picture (e.g. zeus-happy.webp) and put it in `picture`.
 */
export const zeusPoses = {
  thinking: { picture: zeusFigure },
  happy: { picture: zeusFigure },
  neutral: { picture: zeusFigure },
  annoyed: { picture: zeusFigure },
  angry: { picture: zeusFigure },
};

/** Which pose matches the player's favour (0-100), using the same groups as everywhere else. Unknown favour = neutral. */
export function poseForFavour(favor) {
  if (typeof favor !== 'number') return 'neutral';

  const mood = describeRelationship(favor).mood;
  if (mood === 'like') return 'happy';
  if (mood === 'dislike') return 'annoyed';
  if (mood === 'angry') return 'angry';
  return 'neutral';
}
