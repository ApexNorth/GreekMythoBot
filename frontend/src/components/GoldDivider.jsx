/**
 * @module frontend/src/components/GoldDivider
 * @description Gold divider with a star, placed under a heading (decoration only).
 */

import dividers from '../data/dividers.js';
import './GoldDivider.css';

/** Two of Nora's gold dividers facing a star, under a heading (decoration only). kind = which age's divider. */
function GoldDivider({kind = 'olympians'}){
  return (
    <div className="gold-divider" aria-hidden="true">
      <img src={dividers[kind]} alt="" width="240" height="28"/>
      <span>✦</span>
      <img src={dividers[kind]} alt="" width="240" height="28"/>
    </div>
  );
}

export default GoldDivider;
