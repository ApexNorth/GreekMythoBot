/**
 * @module frontend/src/components/ParallaxScene
 * @description Layered background that moves with the mouse, behind Zeus and the guest gods.
 */

import { useState, useEffect } from 'react';
import './ParallaxScene.css';
import { scenes, supportingGods } from './parallaxScenes.js';
// Matches the supporting god animation duration in CSS
const TRANSITION_DURATION = 800;

/** Displays a supporting god's environment without their character. */
function SupportingEnvironment({ picture, isLeaving = false }) {
    const god = Object.keys(supportingGods).find(
        (id) => supportingGods[id] === picture
    );

    const layers = scenes[god];

    if (!layers) return null;

    return (
        <div
            className={`supporting-god-environment ${
                isLeaving ? 'supporting-god-leaving' : ''
            }`}
        >
            {layers
                .filter((layer) => layer.id !== `${god}-character`)
                .map((layer) => (
                    <img
                        key={layer.id}
                        src={layer.src}
                        alt=""
                        className={`parallax-layer ${layer.className}`}
                    />
                ))}
        </div>
    );
}

/**
 * Displays the background layers for the selected god.
 *
 * @param {Object} props - Component properties.
 * @param {string} props.god - Current god's scene.
 * @param {Array|null} props.characterPictures - Optional animated character pictures.
 * @param {string|null} props.supportingGodPicture - Optional supporting god illustration.
 */

function ParallaxScene({
    god,
    characterPictures = null,
    supportingGodPicture = null
}) {
    const layers = scenes[god];
    const [shownSupportingGod, setShownSupportingGod] = useState(supportingGodPicture);
    const [leavingSupportingGod, setLeavingSupportingGod] = useState(null);

    // Update the supporting character when the conversation changes
    if (supportingGodPicture !== shownSupportingGod) {
        setLeavingSupportingGod(shownSupportingGod);
        setShownSupportingGod(supportingGodPicture);
    }

    // Remove the previous character after the transition
    useEffect(() => {
        if (!leavingSupportingGod) return;

        const timer = setTimeout(() => {
            setLeavingSupportingGod(null);
        }, TRANSITION_DURATION);

        return () => clearTimeout(timer);
    }, [leavingSupportingGod]);

    if (!layers) return null;

    return (
        <div className="parallax-scene" aria-hidden="true">
            {layers.map((layer) => {
                if (characterPictures && layer.id === 'character') {
                    return characterPictures.map((picture) => (
                        <img
                            key={`${layer.id}-${picture.key}`}
                            src={picture.src}
                            alt=""
                            className={`parallax-layer ${layer.className} ${picture.className}`}
                        />
                    ));
                }

                return (
                    <img
                        key={layer.id}
                        src={layer.src}
                        alt=""
                        className={`parallax-layer ${layer.className}`}
                    />
                );
            })}

            {/* Supporting environments transition alongside their characters */}
            {leavingSupportingGod && (
                <SupportingEnvironment
                    key={`environment-leaving-${leavingSupportingGod}`}
                    picture={leavingSupportingGod}
                    isLeaving
                />
            )}

            {shownSupportingGod && (
                <SupportingEnvironment
                    key={`environment-${shownSupportingGod}`}
                    picture={shownSupportingGod}
                />
            )}

            {/* Supporting god leaving the conversation */}
            {leavingSupportingGod && (
                <img
                    key={`leaving-${leavingSupportingGod}`}
                    src={leavingSupportingGod}
                    alt=""
                    className="supporting-god-character supporting-god-leaving"
                />
            )}

            {/* Supporting god introduced during the conversation */}
            {shownSupportingGod && (
                <img
                    key={shownSupportingGod}
                    src={shownSupportingGod}
                    alt=""
                    className="supporting-god-character"
                />
            )}
        </div>
    );
}

export default ParallaxScene;