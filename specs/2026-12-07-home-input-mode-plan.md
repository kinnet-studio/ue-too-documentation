# Home page input mode switch: implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A Keyboard + Mouse ⇄ Trackpad switch beside the home page hint that sets the board's input mode, is remembered, and changes the hint.

**Architecture:** A small storage module remembers the choice; the canvas handle gains `setInputMode`; a shared `inputMode` ref (`state.ts`) is set by the dock's switch and followed by `CanvasHome.vue`, which applies and saves it. The hints move from `CanvasHome.vue` into `whiteboard-labels.ts` so the dock picks its own.

**Tech Stack:** VitePress 2 + Vue 3, `@ue-too/board` 0.23.0 (`Board.setInputMode`, `Board.inputMode`, `KmtInputMode`), `bun test`, Playwright page checks (`scripts/test-home-page.ts`).

**Spec:** `specs/2026-12-07-home-input-mode-design.md`

## Global Constraints

- Storage key `ue-too:home-input-mode`, values `'kmt' | 'trackpad'`, default `'kmt'`; storage that's missing or throws never breaks the page.
- Switch: a `<button role="switch">`, accessible name = the locale's "Trackpad" label, `aria-checked="true"` for trackpad.
- Labels — en: `Keyboard + Mouse` / `Trackpad`; ja: `キーボード + マウス` / `トラックパッド`; zh-TW: `鍵盤與滑鼠` / `觸控板`.
- Hints — kmt (today's): en `Drag to pan · Scroll or pinch to zoom · Pick a tool to draw`, ja `ドラッグで移動 · スクロールかピンチでズーム · ツールを選んで描く`, zh-TW `拖曳平移 · 滾輪或雙指縮放 · 選擇工具開始畫`; trackpad: en `Swipe or drag to pan · Pinch to zoom · Pick a tool to draw`, ja `2本指スワイプかドラッグで移動 · ピンチでズーム · ツールを選んで描く`, zh-TW `雙指滑動或拖曳平移 · 雙指開合縮放 · 選擇工具開始畫`; touch: unchanged from `CanvasHome.vue`'s `HINTS[…].touch`.
- The switch shows only where `(any-pointer: fine)` matches; the touch hint shows where `(pointer: coarse)` matches (today's rule).
- The editor and dock still load with the home canvas only; nothing touches `window` during SSR.

## Review Focus

- A mouse click on the switch, then Space: Space + drag must pan, not flip the switch (focus must leave the switch) → Task 3 check `input-mode`.
- A narrow desktop window (360px, no touch): hint and switch wrap, nothing scrolls sideways, the dock stays fully in the window → Task 3 check `input-mode-narrow`.
- Blocked storage (`getItem`/`setItem` throw): loads `'kmt'`, saving doesn't throw → Task 1 tests.
- Picking a drawing tool hides hint and switch; going back to Hand shows the switch with the same state → Task 3 check `input-mode`.
- A stored junk value (`'mouse'`, `''`) loads as `'kmt'` → Task 1 tests.

---

### Task 1: Remembered choice and the words

**Files:**
- Create: `.vitepress/theme/canvas-home/input-mode.ts`, `.vitepress/theme/canvas-home/input-mode.test.ts`
- Modify: `.vitepress/theme/canvas-home/whiteboard-labels.ts`, `.vitepress/theme/canvas-home/whiteboard-labels.test.ts`

**Interfaces:**
- Produces: `INPUT_MODE_KEY = 'ue-too:home-input-mode'`; `loadInputMode(storage: Storage | null): KmtInputMode`; `saveInputMode(storage: Storage | null, mode: KmtInputMode): void`; `WhiteboardLabels.inputMode: Record<KmtInputMode, string>`; `WhiteboardLabels.hints: { kmt: string; trackpad: string; touch: string }`.

- [ ] **Step 1: Failing tests.** `input-mode.test.ts` (reuse the `memoryStorage()` helper shape from `whiteboard-storage.test.ts`):
  - `loadInputMode(null)` and an empty storage → `'kmt'`
  - after `saveInputMode(s, 'trackpad')`, `s.getItem(INPUT_MODE_KEY) === 'trackpad'` and `loadInputMode(s) === 'trackpad'`
  - stored `'mouse'` or `''` → `'kmt'`
  - a storage whose `getItem` throws → `'kmt'`; whose `setItem` throws → `saveInputMode` doesn't throw; `saveInputMode(null, 'trackpad')` doesn't throw

  `whiteboard-labels.test.ts`: every locale has truthy `inputMode.kmt`, `inputMode.trackpad`, `hints.kmt`, `hints.trackpad`, `hints.touch`; `whiteboardLabels('en-US').hints.trackpad === 'Swipe or drag to pan · Pinch to zoom · Pick a tool to draw'` and `whiteboardLabels('ja').inputMode.trackpad === 'トラックパッド'`.
- [ ] **Step 2:** `bun test ./.vitepress` → the new tests fail.
- [ ] **Step 3:** Implement `input-mode.ts` (try/catch around storage, `'kmt'` unless the stored value is exactly `'kmt'` or `'trackpad'`) and add the Global Constraints' labels and hints to `LABELS` in `whiteboard-labels.ts` (`touch` hints copied from `CanvasHome.vue`).
- [ ] **Step 4:** `bun test ./.vitepress ./scripts` → all pass.
- [ ] **Step 5:** Commit `feat: remember the home page input mode, and its words`.

### Task 2: The canvas follows the mode

**Files:**
- Modify: `.vitepress/theme/canvas-home/canvas-home.ts`, `.vitepress/theme/canvas-home/state.ts`, `.vitepress/theme/canvas-home/CanvasHome.vue`, `scripts/test-home-page.ts`

**Interfaces:**
- Consumes: `loadInputMode`, `saveInputMode`, `INPUT_MODE_KEY` (Task 1).
- Produces: `CanvasHomeOptions.inputMode: KmtInputMode`; `CanvasHomeHandle.setInputMode(mode: KmtInputMode): void`; `CanvasHomeHandle.inputMode(): 'kmt' | 'trackpad' | 'TBD'` (for tests, `board.inputMode`); `state.ts` `export const inputMode = ref<KmtInputMode>('kmt')`.

- [ ] **Step 1: Failing page check** `'input-mode-stored'`: a context with an init script setting `localStorage['ue-too:home-input-mode'] = 'trackpad'` → after the canvas mounts, `window.__canvasHome!.inputMode() === 'trackpad'`; a plain `mouse.wheel(0, 200)` at (700, 500) moves the camera (`x` or `y` changes) and leaves `zoom` within 1e-6. The existing `'scroll-zooms'` keeps covering kmt.
- [ ] **Step 2:** `bunx vitepress build && bun run test:home:page --only input-mode-stored` → fails.
- [ ] **Step 3:** `mountCanvasHome` calls `board.setInputMode(options.inputMode)` right after creating the board; handle gets `setInputMode` / `inputMode`. `CanvasHome.vue`: `inputMode.value = loadInputMode(store)` before mounting, pass it as `inputMode`, and `watch(inputMode, mode => { handle?.setInputMode(mode); saveInputMode(store, mode) })` (keep `store` in a module-level `let`).
- [ ] **Step 4:** Build, then `bun run test:home:page --only input-mode-stored,scroll-zooms,zoom` → pass.
- [ ] **Step 5:** Commit `feat: the home page canvas follows the remembered input mode`.

### Task 3: The switch beside the hint

**Files:**
- Modify: `.vitepress/theme/canvas-home/WhiteboardDock.vue`, `.vitepress/theme/canvas-home/CanvasHome.vue`, `scripts/test-home-page.ts`, `README.md`

**Interfaces:**
- Consumes: `inputMode` ref (Task 2), `WhiteboardLabels.inputMode` / `.hints` (Task 1).
- Produces: the hint row `data-testid="wb-hint-row"` wrapping `wb-hint` and the switch `data-testid="wb-input-mode"`; `WhiteboardDock` loses its `hint` prop (and `CanvasHome.vue` its `HINTS` / `hint()`).

- [ ] **Step 1: Failing page checks.**
  - `'input-mode'` (desktop): switch visible, `aria-checked="false"`, hint text is the en kmt hint; click it → `aria-checked="true"`, `__canvasHome.inputMode() === 'trackpad'`, hint is the en trackpad hint, `document.activeElement` isn't the switch; reload → still `aria-checked="true"`; pick Pen → hint row hidden; pick Hand → switch visible and still checked; click again → `'kmt'`.
  - `'input-mode-narrow'` (viewport 360×800, no touch): switch and hint visible, `scrollWidth - clientWidth === 0`, the dock's and the switch's boxes within `0…360`.
  - `'input-mode-phone'` (`PHONE`): the switch isn't visible and the hint is `Drag to pan · Pinch to zoom · Pick a tool to draw`.
  - `'input-mode-locales'`: on `ja/`, the switch's accessible name is `トラックパッド`.
- [ ] **Step 2:** Build, run those four checks → fail.
- [ ] **Step 3:** In `WhiteboardDock.vue`, replace the hint `<div>` with a `.wb-hint-row` (flex, wrap, centred, `gap: 8px`, `max-width: 100%`, `v-show="!showPanel"`) holding the hint and, `v-if="finePointer"`, the switch: `Keyboard + Mouse` label, a 30×18 track with a 14px knob that slides 12px when checked (examples' look, translated to the dock's `--vp-*` colours, inside a pill styled like `.wb-hint`), `Trackpad` label; labels `aria-hidden`. Click flips `inputMode.value`; the stack's existing `onStackClick` blurs it after a mouse click. `finePointer` and `coarse` are refs from `matchMedia('(any-pointer: fine)')` / `('(pointer: coarse)')`, updated on `change`. Hint = `coarse ? hints.touch : hints[inputMode]`. Knob transition off under `prefers-reduced-motion: reduce`.
- [ ] **Step 4:** Build, run the full `bun run test:home:page` and `bun test ./.vitepress ./scripts` → all pass. Screenshot the bottom of the page (desktop light + dark, 360px) and look at it.
- [ ] **Step 5:** README "Home page": a bullet for the switch (where it is, what it does, the storage key, hidden on touch-only devices, words in `whiteboard-labels.ts`); fix the dock bullet's "and the hint" wording if needed.
- [ ] **Step 6:** Commit `feat: a keyboard + mouse / trackpad switch on the home page`.
