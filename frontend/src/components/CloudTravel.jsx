/**
 * @module frontend/src/components/CloudTravel
 * @description Clouds that close and open again when moving between the Pantheon and Zeus's chat (FE-10, FE-12).
 */

import {useState, useRef, useEffect, useCallback} from 'react';
import {useNavigate} from 'react-router-dom';
import {CloudTravelContext, CLOSE_TIME, OPEN_TIME, prefersReducedMotion} from '../utils/cloudTravel.js';
import {playEffect} from '../utils/soundEffects.js';
import './CloudTravel.css';
import olympus from '../assets/clouds/olympus.webp';
import cloudFrame from '../assets/clouds/cloud-frame.webp';
import cloudLeft from '../assets/clouds/cloud-left.webp';
import cloudRight from '../assets/clouds/cloud-right.webp';
import cloudLeftFront from '../assets/clouds/cloud-left-front.webp';
import cloudRightFront from '../assets/clouds/cloud-right-front.webp';

/**
 * Lets pages travel through the clouds (useCloudTravel in utils/cloudTravel.js): the clouds close,
 * the page changes behind them, then they part. With "reduce motion" the page just changes (NFR-04).
 */
function CloudTravel({children}){
  const navigate = useNavigate();
  const [phase, setPhase] = useState(null);
  const timers = useRef([]);
  const isTravelling = useRef(false);

  // Stop the timers if the whole app closes mid-journey
  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const travelTo = useCallback((path) => {
    if (prefersReducedMotion()) {
      navigate(path);
      return;
    }
    // Ignore a second click while the clouds are already moving
    if (isTravelling.current) {return;}
    isTravelling.current = true;
    setPhase('closing');
    playEffect('clouds');
    timers.current.push(setTimeout(() => {
      navigate(path);
      setPhase('opening');
      timers.current.push(setTimeout(() => {
        setPhase(null);
        isTravelling.current = false;
      }, OPEN_TIME));
    }, CLOSE_TIME));
  }, [navigate]);

  return (
    <CloudTravelContext.Provider value={travelTo}>
      {children}
      {/* The clouds over the whole screen while travelling (decoration only; they block clicks while moving) */}
      {phase && (
        <div className={`cloud-travel cloud-travel-${phase}`} aria-hidden="true">
          <img className="cloud-travel-layer cloud-travel-sky" src={olympus} alt=""/>
          <img className="cloud-travel-layer cloud-travel-frame" src={cloudFrame} alt=""/>
          <img className="cloud-travel-layer cloud-travel-left" src={cloudLeft} alt=""/>
          <img className="cloud-travel-layer cloud-travel-right" src={cloudRight} alt=""/>
          <img className="cloud-travel-layer cloud-travel-left cloud-travel-front" src={cloudLeftFront} alt=""/>
          <img className="cloud-travel-layer cloud-travel-right cloud-travel-front" src={cloudRightFront} alt=""/>
        </div>
      )}
    </CloudTravelContext.Provider>
  );
}

export default CloudTravel;
