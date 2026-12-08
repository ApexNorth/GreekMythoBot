import './ParallaxScene.css';
import { scenes } from './parallaxScenes.js';
import { useState, useEffect } from 'react';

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

    // Keep the previous character visible while it fades out
    useEffect(() => {
        if (supportingGodPicture === shownSupportingGod) return;

        setLeavingSupportingGod(shownSupportingGod);
        setShownSupportingGod(supportingGodPicture);
    }, [supportingGodPicture, shownSupportingGod]);

    // Remove the previous character after the transition
    useEffect(() => {
        if (!leavingSupportingGod) return;

        const timer = setTimeout(() => {
            setLeavingSupportingGod(null);
        }, 800);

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