/**
 * @module frontend/src/components/CardCorners
 * @description Gold Greek key corners for a card (decoration only).
 */

import corner from '../assets/ui/panel-corner.webp';
import './CardCorners.css';

/** Nora's gold Greek key corners for a card (the card needs position: relative). Decoration only. */
function CardCorners(){
  return (
    <>
      <img className="card-corner card-corner-top-left" src={corner} alt=""/>
      <img className="card-corner card-corner-top-right" src={corner} alt=""/>
      <img className="card-corner card-corner-bottom-left" src={corner} alt=""/>
      <img className="card-corner card-corner-bottom-right" src={corner} alt=""/>
    </>
  );
}

export default CardCorners;
