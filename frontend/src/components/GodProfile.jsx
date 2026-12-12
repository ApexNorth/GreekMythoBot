/**
 * @module frontend/src/components/GodProfile
 * @description A god's own page: a short description, their symbols, a short myth and a link to their quiz (FE-40).
 */

import { Link, Navigate, useParams } from 'react-router-dom';
import { godDetails } from '../data/godDetails.js';
import ParallaxScene from './ParallaxScene.jsx';
import './GodProfile.css';
import panelCorner from '../assets/ui/panel-corner.webp';
import { scenes } from './parallaxScenes.js';
import { moveParallax, resetParallax } from '../utils/parallaxMovement.js';

/**
 * Displays an educational profile for the selected god
 * using their mythology information and parallax scene.
 */
function GodProfile() {
    const { god } = useParams();
    const selectedGod = godDetails[god];

    // Return to the Pantheon if the god does not exist
    if (!selectedGod) {
        return <Navigate to="/travel" replace />;
    }

    return (
        <main
            id="main"
            className={`god-profile-page ${god}-profile-page`}
            onMouseMove={(event) => moveParallax(event, scenes[god])}
            onMouseLeave={(event) => resetParallax(event, scenes[god])}
        >

            <ParallaxScene god={god} />

            <Link to="/travel" className="god-profile-back">
                ← Back to Pantheon
            </Link>

            <article className="god-profile-panel">
                {/* Decorative Greek corners */}
                <img src={panelCorner} className="panel-corner top-left" alt="" />
                <img src={panelCorner} className="panel-corner top-right" alt="" />
                <img src={panelCorner} className="panel-corner bottom-left" alt="" />
                <img src={panelCorner} className="panel-corner bottom-right" alt="" />

                <span className="god-profile-era">
                    {selectedGod.era}
                </span>

                <h1>{selectedGod.name}</h1>

                <p className="god-profile-description">
                    {selectedGod.description}
                </p>

                <div className="god-profile-divider">✦</div>

                <h2>Symbols</h2>
                <p>{selectedGod.symbols}</p>

                <h2>Mythology</h2>
                <p>{selectedGod.lore}</p>

                <Link
                    to={`/quiz/${god}`}
                    state={{
                        backPath: `/god/${god}`,
                        backLabel: 'Back to God Profile',
                    }}
                    className="god-profile-quiz-button"
                >
                    Take Quiz
                </Link>

                {/* Future chat functionality for supporting gods */}
                {god !== 'zeus' && (
                    <button
                        type="button"
                        className="god-profile-coming-soon"
                        disabled
                    >
                        💬 Chat — Coming Soon
                    </button>
                )}

            </article>
        </main>
    );
}

export default GodProfile;