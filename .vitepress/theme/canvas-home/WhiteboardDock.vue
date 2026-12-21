<script setup lang="ts">
/**
 * The drawing dock at the bottom of the home page: a toolbar of the
 * whiteboard's tools, with the pan and zoom hint and the keyboard + mouse /
 * trackpad switch above it, or the style panel while a drawing tool is picked
 * or shapes are selected (the eraser's size while the eraser is picked). The
 * pen and the eraser pick their size on a slider; other shapes pick small,
 * medium or large.
 * Rendered once the canvas is up (CanvasHome.vue loads it on demand, with the
 * whiteboard).
 */
import {
  COLOR_NAMES,
  type ColorName,
  type EditorState,
  type ShapeFill,
  type ShapeSize,
  type ToolName,
  strokeWidth,
} from '@ue-too/board/whiteboard'
import { useData } from 'vitepress'
import { computed, onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import { iconSvg, type DockIcon } from './dock-icons'
import { canvasHome, inputMode } from './state'
import { whiteboardLabels } from './whiteboard-labels'
import { DARK_COLORS, LIGHT_COLORS } from './whiteboard-theme'

const { lang, isDark } = useData()
const labels = computed(() => whiteboardLabels(lang.value))

// The dock only renders while the canvas runs
const editor = canvasHome.value!.editor
const state = shallowRef<EditorState>(editor.getState())

const SHORTCUTS: Record<ToolName, string> = {
  hand: 'H',
  select: 'V',
  rect: 'R',
  ellipse: 'O',
  arrow: 'A',
  line: 'L',
  pen: 'P',
  text: 'T',
  note: 'N',
  eraser: 'E',
}
const SHAPE_TOOLS: ToolName[] = ['rect', 'ellipse', 'arrow', 'line']
const DRAWING_TOOLS = new Set<ToolName>([...SHAPE_TOOLS, 'pen', 'text', 'note'])
const SIZES: ShapeSize[] = ['s', 'm', 'l']
const FILLS: ShapeFill[] = ['none', 'hachure', 'solid']
// Slider ranges: the pen's stroke width in world units, the eraser's diameter
// in screen pixels
interface Range {
  min: number
  max: number
  step: number
}
const PEN_WIDTHS: Range = { min: 1, max: 16, step: 0.5 }
const ERASER_WIDTHS: Range = { min: 4, max: 64, step: 1 }
// The dot beside a slider grows with its value, from 3px up to this diameter
const DOT_MAX = 16

type Item = ToolName | 'undo' | 'redo' | 'clear' | 'shapes' | 'more'
const WIDE: Item[][] = [['hand', 'select'], ['rect', 'ellipse', 'arrow', 'line', 'pen', 'text', 'note', 'eraser'], ['undo', 'redo'], ['clear']]
const NARROW: Item[][] = [['hand', 'select'], ['shapes', 'pen', 'text', 'note', 'eraser'], ['undo', 'more']]

const narrowQuery = typeof window === 'undefined' ? null : window.matchMedia('(max-width: 639px)')
const narrow = ref(narrowQuery?.matches ?? false)
const groups = computed(() => (narrow.value ? NARROW : WIDE))

// The input mode switch, and a hint that follows it, show wherever there's a
// mouse or trackpad (a touch screen with a trackpad too); touch-only devices
// get the touch hint
const fineQuery = typeof window === 'undefined' ? null : window.matchMedia('(any-pointer: fine)')
const finePointer = ref(fineQuery?.matches ?? true)
const onFineChange = (event: MediaQueryListEvent) => (finePointer.value = event.matches)

const trackpad = computed(() => inputMode.value === 'trackpad')
const hint = computed(() => (finePointer.value ? labels.value.hints[inputMode.value] : labels.value.hints.touch))

function toggleInputMode() {
  inputMode.value = trackpad.value ? 'kmt' : 'trackpad'
}

// The shape tool the Shapes button stands for on narrow screens
const lastShape = ref<ToolName>('rect')
const menu = ref<'shapes' | 'more' | null>(null)

const erasing = computed(() => state.value.tool === 'eraser')
const showPanel = computed(
  () => erasing.value || DRAWING_TOOLS.has(state.value.tool) || state.value.selection.length > 0
)
// What the panel shows: the selection's shared style, or the next shape's
const shown = computed(() => state.value.selectionStyle ?? state.value.style)
const fillable = computed(
  () =>
    state.value.tool === 'rect' ||
    state.value.tool === 'ellipse' ||
    state.value.selection.some(id => {
      const type = editor.document.get(id)?.type
      return type === 'rect' || type === 'ellipse'
    })
)
const swatch = (color: ColorName) => (isDark.value ? DARK_COLORS : LIGHT_COLORS)[color]

// Pen strokes take their width from a slider; other shapes pick a size
const penOnly = computed(() =>
  state.value.selection.length > 0
    ? state.value.selection.every(id => editor.document.get(id)?.type === 'pen')
    : state.value.tool === 'pen'
)
// The width the selected strokes share, or the next stroke's when they differ
const penWidth = computed(() => state.value.selectionStyle?.width ?? strokeWidth(state.value.style))

function dot(value: number, range: Range) {
  const along = (value - range.min) / (range.max - range.min)
  const size = `${Math.round(3 + Math.min(Math.max(along, 0), 1) * (DOT_MAX - 3))}px`
  return { width: size, height: size }
}

const sliderValue = (event: Event) => Number((event.target as HTMLInputElement).value)

// Dragging the slider over selected strokes restyles them as one undo step:
// it opens at the first change and closes when the slider is let go
let restyling = false
function onPenWidth(event: Event) {
  if (!restyling && editor.getState().selection.length > 0) {
    restyling = true
    editor.history.begin()
  }
  editor.setStyle({ width: sliderValue(event) })
}

function stopRestyling() {
  if (!restyling) return
  restyling = false
  editor.history.end()
}

// A slider let go with the pointer gives up focus, as a clicked button does,
// so keys reach the board again; one used from the keyboard keeps it. A drag
// that ends where it started fires no change event, so this closes the
// restyling step too.
function onPointerUp() {
  stopRestyling()
  const active = document.activeElement
  if (active instanceof HTMLInputElement && active.closest('.wb-slider')) active.blur()
}

function label(item: Item): string {
  switch (item) {
    case 'undo':
    case 'redo':
    case 'clear':
    case 'shapes':
    case 'more':
      return labels.value[item]
    default:
      return labels.value.tools[item]
  }
}

function icon(item: Item): DockIcon {
  return item === 'shapes' ? lastShape.value : item
}

function title(item: Item): string {
  const shortcut = item in SHORTCUTS ? SHORTCUTS[item as ToolName] : null
  return shortcut ? `${label(item)} (${shortcut})` : label(item)
}

function shortcut(item: Item): string | undefined {
  if (item in SHORTCUTS) return SHORTCUTS[item as ToolName]
  if (item === 'undo') return 'Control+Z Meta+Z'
  if (item === 'redo') return 'Control+Shift+Z Meta+Shift+Z'
  return undefined
}

function pressed(item: Item): boolean | undefined {
  if (item === 'shapes') return SHAPE_TOOLS.includes(state.value.tool)
  if (item in SHORTCUTS) return state.value.tool === item
  return undefined
}

function disabled(item: Item): boolean {
  if (item === 'undo') return !state.value.canUndo
  if (item === 'redo') return !state.value.canRedo
  if (item === 'clear') return state.value.empty
  return false
}

function pickTool(tool: ToolName) {
  if (SHAPE_TOOLS.includes(tool)) lastShape.value = tool
  menu.value = null
  editor.setTool(tool)
}

function run(item: Item) {
  if (disabled(item)) return
  if (item === 'shapes' || item === 'more') {
    menu.value = menu.value === item ? null : item
    return
  }
  menu.value = null
  if (item === 'undo') editor.undo()
  else if (item === 'redo') editor.redo()
  else if (item === 'clear') editor.clear()
  else pickTool(item)
}

// Roving focus: one dock button is in the tab order, the arrow keys move
// between them. Commands that can't run are aria-disabled rather than
// disabled, so a focused one keeps its focus and its place in the tab order.
const toolbar = ref<HTMLElement>()
const items = computed(() => groups.value.flat())
const rovingItem = ref<Item>('hand')
// The last focused button, or the first while it isn't in this layout (Clear on narrow screens)
const tabStop = computed(() => (items.value.includes(rovingItem.value) ? rovingItem.value : items.value[0]))

function dockButtons(): HTMLButtonElement[] {
  return [...(toolbar.value?.querySelectorAll<HTMLButtonElement>(':scope > button') ?? [])]
}

function onToolbarKey(event: KeyboardEvent) {
  const buttons = dockButtons()
  const current = buttons.indexOf(document.activeElement as HTMLButtonElement)
  if (current < 0) return
  let next = -1
  if (event.key === 'ArrowRight') next = (current + 1) % buttons.length
  else if (event.key === 'ArrowLeft') next = (current - 1 + buttons.length) % buttons.length
  else if (event.key === 'Home') next = 0
  else if (event.key === 'End') next = buttons.length - 1
  if (next < 0) return
  event.preventDefault()
  buttons[next]!.focus()
}

function onButtonFocus(item: Item) {
  rovingItem.value = item
}

// A clicked button lets go of focus, so keys reach the board again: the
// board only starts Space + drag while the page itself has focus. Keyboard
// presses (detail 0) keep it.
function onStackClick(event: MouseEvent) {
  if (event.detail === 0) return
  const button = (event.target as Element | null)?.closest?.('button')
  if (button && document.activeElement === button) button.blur()
}

function onMenuKey(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    menu.value = null
    event.stopPropagation()
  }
}

