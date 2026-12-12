/**
 * @module frontend/src/components/FavourChange
 * @description The favour change (for example "+12") that floats up next to Zeus's favour (FE-46).
 */

import {useState} from 'react';
import './FavourChange.css';

/** How a change reads, e.g. 12 -> '+12', -3 -> '−3' (a real minus sign). */
function changeText(change){
  return change > 0 ? `+${change}` : `−${Math.abs(change)}`;
}

/**
 * A small "+5" or "−3" that floats up and fades next to a favour number whenever favour changes,
 * so players see what their actions did. Decoration only: the page already says the new favour in words.
 */
function FavourChange({favour}){
  const [previous, setPrevious] = useState(favour);
  const [shown, setShown] = useState(null);

  // Compare with the last favour while rendering (React's way to react to a changed prop without an effect)
  if (favour !== previous) {
    setPrevious(favour);
    if (typeof favour === 'number' && typeof previous === 'number') {
      setShown({change: favour - previous, count: shown ? shown.count + 1 : 1});
    }
  }

  if (!shown || shown.change === 0) {return null;}
  return (
    // The key restarts the animation for each new change
    <span
      key={shown.count}
      className={`favour-change ${shown.change > 0 ? 'favour-change-up' : 'favour-change-down'}`}
      aria-hidden="true"
    >
      {changeText(shown.change)}
    </span>
  );
}

export default FavourChange;
