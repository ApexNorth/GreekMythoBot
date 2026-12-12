/**
 * @module frontend/src/components/OfferingModal
 * @description Window where the player picks a gift from their inventory to offer Zeus (FE-26, FE-27).
 */

import { useState, useEffect, useRef } from 'react';
import { giftPicture } from '../utils/giftPictures.js';
import CardCorners from './CardCorners.jsx';
import GoldDivider from './GoldDivider.jsx';
import './OfferingModal.css';

/**
 * Displays the player's gift inventory and allows
 * them to select an offering for Zeus.
 *
 * @param {Object} props - Component properties.
 * @param {Array} props.gifts - Available gifts and quantities.
 * @param {Function} props.onClose - Closes the modal.
 * @param {Function} props.onOffer - Handles the selected offering.
 * @param {boolean} props.isLoading - Inventory loading status.
 * @param {string} props.error - Inventory error message.
 * @param {Function} props.onRetry - Retries loading the inventory.
 */
    function OfferingModal({
        gifts = [],
        isLoading = false,
        error = '',
        onRetry,
        onClose,
        onOffer
    }) {
  const dialogRef = useRef(null);
  const [selectedGiftName, setSelectedGiftName] = useState(null);

  const selectedGift = gifts.find(
    (gift) => gift.name === selectedGiftName
  );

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
      className="offering-modal"
      aria-labelledby="offering-title"
      onClose={onClose}
    >
      <CardCorners />

      <button
        type="button"
        className="offering-close"
        aria-label="Close offerings"
        onClick={onClose}
      >
        ×
      </button>

      <header className="offering-header">
        <span className="offering-label">
          Divine Offerings
        </span>

        <h2 id="offering-title">Make an Offering</h2>

        <p>
          Choose a gift from your inventory to present
          to the King of Olympus.
        </p>
      </header>

      <GoldDivider kind="olympians" />

      {/* Player's gift inventory */}
      {isLoading ? (
        <p className="offering-empty" role="status">
            Loading your gifts...
        </p>
        ) : error ? (
        <div className="offering-empty" role="alert">
            <p>{error}</p>

            <button
            type="button"
            className="offering-confirm"
            onClick={onRetry}
            >
            Try again
            </button>
        </div>
        ) : gifts.length === 0 ? (
        <p className="offering-empty">
          Your inventory is empty. Complete quizzes
          to earn more gifts.
        </p>
      ) : (
        <div className="offering-grid">
          {gifts.map((gift) => {
            const picture = giftPicture(gift.name);

            return (
              <button
                key={gift.name}
                type="button"
                className={`offering-card ${
                  selectedGiftName === gift.name ? 'selected' : ''
                }`}
                onClick={() => setSelectedGiftName(gift.name)}
                aria-pressed={selectedGiftName === gift.name}
                disabled={gift.quantity <= 0}
              >
                <span className="offering-quantity">
                  ×{gift.quantity}
                </span>

                {picture ? (
                  <img
                    src={picture}
                    alt=""
                    className="offering-image"
                  />
                ) : (
                  <span className="offering-icon" aria-hidden="true">
                    🎁
                  </span>
                )}

                <span className="offering-name">
                  {gift.name}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Confirm the selected offering */}
      <footer className="offering-footer">
        <p>Will your offering please the mighty Zeus?</p>

        <button
          type="button"
          className="offering-confirm"
          disabled={
            isLoading ||
            Boolean(error) ||
            !selectedGift ||
            selectedGift.quantity <= 0
            }
          onClick={() => onOffer(selectedGift)}
        >
          {selectedGift
            ? `Offer ${selectedGift.name}`
            : 'Select an offering'}
        </button>
      </footer>
    </dialog>
  );
}

export default OfferingModal;