// A press outside an open menu closes it
function onDocumentPointerDown(event: PointerEvent) {
  if (!menu.value) return
  if (!(event.target as Element | null)?.closest?.('.wb-menu, .wb-menu-button')) menu.value = null
}

// The canvas puts its Back to start pill above whatever this column covers
const stack = ref<HTMLElement>()
function reportInset() {
  const top = stack.value?.getBoundingClientRect().top
  if (top !== undefined) canvasHome.value?.setBottomInset(window.innerHeight - top)
}

let stopEditor = () => {}
let observer: ResizeObserver | undefined
const onNarrowChange = (event: MediaQueryListEvent) => {
  narrow.value = event.matches
  menu.value = null
}

onMounted(() => {
  stopEditor = editor.subscribe(next => (state.value = next))
  state.value = editor.getState()
  narrowQuery?.addEventListener('change', onNarrowChange)
  fineQuery?.addEventListener('change', onFineChange)
  document.addEventListener('pointerdown', onDocumentPointerDown)
  window.addEventListener('pointerup', onPointerUp)
  observer = new ResizeObserver(reportInset)
  if (stack.value) observer.observe(stack.value)
  window.addEventListener('resize', reportInset)
  reportInset()
})

onBeforeUnmount(() => {
  stopEditor()
  narrowQuery?.removeEventListener('change', onNarrowChange)
  fineQuery?.removeEventListener('change', onFineChange)
  document.removeEventListener('pointerdown', onDocumentPointerDown)
  window.removeEventListener('pointerup', onPointerUp)
  stopRestyling()
  observer?.disconnect()
  window.removeEventListener('resize', reportInset)
})
</script>

