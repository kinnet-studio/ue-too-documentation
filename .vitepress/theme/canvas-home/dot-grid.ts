/**
 * The dot grid behind the home canvas, as one dashed line per row: each dash
 * is a dot, as long as the line is wide.
 *
 * The dots used to be one path, a square per dot, filled once. That path
 * reaches across the whole window, and a browser spends time on every pixel a
 * path's fill spans, however little of it is ink: it multisamples the canvas,
 * or draws a window-sized mask on the CPU and uploads it. On every frame, that
 * cost more than everything else on the canvas put together. A row's dashed
 * line spans a strip two pixels tall, and a window has a few dozen rows
 * however many dots it shows.
 */

interface Point {
  x: number
  y: number
}

// Grid spacing in world units, doubled while the dots would be closer than MIN_GRID_PX on screen
const GRID = 40
const MIN_GRID_PX = 16
// Dots stay this wide on screen whatever the zoom
const DOT_PX = 2

export interface GridRows {
  /** Distance between dots, across and down, in world units */
  spacing: number
  /** Width of a dot, and so of each row's line, in world units */
  size: number
  /** The line dash: a dot, then the gap to the next */
  dash: [number, number]
  /** Where every row's line starts: half a dot before the first column */
  x1: number
  /** Where every row's line ends: half a dot after the last column */
  x2: number
  /** The first row's y; row `i` is at `top + i * spacing` */
  top: number
  /** How many rows are in view */
  count: number
}

/** How far apart the dots are at this zoom, in world units. */
export function gridSpacing(zoom: number): number {
  let spacing = GRID
  while (spacing * zoom < MIN_GRID_PX) spacing *= 2
  return spacing
}

/**
 * The rows that put a dot on every grid point between `min` and `max` (the
 * window's corners in world coordinates). Stroke each from `x1` to `x2` with a
 * butt cap, `size` as the line width and `dash` as the line dash.
 */
export function gridRows(min: Point, max: Point, zoom: number): GridRows {
  const spacing = gridSpacing(zoom)
  const size = DOT_PX / zoom
  const top = Math.floor(min.y / spacing) * spacing
  return {
    spacing,
    size,
    dash: [size, spacing - size],
    x1: Math.floor(min.x / spacing) * spacing - size / 2,
    x2: Math.floor(max.x / spacing) * spacing + size / 2,
    top,
    count: Math.max(0, Math.floor((max.y - top) / spacing) + 1),
  }
}
