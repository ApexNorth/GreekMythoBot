/**
 * @module frontend/src/components/HoverInfo
 * @description Opens more information about an item when it is hovered, reached with Tab or tapped.
 */

import {useEffect, useId, useState} from 'react';
import './HoverInfo.css';

/**
 * Wraps an item so more info opens inside it when it is hovered, reached with Tab or tapped: the item
 * grows to show it, so it never covers the items around it. Escape hides it again. Screen readers read
 * the same text as the item's description. info = what to show.
 */
function HoverInfo({info, className = '', children}){
  const id = useId();
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const isOpen = (isHovered || isFocused) && !isDismissed;

  // While the box is open, Escape closes it (even when it was opened by hovering)
  useEffect(() => {
    if (!isOpen) {return;}
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {setIsDismissed(true);}
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isOpen]);

  // Once both the pointer and the focus have left, the next hover or Tab opens it again
  const handleMouseLeave = () => {
    setIsHovered(false);
    if (!isFocused) {setIsDismissed(false);}
  };
  const handleBlur = () => {
    setIsFocused(false);
    if (!isHovered) {setIsDismissed(false);}
  };

  return (
    <div
      className={`hover-info${isOpen ? ' hover-info-is-open' : ''} ${className}`}
      tabIndex={0}
      aria-describedby={id}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onFocus={() => setIsFocused(true)}
      onBlur={handleBlur}
    >
      {children}
      <div id={id} role="tooltip" className={`hover-info-box${isOpen ? ' hover-info-open' : ''}`}>
        {info}
      </div>
    </div>
  );
}

export default HoverInfo;
