[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / Editor

# Class: Editor

Defined in: [packages/board/src/whiteboard/editor/editor.ts:178](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L178)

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

Defined in: [packages/board/src/whiteboard/editor/editor.ts:212](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L212)

#### Parameters

##### options

[`EditorOptions`](../interfaces/EditorOptions.md)

#### Returns

`Editor`

## Properties

### document

> `readonly` **document**: [`WhiteboardDocument`](WhiteboardDocument.md)

Defined in: [packages/board/src/whiteboard/editor/editor.ts:179](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L179)

***

### history

> `readonly` **history**: [`History`](History.md)

Defined in: [packages/board/src/whiteboard/editor/editor.ts:180](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L180)

***

### input

> `readonly` **input**: [`PointerInput`](PointerInput.md)

Defined in: [packages/board/src/whiteboard/editor/editor.ts:181](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L181)

## Accessors

### erasing

#### Get Signature

> **get** **erasing**(): `ReadonlySet`\<`string`\>

Defined in: [packages/board/src/whiteboard/editor/editor.ts:292](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L292)

##### Deprecated

The eraser cuts pen strokes live and marks nothing; always
empty.

##### Returns

`ReadonlySet`\<`string`\>

***

### tool

#### Get Signature

> **get** **tool**(): `"rect"` \| `"ellipse"` \| `"arrow"` \| `"line"` \| `"pen"` \| `"text"` \| `"note"` \| `"hand"` \| `"select"` \| `"eraser"`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:284](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L284)

The tool in use

##### Returns

`"rect"` \| `"ellipse"` \| `"arrow"` \| `"line"` \| `"pen"` \| `"text"` \| `"note"` \| `"hand"` \| `"select"` \| `"eraser"`

## Methods

### clear()

> **clear**(): `void`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:424](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L424)

Removes every shape, as one undo step

#### Returns

`void`

***

### deleteSelection()

> **deleteSelection**(): `void`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:468](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L468)

Deletes the selected shapes, as one undo step

#### Returns

`void`

***

### destroy()

> **destroy**(): `void`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:480](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L480)

Removes the editor's listeners; the document is left as it is

#### Returns

`void`

***

### draw()

> **draw**(`ctx`): `void`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:339](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L339)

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

Defined in: [packages/board/src/whiteboard/editor/editor.ts:320](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L320)

#### Returns

[`EditorState`](../interfaces/EditorState.md)

***

### getTheme()

> **getTheme**(): [`WhiteboardTheme`](../interfaces/WhiteboardTheme.md)

Defined in: [packages/board/src/whiteboard/editor/editor.ts:316](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L316)

#### Returns

[`WhiteboardTheme`](../interfaces/WhiteboardTheme.md)

***

### handleKey()

> **handleKey**(`event`): `boolean`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:437](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L437)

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

Defined in: [packages/board/src/whiteboard/editor/editor.ts:390](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L390)

Puts back the last change you undid

#### Returns

`void`

***

### selectAll()

> **selectAll**(): `void`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:474](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L474)

Selects every shape, switching to the select tool

#### Returns

`void`

***

### setEraserWidth()

> **setEraserWidth**(`width`): `void`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:417](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L417)

Sets the eraser's diameter in screen pixels (at least 1; non-finite
widths are ignored)

#### Parameters

##### width

`number`

#### Returns

`void`

***

### setStyle()

> **setStyle**(`style`): `void`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:399](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L399)

Sets the style the next shape gets, and restyles the selected shapes
(as one undo step)

#### Parameters

##### style

`Partial`\<[`ShapeStyle`](../interfaces/ShapeStyle.md)\>

#### Returns

`void`

***

### setTheme()

> **setTheme**(`theme`): `void`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:310](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L310)

Replaces parts of the theme (after a light/dark switch, say)

#### Parameters

##### theme

`Partial`\<[`WhiteboardTheme`](../interfaces/WhiteboardTheme.md)\>

#### Returns

`void`

***

### setTool()

> **setTool**(`tool`): `void`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:297](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L297)

Switches tools, abandoning any gesture under way

#### Parameters

##### tool

`"rect"` | `"ellipse"` | `"arrow"` | `"line"` | `"pen"` | `"text"` | `"note"` | `"hand"` | `"select"` | `"eraser"`

#### Returns

`void`

***

### subscribe()

> **subscribe**(`listener`): () => `void`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:330](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L330)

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

Defined in: [packages/board/src/whiteboard/editor/editor.ts:305](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L305)

Converts a window point (CSS pixels) to world coordinates

#### Parameters

##### client

`Point`

#### Returns

`Point`

***

### undo()

> **undo**(): `void`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:376](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L376)

Takes back your last change. During a gesture that has changed the
document (a stroke being drawn, shapes being erased or moved), it takes
back just that gesture.

#### Returns

`void`