<template>
  <div ref="stack" class="wb-stack" data-testid="wb-stack" @click="onStackClick">
    <div v-show="!showPanel" class="wb-hint-row" data-testid="wb-hint-row">
      <div class="wb-hint" data-testid="wb-hint">{{ hint }}</div>
      <button
        v-if="finePointer"
        type="button"
        role="switch"
        class="wb-mode"
        :aria-checked="String(trackpad)"
        :aria-label="labels.inputMode.trackpad"
        data-testid="wb-input-mode"
        @click="toggleInputMode"
      >
        <span class="wb-mode-label" :class="{ on: !trackpad }" aria-hidden="true">{{ labels.inputMode.kmt }}</span>
        <span class="wb-mode-track" aria-hidden="true"><span class="wb-mode-knob"></span></span>
        <span class="wb-mode-label" :class="{ on: trackpad }" aria-hidden="true">{{ labels.inputMode.trackpad }}</span>
      </button>
    </div>
    <div
      v-show="showPanel"
      class="wb-bar wb-panel"
      role="group"
      :aria-label="erasing ? labels.eraserSize : labels.style"
      data-testid="wb-style"
    >
      <div v-if="erasing" class="wb-slider">
        <span class="wb-slider-dot" aria-hidden="true"><span :style="dot(state.eraserWidth, ERASER_WIDTHS)"></span></span>
        <input
          type="range"
          :min="ERASER_WIDTHS.min"
          :max="ERASER_WIDTHS.max"
          :step="ERASER_WIDTHS.step"
          :value="state.eraserWidth"
          :aria-label="labels.eraserSize"
          :title="labels.eraserSize"
          data-testid="wb-eraser-size"
          @input="editor.setEraserWidth(sliderValue($event))"
        />
        <output aria-hidden="true">{{ state.eraserWidth }}</output>
      </div>
      <template v-else>
        <button
          v-for="color in COLOR_NAMES"
          :key="color"
          type="button"
          class="wb-option"
          :aria-label="labels.colors[color]"
          :title="labels.colors[color]"
          :aria-pressed="shown.color === color"
          @click="editor.setStyle({ color })"
        >
          <span class="wb-swatch" :style="{ background: swatch(color) }"></span>
        </button>
        <span class="wb-sep" aria-hidden="true"></span>
        <div v-if="penOnly" class="wb-slider">
          <span class="wb-slider-dot" aria-hidden="true"><span :style="dot(penWidth, PEN_WIDTHS)"></span></span>
          <input
            type="range"
            :min="PEN_WIDTHS.min"
            :max="PEN_WIDTHS.max"
            :step="PEN_WIDTHS.step"
            :value="penWidth"
            :aria-label="labels.strokeWidth"
            :title="labels.strokeWidth"
            data-testid="wb-stroke-width"
            @input="onPenWidth"
            @change="stopRestyling"
            @blur="stopRestyling"
          />
          <output aria-hidden="true">{{ penWidth }}</output>
        </div>
        <template v-else>
          <button
            v-for="(size, i) in SIZES"
            :key="size"
            type="button"
            class="wb-option"
            :aria-label="labels.sizes[size]"
            :title="labels.sizes[size]"
            :aria-pressed="shown.size === size"
            @click="editor.setStyle({ size })"
          >
            <span class="wb-size" :style="{ height: `${2 + i * 2}px` }"></span>
          </button>
        </template>
        <template v-if="fillable">
          <span class="wb-sep" aria-hidden="true"></span>
          <button
            v-for="fill in FILLS"
            :key="fill"
            type="button"
            class="wb-option"
            :aria-label="labels.fills[fill]"
            :title="labels.fills[fill]"
            :aria-pressed="shown.fill === fill"
            @click="editor.setStyle({ fill })"
          >
            <span class="wb-fill" :class="fill"></span>
          </button>
        </template>
        <template v-if="state.selection.length > 0">
          <span class="wb-sep" aria-hidden="true"></span>
          <button
            type="button"
            class="wb-option"
            :aria-label="labels.delete"
            :title="labels.delete"
            data-testid="wb-delete"
            @click="editor.deleteSelection()"
            v-html="iconSvg('delete')"
          ></button>
        </template>
      </template>
    </div>
    <div
      ref="toolbar"
      class="wb-bar wb-dock"
      role="toolbar"
      :aria-label="labels.toolbar"
      data-testid="wb-dock"
      @keydown="onToolbarKey"
    >
      <template v-for="(group, g) in groups" :key="g">
        <span v-if="g > 0" class="wb-sep" aria-hidden="true"></span>
        <template v-for="item in group" :key="item">
          <button
            type="button"
            class="wb-tool"
            :class="{ 'wb-menu-button': item === 'shapes' || item === 'more' }"
            :aria-label="label(item)"
            :title="title(item)"
            :aria-keyshortcuts="shortcut(item)"
            :aria-pressed="pressed(item)"
            :aria-haspopup="item === 'shapes' || item === 'more' ? 'true' : undefined"
            :aria-expanded="item === 'shapes' || item === 'more' ? menu === item : undefined"
            :aria-disabled="disabled(item) || undefined"
            :tabindex="item === tabStop ? 0 : -1"
            @click="run(item)"
            @focus="onButtonFocus(item)"
            v-html="iconSvg(icon(item))"
          ></button>
        </template>
      </template>
      <div v-if="menu === 'shapes'" class="wb-bar wb-menu" data-testid="wb-shapes-menu" @keydown="onMenuKey">
        <button
          v-for="tool in SHAPE_TOOLS"
          :key="tool"
          type="button"
          class="wb-tool"
          :aria-label="labels.tools[tool]"
          :title="title(tool)"
          :aria-pressed="state.tool === tool"
          @click="pickTool(tool)"
          v-html="iconSvg(tool)"
        ></button>
      </div>
      <div v-if="menu === 'more'" class="wb-bar wb-menu wb-menu-end" data-testid="wb-more-menu" @keydown="onMenuKey">
        <button
          type="button"
          class="wb-tool"
          :aria-label="labels.redo"
          :title="labels.redo"
          :disabled="!state.canRedo"
          @click="run('redo')"
          v-html="iconSvg('redo')"
        ></button>
        <button
          type="button"
          class="wb-tool"
          :aria-label="labels.clear"
          :title="labels.clear"
          :disabled="state.empty"
          @click="run('clear')"
          v-html="iconSvg('clear')"
        ></button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.wb-stack {
  position: fixed;
  left: 50%;
  bottom: calc(20px + env(safe-area-inset-bottom, 0px));
  z-index: 20;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  /* As wide as its widest row, rather than the half of the window right of
     left: 50%, so the hint and the switch share a line until the window
     itself is too narrow */
  width: max-content;
  max-width: calc(100vw - 16px);
}

