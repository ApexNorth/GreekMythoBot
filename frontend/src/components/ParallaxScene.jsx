import './ParallaxScene.css';
import { scenes } from './parallaxScenes.js';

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

            {/* Supporting god introduced during the conversation */}
            {supportingGodPicture && (
                <img
                    key={supportingGodPicture}
                    src={supportingGodPicture}
                    alt=""
                    className="supporting-god-character"
                />
            )}
        </div>
    );
}

export default ParallaxScene;