/**
 * @module frontend/src/components/Celebration
 * @description Laurel wreath and stars shown for a perfect quiz score (FE-51).
 */

import './Celebration.css';

// How many gold stars burst out (their directions are set in Celebration.css)
const STAR_COUNT = 12;

// The laurel's right branch: points round a circle (0 degrees = the top), from near the bottom up to near the top.
// Each point has an outer and an inner leaf; the left branch is the same, mirrored.
const CENTRE = 60;
const RADIUS = 40;
const BRANCH_ANGLES = [165, 145, 125, 105, 85, 65, 45, 28];

/** One leaf: where it sits and which way it points, for a point on the branch. */
function leafAt(angle, turn){
  const radians = (deg) => (deg * Math.PI) / 180;
  const stemX = CENTRE + RADIUS * Math.sin(radians(angle));
  const stemY = CENTRE - RADIUS * Math.cos(radians(angle));
  const pointing = angle + turn;
  return {
    x: stemX + 7 * Math.sin(radians(pointing)),
    y: stemY - 7 * Math.cos(radians(pointing)),
    rotate: pointing,
  };
}

const LEAVES = BRANCH_ANGLES.flatMap((angle) => [leafAt(angle, -40), leafAt(angle, -140)]);

/**
 * A burst of gold stars and a laurel wreath, shown once for a perfect quiz score.
 * Decoration only (hidden from screen readers, who hear the score); nothing moves with "reduce motion".
 */
function Celebration(){
  return (
    <div className="celebration" aria-hidden="true">
      {/* Laurel wreath: two leafy branches curving up from a knot at the bottom, open at the top */}
      <svg className="celebration-wreath" viewBox="0 0 120 120" width="130" height="130">
        <g fill="#e9c56b" stroke="#e9c56b">
          <path d="M60 100 A40 40 0 0 0 79 25 M60 100 A40 40 0 0 1 41 25" fill="none" strokeWidth="2"/>
          {LEAVES.map((leaf, index) => (
            <g key={index}>
              <ellipse cx={leaf.x} cy={leaf.y} rx="3.4" ry="7.5" strokeWidth="0" transform={`rotate(${leaf.rotate} ${leaf.x} ${leaf.y})`}/>
              <ellipse cx={120 - leaf.x} cy={leaf.y} rx="3.4" ry="7.5" strokeWidth="0" transform={`rotate(${-leaf.rotate} ${120 - leaf.x} ${leaf.y})`}/>
            </g>
          ))}
          {/* The knot where the branches meet */}
          <circle cx="60" cy="100" r="3.5" strokeWidth="0"/>
        </g>
      </svg>
      {Array.from({length: STAR_COUNT}, (_, star) => (
        <span key={star} className="celebration-star">✦</span>
      ))}
    </div>
  );
}

export default Celebration;
