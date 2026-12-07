# Home page input mode switch: design

## Intent

Since `@ue-too/board` 0.21 (ue-too #473), boards start in keyboard + mouse
mode: a plain scroll zooms. On the home page that means a two-finger swipe on
a trackpad zooms instead of panning, and there's no way to change it. The
examples site (examples.ue-too.dev) already has a Keyboard + Mouse ⇄ Trackpad
switch; the home page canvas gets the same one.

## Goals

- A switch beside the hint above the dock: `Keyboard + Mouse ○● Trackpad`,
  looking and behaving like the examples site's (a `role="switch"` button
  named "Trackpad", on for trackpad, off for keyboard + mouse).
- Flipping it puts the board in that mode at once (`board.setInputMode`).
- The hint follows the mode:
  - keyboard + mouse: "Drag to pan · Scroll or pinch to zoom · Pick a tool to
    draw" (today's text)
  - trackpad: "Swipe or drag to pan · Pinch to zoom · Pick a tool to draw"
  - with the same pair in Japanese and Traditional Chinese.
- The choice is remembered in the visitor's browser (`localStorage`,
  `ue-too:home-input-mode`), shared by every locale and version like the
  drawing. Keyboard + mouse until they pick. If storage is blocked, the choice
  lasts for the page.
- Labels in English, Japanese and Traditional Chinese.
- Hidden on touch-only devices (no fine pointer), where it does nothing. Those
  keep today's touch hint.

## Non-goals

- The Live examples page and every other page.
- Auto-detecting the device.
- Sharing the choice with the examples site (another domain, so it can't
  read the choice).

## Anti-goals

- The switch taking Space away from Space + drag: after a mouse click it
  gives focus back to the page, as the dock's buttons already do.
- The dock or the Back to start pill being pushed off or overlapped: the pill
  already sits above whatever the bottom column covers, and narrow windows
  wrap the switch onto its own line rather than squeezing the hint.

## Approaches

- **A. Beside the hint (picked).** Sits next to the text it changes. It hides
  with the hint while the style panel takes its place (a drawing tool or a
  selection is active).
- **B. In the top nav bar, like the examples site.** Consistent with the
  examples, but the docs nav is crowded and folds into a menu on narrow
  windows.
- **C. An icon button at the end of the dock.** Smallest, but an icon alone
  doesn't say what it does.

## How

- `input-mode.ts`: reads and writes the remembered choice, given a storage
  (unit tested like `whiteboard-storage.ts`).
- `CanvasHomeHandle.setInputMode(mode)` calls `board.setInputMode`; the canvas
  mounts in the remembered mode.
- The mode is shared state (`state.ts`): `CanvasHome.vue` picks the hint from
  it, `WhiteboardDock.vue` renders the switch beside the hint and sets it.
- The README's Home page section describes the switch, and
  `test-home-page.ts` gets checks: the switch flips and the choice survives a
  reload, a plain scroll pans in trackpad mode and zooms in keyboard + mouse
  mode, the hint follows, and the switch is hidden on a touch phone.

## Left to the builder

- The exact spacing and wrapping of the hint row.
