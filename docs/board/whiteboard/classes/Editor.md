[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / Editor

# Class: Editor

Defined in: [packages/board/src/whiteboard/editor/editor.ts:219](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L219)

A whiteboard editor on a `@ue-too/board` board: tools, selection, undo,
and drawing the document each frame.

## Remarks

Each tool is a `@ue-too/being` state machine, hosted by an editor machine
with one state per tool. The editor works beside the board's own gestures:
scroll and Ctrl + scroll zoom, Space + drag and middle-drag pan, two
fingers pinch and pan; while the board is in one of them, tools stand
aside. The app keeps its frame loop and calls [Editor.draw](#draw) after
drawing its own background.

## Example

```ts
const board = new Board(canvas);
const editor = new Editor({ board, canvas });
editor.setTool('pen');
function frame(timestamp: number) {
    board.step(timestamp);
    if (board.context) editor.draw(board.context);
    requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
```

## Constructors

### Constructor

> **new Editor**(`options`): `Editor`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:254](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L254)

#### Parameters

##### options

[`EditorOptions`](../interfaces/EditorOptions.md)

#### Returns

`Editor`

## Properties

### document

> `readonly` **document**: [`WhiteboardDocument`](WhiteboardDocument.md)

Defined in: [packages/board/src/whiteboard/editor/editor.ts:220](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L220)

***

### history

> `readonly` **history**: [`History`](History.md)

Defined in: [packages/board/src/whiteboard/editor/editor.ts:221](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L221)

***

### input

> `readonly` **input**: [`PointerInput`](PointerInput.md)

Defined in: [packages/board/src/whiteboard/editor/editor.ts:222](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L222)

## Accessors

### erasing

#### Get Signature

> **get** **erasing**(): `ReadonlySet`\<`string`\>

Defined in: [packages/board/src/whiteboard/editor/editor.ts:335](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L335)

##### Deprecated

The eraser cuts pen strokes live and marks nothing; always
empty.

##### Returns

`ReadonlySet`\<`string`\>

***

### tool

#### Get Signature

> **get** **tool**(): `"rect"` \| `"ellipse"` \| `"arrow"` \| `"line"` \| `"pen"` \| `"text"` \| `"note"` \| `"hand"` \| `"select"` \| `"eraser"`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:327](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L327)

The tool in use

##### Returns

`"rect"` \| `"ellipse"` \| `"arrow"` \| `"line"` \| `"pen"` \| `"text"` \| `"note"` \| `"hand"` \| `"select"` \| `"eraser"`

## Methods

### clear()

> **clear**(): `void`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:483](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L483)

Removes every shape, as one undo step

#### Returns

`void`

***

### deleteSelection()

> **deleteSelection**(): `void`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:527](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L527)

Deletes the selected shapes, as one undo step

#### Returns

`void`

***

### destroy()

> **destroy**(): `void`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:539](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L539)

Removes the editor's listeners; the document is left as it is

#### Returns

`void`

***

### draw()

> **draw**(`ctx`): `void`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:382](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L382)

Draws the document and the selection overlay. Call it each frame with
the board's context, after the board's `step` and your own background.

#### Parameters

##### ctx

`CanvasRenderingContext2D`

#### Returns

`void`

***

### getState()

> **getState**(): [`EditorState`](../interfaces/EditorState.md)

Defined in: [packages/board/src/whiteboard/editor/editor.ts:363](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L363)

#### Returns

[`EditorState`](../interfaces/EditorState.md)

***

### getTheme()

> **getTheme**(): [`WhiteboardTheme`](../interfaces/WhiteboardTheme.md)

Defined in: [packages/board/src/whiteboard/editor/editor.ts:359](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L359)

#### Returns

[`WhiteboardTheme`](../interfaces/WhiteboardTheme.md)

***

### handleKey()

> **handleKey**(`event`): `boolean`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:496](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L496)

Runs the shortcut a key press stands for (see `shortcutFor`). The
editor calls it for key presses on the canvas's window; call it
yourself for other key sources.

#### Parameters

##### event

[`KeyLike`](../interfaces/KeyLike.md) & `object`

#### Returns

`boolean`

Whether the key was handled (its default is then prevented)

***

### redo()

> **redo**(): `void`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:433](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L433)

Puts back the last change you undid

#### Returns

`void`

***

### selectAll()

> **selectAll**(): `void`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:533](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L533)

Selects every shape, switching to the select tool

#### Returns

`void`

***

### setEraserWidth()

> **setEraserWidth**(`width`): `void`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:470](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L470)

Sets the eraser's diameter in screen pixels (at least 1; non-finite
widths are ignored)

#### Parameters

##### width

`number`

#### Returns

`void`

***

### setPenSmoothing()

> **setPenSmoothing**(`mode`): `void`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:477](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L477)

Applies to the next stroke. Existing geometry stays unchanged.

#### Parameters

##### mode

[`PenSmoothing`](../type-aliases/PenSmoothing.md) | `undefined`

#### Returns

`void`

***

### setStyle()

> **setStyle**(`style`): `void`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:450](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L450)

Sets the style the next shape gets, and restyles the selected shapes
(as one undo step).

#### Parameters

##### style

`Partial`\<[`ShapeStyle`](../interfaces/ShapeStyle.md)\>

#### Returns

`void`

#### Remarks

A `width` sets the stroke width in world units: new pen strokes take it,
other new shapes keep drawing at their size's width. Pass
`width: undefined` to go back to the size's width. A width that isn't a
positive, finite number is ignored. Picking a `size` without a `width`
takes a selected shape's own width away, so it draws at that size; the
pen keeps its width for the next stroke.

***

### setTheme()

> **setTheme**(`theme`): `void`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:353](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L353)

Replaces parts of the theme (after a light/dark switch, say)

#### Parameters

##### theme

`Partial`\<[`WhiteboardTheme`](../interfaces/WhiteboardTheme.md)\>

#### Returns

`void`

***

### setTool()

> **setTool**(`tool`): `void`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:340](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L340)

Switches tools, abandoning any gesture under way

#### Parameters

##### tool

`"rect"` | `"ellipse"` | `"arrow"` | `"line"` | `"pen"` | `"text"` | `"note"` | `"hand"` | `"select"` | `"eraser"`

#### Returns

`void`

***

### subscribe()

> **subscribe**(`listener`): () => `void`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:373](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L373)

Listens for changes to [EditorState](../interfaces/EditorState.md); called only when something
in it changed.

#### Parameters

##### listener

(`state`) => `void`

#### Returns

A function that stops the listener

> (): `void`

##### Returns

`void`

***

### toWorld()

> **toWorld**(`client`): `Point`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:348](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L348)

Converts a window point (CSS pixels) to world coordinates

#### Parameters

##### client

`Point`

#### Returns

`Point`

***

### undo()

> **undo**(): `void`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:419](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L419)

Takes back your last change. During a gesture that has changed the
document (a stroke being drawn, shapes being erased or moved), it takes
back just that gesture.

#### Returns

`void`
