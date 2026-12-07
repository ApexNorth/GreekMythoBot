import { useEffect, useRef } from 'react';
import './GodProfileModal.css';

/**
 * Displays educational information about the selected god.
 * @param {Object} props - Component properties.
 * @param {Object} props.god - Selected god's information.
 * @param {string} props.image - URL of the god's illustration.
 * @param {Function} props.onClose - Closes the profile.
 */
function GodProfileModal({ god, image, onClose }) {
  const dialogRef = useRef(null);

  // Open the modal when the component appears
    useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
        dialog.showModal();
    }
    }, []);

  return (
    <dialog
      ref={dialogRef}
      className="god-profile-modal"
      aria-labelledby="god-profile-title"
      onClose={onClose}
    >
      <button
        type="button"
        className="god-profile-close"
        aria-label="Close god profile"
        onClick={onClose}
      >
        ×
      </button>

      <div className="god-profile-content">
        <img
          src={image}
          alt={`Illustration of ${god.name}`}
          className="god-profile-image"
        />

        <div className="god-profile-details">
        {god.era && (
            <span className="god-profile-era">{god.era}</span>
        )}
          <h2 id="god-profile-title">{god.name}</h2>
          <p className="god-profile-description">
            {god.description}
          </p>
          {god.symbols && (
            <p className="god-profile-symbols">
                <strong>Symbols:</strong> {god.symbols}
            </p>
            )}
          {god.lore && (
            <div className="god-profile-lore">
              <h3>Mythology</h3>
              <p>{god.lore}</p>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}

export default GodProfileModal;