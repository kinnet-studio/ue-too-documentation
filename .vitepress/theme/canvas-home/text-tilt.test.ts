import { describe, expect, test } from 'bun:test'
import { textShear } from './text-tilt'

// How far the baseline climbs on screen, in device pixels per device pixel across
const tiltOnScreen = (zoom: number, pixelRatio: number) => textShear(zoom, pixelRatio) * zoom * pixelRatio

describe('textShear', () => {
  test('tilts the baseline enough for Chromium to stop snapping it, at any zoom and pixel density', () => {
    // Chromium rounds the transform to 1/1024ths, so a tilt under 1/2048 counts as level
    for (const [zoom, pixelRatio] of [[1, 1], [0.25, 1], [4, 1], [1, 2], [0.25, 3], [4, 2]] as const) {
      expect(tiltOnScreen(zoom, pixelRatio)).toBeGreaterThan(1 / 2048)
    }
  })

  test('keeps the tilt too small to see: under a pixel across a 1000px line', () => {
    for (const [zoom, pixelRatio] of [[1, 1], [0.25, 1], [4, 1], [1, 2], [0.25, 3], [4, 2]] as const) {
      expect(tiltOnScreen(zoom, pixelRatio) * 1000).toBeLessThan(1)
    }
  })
})
