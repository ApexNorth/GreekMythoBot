/**
 * @module frontend/src/utils/cloudTravel
 * @description The timings and the useCloudTravel helper behind the cloud travel between pages.
 */

// Moving between the Pantheon and Zeus's chat through the clouds (FE-10, FE-12): the clouds close
// over the page you're leaving, the new page loads behind them, then they part to reveal it.
import {createContext, useContext} from 'react';
import {useNavigate} from 'react-router-dom';

// How long the clouds take to close, and then to part again (milliseconds; matches CloudTravel.css)
export const CLOSE_TIME = 700;
export const OPEN_TIME = 1100;

export const CloudTravelContext = createContext(null);

/** True if the player has asked their device for less motion (then pages change straight away). */
export function prefersReducedMotion(){
  return typeof window !== 'undefined'
    && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Gives travelTo(path), which goes to a page through the clouds (or plainly, outside CloudTravel). */
export function useCloudTravel(){
  const travelTo = useContext(CloudTravelContext);
  const navigate = useNavigate();
  return travelTo ?? navigate;
}
