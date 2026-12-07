import { describe, expect, test } from 'bun:test'
import { COLOR_NAMES, TOOL_NAMES } from '@ue-too/board/whiteboard'
import { whiteboardLabels } from './whiteboard-labels'

describe('whiteboardLabels', () => {
  test('picks the locale, with English as the fallback', () => {
    expect(whiteboardLabels('ja-JP').tools.note).toBe('付箋')
    expect(whiteboardLabels('zh-TW').tools.note).toBe('便利貼')
    expect(whiteboardLabels('en-US').tools.note).toBe('Sticky note')
    expect(whiteboardLabels('fr').tools.note).toBe('Sticky note')
  })

  test('every locale names every tool, colour, size and fill', () => {
    for (const lang of ['en-US', 'ja', 'zh-TW']) {
      const labels = whiteboardLabels(lang)
      for (const tool of TOOL_NAMES) expect(labels.tools[tool]).toBeTruthy()
      for (const color of COLOR_NAMES) expect(labels.colors[color]).toBeTruthy()
      for (const size of ['s', 'm', 'l'] as const) expect(labels.sizes[size]).toBeTruthy()
      for (const fill of ['none', 'hachure', 'solid'] as const) expect(labels.fills[fill]).toBeTruthy()
      for (const width of [8, 16, 32] as const) expect(labels.eraserWidths[width]).toBeTruthy()
      for (const key of ['toolbar', 'style', 'undo', 'redo', 'clear', 'shapes', 'more', 'delete', 'eraserSize'] as const) {
        expect(labels[key]).toBeTruthy()
      }
      for (const mode of ['kmt', 'trackpad'] as const) expect(labels.inputMode[mode]).toBeTruthy()
      for (const device of ['kmt', 'trackpad', 'touch'] as const) expect(labels.hints[device]).toBeTruthy()
    }
  })

  test('names the input modes and gives a hint for each', () => {
    expect(whiteboardLabels('en-US').inputMode).toEqual({ kmt: 'Keyboard + Mouse', trackpad: 'Trackpad' })
    expect(whiteboardLabels('ja').inputMode.trackpad).toBe('トラックパッド')
    expect(whiteboardLabels('zh-TW').inputMode.kmt).toBe('鍵盤與滑鼠')
    expect(whiteboardLabels('en-US').hints).toEqual({
      kmt: 'Drag to pan · Scroll or pinch to zoom · Pick a tool to draw',
      trackpad: 'Swipe or drag to pan · Pinch to zoom · Pick a tool to draw',
      touch: 'Drag to pan · Pinch to zoom · Pick a tool to draw',
    })
  })
})