.wb-hint {
  height: 30px;
  padding: 0 14px;
  display: flex;
  align-items: center;
  border-radius: 15px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* The hint and the input mode switch, side by side; a window too narrow for
   both puts the switch on its own line */
.wb-hint-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 8px;
  max-width: 100%;
}

/* The examples site's switch (examples.ue-too.dev), in a pill like the hint */
.wb-mode {
  flex: none;
  height: 30px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  gap: 8px;
  border-radius: 15px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
}

.wb-mode:hover {
  border-color: var(--vp-c-brand-1);
}

.wb-mode:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.wb-mode-label.on {
  color: var(--vp-c-text-1);
}

.wb-mode-track {
  position: relative;
  flex: none;
  width: 30px;
  height: 18px;
  border-radius: 9px;
  background: var(--vp-c-brand-1);
}

.wb-mode-knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: white;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
  transition: transform 0.15s ease;
}

.wb-mode[aria-checked='true'] .wb-mode-knob {
  transform: translateX(12px);
}

@media (prefers-reduced-motion: reduce) {
  .wb-mode-knob {
    transition: none;
  }
}

.wb-bar {
  position: relative;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 4px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  box-shadow:
    0 6px 20px rgba(0, 0, 0, 0.08),
    0 1px 3px rgba(0, 0, 0, 0.06);
}

