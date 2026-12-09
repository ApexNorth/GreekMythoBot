import {useEffect, useId, useState} from 'react';
import './HoverInfo.css';

/**
 * Wraps an item so a small info box appears when it is hovered, reached with Tab or tapped.
 * Escape hides it, and you can move the pointer onto the box (WCAG 1.4.13). Screen readers read
 * the same text as the item's description. info = what goes in the box; above = open it above the
 * item instead of below (for items near the bottom of the page).
 */
function HoverInfo({info, above = false, className = '', children}){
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
      className={`hover-info${above ? ' hover-info-above' : ''} ${className}`}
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
