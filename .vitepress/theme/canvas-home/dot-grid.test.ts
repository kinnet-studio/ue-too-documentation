import { describe, expect, test } from 'bun:test'
import { gridRows, gridSpacing } from './dot-grid'

// The x of every dot's centre along a row: a dash starts every `period`, half a dot before its centre
function dotCentres(rows: ReturnType<typeof gridRows>): number[] {
  const period = rows.dash[0] + rows.dash[1]
  const centres: number[] = []
  for (let start = rows.x1; start < rows.x2 - 1e-9; start += period) centres.push(start + rows.size / 2)
  return centres
}

function rowYs(rows: ReturnType<typeof gridRows>): number[] {
  return Array.from({ length: rows.count }, (_, i) => rows.top + i * rows.spacing)
}

const WINDOW = { min: { x: -700, y: -478 }, max: { x: 700, y: 522 } }

describe('gridSpacing', () => {
  test('is 40 world units while the dots are at least 16px apart on screen', () => {
    expect(gridSpacing(1)).toBe(40)
    expect(gridSpacing(4)).toBe(40)
    expect(gridSpacing(0.4)).toBe(40)
  })

  test('doubles as often as it takes to keep the dots 16px apart', () => {
    expect(gridSpacing(0.39)).toBe(80)
    expect(gridSpacing(0.25)).toBe(80)
    expect(gridSpacing(0.19)).toBe(160)
  })
})

describe('gridRows', () => {
  test('puts a dot on every grid point in view and none outside', () => {
    const rows = gridRows(WINDOW.min, WINDOW.max, 1)
    // Columns -720 … 680 and rows -480 … 520: the first of each sits just outside, as its dot may reach in
    expect(dotCentres(rows)).toEqual(Array.from({ length: 36 }, (_, i) => -720 + i * 40))
    expect(rowYs(rows)).toEqual(Array.from({ length: 26 }, (_, i) => -480 + i * 40))
  })

  test('keeps the dots on the same world points as the view moves', () => {
    const moved = gridRows({ x: -687.5, y: -470.25 }, { x: 712.5, y: 529.75 }, 1)
    for (const x of dotCentres(moved)) expect(x % 40).toBeCloseTo(0, 9)
    for (const y of rowYs(moved)) expect(y % 40).toBeCloseTo(0, 9)
  })

  test('draws each dot 2px wide on screen, as a square: the line is as wide as a dash is long', () => {
    for (const zoom of [0.25, 0.64, 1, 4]) {
      const rows = gridRows(WINDOW.min, WINDOW.max, zoom)
      expect(rows.size * zoom).toBeCloseTo(2, 9)
      expect(rows.dash[0]).toBe(rows.size)
    }
  })

  test('spaces the dashes and the rows by the grid spacing', () => {
    for (const zoom of [0.25, 0.64, 1, 4]) {
      const rows = gridRows(WINDOW.min, WINDOW.max, zoom)
      expect(rows.spacing).toBe(gridSpacing(zoom))
      expect(rows.dash[0] + rows.dash[1]).toBeCloseTo(rows.spacing, 9)
    }
  })

  test('ends every row with a whole dot, so the last dash is not cut short', () => {
    const rows = gridRows(WINDOW.min, WINDOW.max, 1)
    const centres = dotCentres(rows)
    expect(rows.x2).toBeCloseTo(centres[centres.length - 1]! + rows.size / 2, 9)
  })

  test('draws a row per grid line in view, not a dot at a time', () => {
    // 5,000 dots at the closest spacing on a 1440 × 900 window, in 58 rows
    const rows = gridRows({ x: -1800, y: -1125 }, { x: 1800, y: 1125 }, 0.4)
    expect(rows.count).toBe(58)
    expect(dotCentres(rows).length * rows.count).toBeGreaterThan(5000)
  })
})