.wb-tool,
.wb-option {
  flex: none;
  display: grid;
  place-items: center;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--vp-c-text-1);
  cursor: pointer;
}

.wb-tool {
  width: 38px;
  height: 38px;
  border-radius: 8px;
}

.wb-option {
  width: 30px;
  height: 30px;
  border-radius: 7px;
}

.wb-tool :deep(svg) {
  width: 19px;
  height: 19px;
}

.wb-tool:hover:not(:disabled, [aria-disabled='true']),
.wb-option:hover {
  background: var(--vp-c-bg-soft);
}

.wb-tool[aria-pressed='true'],
.wb-option[aria-pressed='true'] {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.wb-tool:disabled,
.wb-tool[aria-disabled='true'] {
  opacity: 0.35;
  cursor: default;
}

.wb-tool:focus-visible,
.wb-option:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 1px;
}

.wb-sep {
  flex: none;
  width: 1px;
  height: 22px;
  margin: 0 4px;
  background: var(--vp-c-divider);
}

.wb-swatch {
  width: 18px;
  height: 18px;
  border-radius: 50%;
}

.wb-option[aria-pressed='true'] .wb-swatch {
  box-shadow:
    0 0 0 2px var(--vp-c-bg),
    0 0 0 4px var(--vp-c-brand-1);
}

.wb-size {
  width: 16px;
  border-radius: 2px;
  background: currentColor;
}

/* A panel wider than the window shrinks its slider first */
.wb-panel {
  max-width: 100%;
}

.wb-slider {
  flex: 0 1 auto;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 4px 0 6px;
  color: var(--vp-c-text-1);
}

.wb-slider-dot {
  flex: none;
  width: 16px;
  height: 16px;
  display: grid;
  place-items: center;
}

.wb-slider-dot span {
  border-radius: 50%;
  background: currentColor;
}

.wb-slider input {
  flex: 0 1 112px;
  width: 112px;
  min-width: 48px;
  margin: 0;
  accent-color: var(--vp-c-brand-1);
  cursor: pointer;
}

.wb-slider input:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.wb-slider output {
  flex: none;
  min-width: 3ch;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: var(--vp-c-text-2);
}

.wb-fill {
  width: 14px;
  height: 14px;
  border: 2px solid currentColor;
  border-radius: 3px;
}

.wb-fill.hachure {
  background: repeating-linear-gradient(-45deg, currentColor 0 1.5px, transparent 1.5px 4px);
}

.wb-fill.solid {
  background: currentColor;
  opacity: 0.5;
}

.wb-menu {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%);
}

.wb-menu-end {
  left: auto;
  right: 0;
  transform: none;
}

@media (max-width: 639px) {
  .wb-stack {
    bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  }

  /* Narrower buttons on narrow phones, so the dock (nine buttons, two
     separators, 40px of gaps, padding and border) and the style panel
     (eleven options, 44px) keep 8px from each edge down to 320px wide */
  .wb-sep {
    margin: 0 2px;
  }

  .wb-tool {
    width: min(38px, calc((100vw - 56px) / 9));
  }

  .wb-option {
    width: min(30px, calc((100vw - 60px) / 11));
  }
}
</style>
