/**
 * @module frontend/src/utils/parallaxMovement
 * @description Moves the background layers with the mouse.
 */

/**
 * Moves the parallax layers based on the mouse position
 * and each layer's movement depth.
 */
export function moveParallax(event, layers) {
    if (!layers) return;

    const page = event.currentTarget;
    const area = page.getBoundingClientRect();

    const x = (event.clientX - area.left) / area.width - 0.5;
    const y = (event.clientY - area.top) / area.height - 0.5;

    page.style.setProperty('--parallax-duration', '180ms');

    layers.forEach((layer) => {
        page.style.setProperty(
            `--${layer.id}-shift`,
            `${-x * layer.depth}px, ${-y * layer.depth}px`
        );
    });
}

/**
 * Returns the parallax layers to their original positions.
 */
export function resetParallax(event, layers) {
    if (!layers) return;

    const page = event.currentTarget;

    page.style.setProperty('--parallax-duration', '900ms');

    layers.forEach((layer) => {
        page.style.removeProperty(`--${layer.id}-shift`);
    });
}