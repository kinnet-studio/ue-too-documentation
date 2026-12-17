/**
 * Keeps canvas text gliding with the camera.
 *
 * While a line's baseline is exactly level on screen, Chromium draws it on a
 * whole pixel row. A camera that moves by fractions of a pixel then makes the
 * text hop from row to row while the shapes around it slide. Chromium only
 * does this to a level baseline, so the hero's text is drawn with a tilt far
 * too small to see, and follows the camera to a fraction of a pixel.
 */

// How far the tilted baseline climbs on screen, per pixel across. Chromium
// rounds the transform to 1/1024ths before it checks whether a baseline is
// level, so anything under 1/2048 still counts as level. This is twice that:
// 0.6px over the 610px heading
const TILT = 1 / 1024

/**
 * The vertical shear that tilts text by the same sliver on screen whatever
 * the zoom and pixel density. Use it at the text's own anchor:
 * `ctx.translate(x, y)`, then `ctx.transform(1, shear, 0, 1, 0, 0)`, then
 * `ctx.fillText(text, 0, 0)`.
 */
export function textShear(zoom: number, pixelRatio: number): number {
  return TILT / (zoom * pixelRatio)
}
