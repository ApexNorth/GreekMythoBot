import './GodSelection.css';
import { useNavigate } from 'react-router-dom';
import SelectionParallax from './SelectionParallax.jsx';
import { useState } from 'react';
import GodProfileModal from './GodProfileModal.jsx';
import { godDetails } from '../data/godDetails.js';

import olympiansDivider from '../assets/selection/olympians-divider.webp';
import titansDivider from '../assets/selection/titans-divider.webp';
import primordialsDivider from '../assets/selection/primordials-divider.webp';
import headerClouds from '../assets/selection/header-clouds.webp';

/* God Images and Era Groups */

const imageFiles = import.meta.glob('../assets/gods/*.webp', {
  eager: true,
  query: '?url',
  import: 'default'
});

const godGroups = [
  {
    name: 'Olympians',
    divider: olympiansDivider,
    gods: ['Aphrodite', 'Ares', 'Athena', 'Hermes', 'Poseidon', 'Zeus']
  },
  {
    name: 'Titans',
    divider: titansDivider,
    gods: ['Atlas', 'Hyperion', 'Kronos', 'Prometheus', 'Rhea', 'Themis']
  },
  {
    name: 'Primordials',
    divider: primordialsDivider,
    gods: ['Chaos', 'Chronos', 'Gaia', 'Nyx', 'Tartarus', 'Ouranos']
  }
];

/* Background Parallax */

function handleSelectionParallax(event) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const section = event.currentTarget;
  const bounds = section.getBoundingClientRect();

  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;

  section.style.setProperty('--mountain-x', `${-x * 10}px`);
  section.style.setProperty('--mountain-y', `${-y * 10}px`);
  section.style.setProperty('--frame-x', `${-x * 20}px`);
  section.style.setProperty('--frame-y', `${-y * 20}px`);
}

/* God Selection Component */

function GodSelection() {
  const navigate = useNavigate();
  const [selectedGod, setSelectedGod] = useState(null);

  return (
    <div className="god-selection-page">
      <header className="god-selection-header"
        onMouseMove={handleSelectionParallax}
        >
          <img
          src={headerClouds}
          alt=""
          aria-hidden="true"
          className="god-header-clouds"
          />
        <h1>The Pantheon</h1>

        <div className="god-header-divider" aria-hidden="true">
          <span className="god-header-divider-line"></span>
          <span className="god-header-divider-symbol">✦</span>
          <span className="god-header-divider-line"></span>
        </div>

        <p>Explore the ancient gods and uncover the secrets of Greek mythology.</p>
      </header>
      {/* Featured god — main conversation character */}
      <section className="featured-god">
        <div className="featured-god-content">
          <img
            src={imageFiles['../assets/gods/zeus.webp']}
            alt="Illustration of Zeus"
            className="featured-god-image"
          />

          <div className="featured-god-details">
            <span className="featured-god-label">
              Begin your journey
            </span>

            <h2>Zeus</h2>
            <h3>King of the Gods</h3>

            <p>
              Enter the halls of Olympus and speak with Zeus.
              Discover ancient myths, earn his favour and uncover
              the stories of the gods.
            </p>

            <button
              type="button"
              className="featured-god-button"
              onClick={() => navigate('/chat/zeus')}
            >
              Speak with Zeus
            </button>
          </div>
        </div>
      </section>

      {godGroups.map((group) => (
        <section
          key={group.name}
          className={`god-group god-group--${group.name.toLowerCase()}`}
          onMouseMove={handleSelectionParallax}
        >
          <SelectionParallax era={group.name} />

          <h3 className="era-heading">
            <img
              src={group.divider}
              alt=""
              className="era-divider era-divider-left"
            />

            <span>{group.name}</span>

            <img
              src={group.divider}
              alt=""
              className="era-divider era-divider-right"
            />
          </h3>

          <ul className="god-list">
            {group.gods.map((god) => {
              const godImage = imageFiles[`../assets/gods/${god.toLowerCase()}.webp`];

              return (
                <li key={god}>
                  <div className="god-card">
                    {godImage && (
                      <img
                        src={godImage}
                        alt={`Illustration of ${god}`}
                        className="god-card-image"
                      />
                    )}

                    <span>{god}</span>

                    <div className="god-card-actions">
                      <button
                        type="button"
                        className="god-explore-button"
                        onClick={() => setSelectedGod(god)}
                      >
                        <span aria-hidden="true">📖</span> Explore
                      </button>

                      <button
                        type="button"
                        className="god-quiz-button"
                        onClick={() => navigate(`/quiz/${god.toLowerCase()}`)}
                      >
                        <span aria-hidden="true">🎓</span> Quiz
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      {/* Educational god profile */}
      {selectedGod && (
        <GodProfileModal
          god={godDetails[selectedGod.toLowerCase()]}
          image={imageFiles[`../assets/gods/${selectedGod.toLowerCase()}.webp`]}
          onClose={() => setSelectedGod(null)}
        />
      )}
    </div>
  );
}

export default GodSelection;