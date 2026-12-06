import './ParallaxScene.css';
import { scenes } from './parallaxScenes.js';

/**
 * Displays the background layers for the selected god.
 * characterPictures (optional): pictures to show instead of the god's own figure, e.g. Zeus's poses
 * fading into each other: [{ key, src, className }].
 */
function ParallaxScene({ god, characterPictures = null }) {
    const layers = scenes[god];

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
        </div>
    );
}

export default ParallaxScene;
