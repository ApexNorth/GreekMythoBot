/**
 * @module frontend/src/components/SoundToggle
 * @description Navbar button that turns the sound effects on or off (FE-54).
 */

import {useState} from 'react';
import {setSoundOn, soundIsOn} from '../utils/soundEffects.js';
import './SoundToggle.css';

/** Navbar button that turns every sound effect on or off. aria-pressed tells screen readers whether sound is on. */
function SoundToggle(){
  const [isOn, setIsOn] = useState(soundIsOn());

  const handleClick = () => {
    setSoundOn(!isOn);
    setIsOn(!isOn);
  };

  return (
    <button
      type="button"
      className={isOn ? 'sound-toggle' : 'sound-toggle sound-off'}
      aria-label="Sound effects"
      aria-pressed={isOn}
      title={isOn ? 'Turn sound off' : 'Turn sound on'}
      onClick={handleClick}
    >
      {/* Speaker: sound waves when on, a cross when off */}
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
        <path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/>
        {isOn
          ? <path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          : <path d="M15.5 9.5l5 5M20.5 9.5l-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>}
      </svg>
    </button>
  );
}

export default SoundToggle;
