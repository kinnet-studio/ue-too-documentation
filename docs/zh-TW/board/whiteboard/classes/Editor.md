[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / Editor

# 類別: Editor

定義於: [packages/board/src/whiteboard/editor/editor.ts:219](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L219)

A whiteboard editor on a `@ue-too/board` board: tools, selection, undo,
and drawing the document each frame.

## 備註

Each tool is a `@ue-too/being` state machine, hosted by an editor machine
with one state per tool. The editor works beside the board's own gestures:
scroll and Ctrl + scroll zoom, Space + drag and middle-drag pan, two
fingers pinch and pan; while the board is in one of them, tools stand
aside. The app keeps its frame loop and calls [Editor.draw](#draw) after
drawing its own background.

## 範例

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

## 建構函式

### 建構函式

> **new Editor**(`options`): `Editor`

定義於: [packages/board/src/whiteboard/editor/editor.ts:254](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L254)

#### 參數

##### options

[`EditorOptions`](../interfaces/EditorOptions.md)

#### 回傳

`Editor`

## 屬性

### document

> `readonly` **document**: [`WhiteboardDocument`](WhiteboardDocument.md)

定義於: [packages/board/src/whiteboard/editor/editor.ts:220](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L220)

***

### history

> `readonly` **history**: [`History`](History.md)

定義於: [packages/board/src/whiteboard/editor/editor.ts:221](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L221)

***

### input

> `readonly` **input**: [`PointerInput`](PointerInput.md)

定義於: [packages/board/src/whiteboard/editor/editor.ts:222](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L222)

## 存取器

### erasing

#### Getter 簽章

> **get** **erasing**(): `ReadonlySet`\<`string`\>

定義於: [packages/board/src/whiteboard/editor/editor.ts:335](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L335)

##### 已棄用

The eraser cuts pen strokes live and marks nothing; always
empty.

##### 回傳

`ReadonlySet`\<`string`\>

***

### tool

#### Getter 簽章

> **get** **tool**(): `"rect"` \| `"ellipse"` \| `"arrow"` \| `"line"` \| `"pen"` \| `"text"` \| `"note"` \| `"hand"` \| `"select"` \| `"eraser"`

定義於: [packages/board/src/whiteboard/editor/editor.ts:327](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L327)

The tool in use

##### 回傳

`"rect"` \| `"ellipse"` \| `"arrow"` \| `"line"` \| `"pen"` \| `"text"` \| `"note"` \| `"hand"` \| `"select"` \| `"eraser"`

## 方法

### clear()

> **clear**(): `void`

定義於: [packages/board/src/whiteboard/editor/editor.ts:483](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L483)

Removes every shape, as one undo step

#### 回傳

`void`

***

### deleteSelection()

> **deleteSelection**(): `void`

定義於: [packages/board/src/whiteboard/editor/editor.ts:527](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L527)

Deletes the selected shapes, as one undo step

#### 回傳

`void`

***

### destroy()

> **destroy**(): `void`

定義於: [packages/board/src/whiteboard/editor/editor.ts:539](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L539)

Removes the editor's listeners; the document is left as it is

#### 回傳

`void`

***

### draw()

> **draw**(`ctx`): `void`

定義於: [packages/board/src/whiteboard/editor/editor.ts:382](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L382)

Draws the document and the selection overlay. Call it each frame with
the board's context, after the board's `step` and your own background.

#### 參數

##### ctx

`CanvasRenderingContext2D`

#### 回傳

`void`

***

### getState()

> **getState**(): [`EditorState`](../interfaces/EditorState.md)

定義於: [packages/board/src/whiteboard/editor/editor.ts:363](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L363)

#### 回傳

[`EditorState`](../interfaces/EditorState.md)

***

### getTheme()

> **getTheme**(): [`WhiteboardTheme`](../interfaces/WhiteboardTheme.md)

定義於: [packages/board/src/whiteboard/editor/editor.ts:359](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L359)

#### 回傳

[`WhiteboardTheme`](../interfaces/WhiteboardTheme.md)

***

### handleKey()

> **handleKey**(`event`): `boolean`

定義於: [packages/board/src/whiteboard/editor/editor.ts:496](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L496)

Runs the shortcut a key press stands for (see `shortcutFor`). The
editor calls it for key presses on the canvas's window; call it
yourself for other key sources.

#### 參數

##### event

[`KeyLike`](../interfaces/KeyLike.md) & `object`

#### 回傳

`boolean`

Whether the key was handled (its default is then prevented)

***

### redo()

> **redo**(): `void`

定義於: [packages/board/src/whiteboard/editor/editor.ts:433](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L433)

Puts back the last change you undid

#### 回傳

`void`

***

### selectAll()

> **selectAll**(): `void`

定義於: [packages/board/src/whiteboard/editor/editor.ts:533](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L533)

Selects every shape, switching to the select tool

#### 回傳

`void`

***

### setEraserWidth()

> **setEraserWidth**(`width`): `void`

定義於: [packages/board/src/whiteboard/editor/editor.ts:470](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L470)

Sets the eraser's diameter in screen pixels (at least 1; non-finite
widths are ignored)

#### 參數

##### width

`number`

#### 回傳

`void`

***

### setPenSmoothing()

> **setPenSmoothing**(`mode`): `void`

定義於: [packages/board/src/whiteboard/editor/editor.ts:477](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L477)

Applies to the next stroke. Existing geometry stays unchanged.

#### 參數

##### mode

[`PenSmoothing`](../type-aliases/PenSmoothing.md) | `undefined`

#### 回傳

`void`

***

### setStyle()

> **setStyle**(`style`): `void`

定義於: [packages/board/src/whiteboard/editor/editor.ts:450](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L450)

Sets the style the next shape gets, and restyles the selected shapes
(as one undo step).

#### 參數

##### style

`Partial`\<[`ShapeStyle`](../interfaces/ShapeStyle.md)\>

#### 回傳

`void`

#### 備註

A `width` sets the stroke width in world units: new pen strokes take it,
other new shapes keep drawing at their size's width. Pass
`width: undefined` to go back to the size's width. A width that isn't a
positive, finite number is ignored. Picking a `size` without a `width`
takes a selected shape's own width away, so it draws at that size; the
pen keeps its width for the next stroke.

***

### setTheme()

> **setTheme**(`theme`): `void`

定義於: [packages/board/src/whiteboard/editor/editor.ts:353](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L353)

Replaces parts of the theme (after a light/dark switch, say)

#### 參數

##### theme

`Partial`\<[`WhiteboardTheme`](../interfaces/WhiteboardTheme.md)\>

#### 回傳

`void`

***

### setTool()

> **setTool**(`tool`): `void`

定義於: [packages/board/src/whiteboard/editor/editor.ts:340](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L340)

Switches tools, abandoning any gesture under way

#### 參數

##### tool

`"rect"` | `"ellipse"` | `"arrow"` | `"line"` | `"pen"` | `"text"` | `"note"` | `"hand"` | `"select"` | `"eraser"`

#### 回傳

`void`

***

### subscribe()

> **subscribe**(`listener`): () => `void`

定義於: [packages/board/src/whiteboard/editor/editor.ts:373](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L373)

Listens for changes to [EditorState](../interfaces/EditorState.md); called only when something
in it changed.

#### 參數

##### listener

(`state`) => `void`

#### 回傳

A function that stops the listener

> (): `void`

##### 回傳

`void`

***

### toWorld()

> **toWorld**(`client`): `Point`

定義於: [packages/board/src/whiteboard/editor/editor.ts:348](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L348)

Converts a window point (CSS pixels) to world coordinates

#### 參數

##### client

`Point`

#### 回傳

`Point`

***

### undo()

> **undo**(): `void`

定義於: [packages/board/src/whiteboard/editor/editor.ts:419](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L419)

Takes back your last change. During a gesture that has changed the
document (a stroke being drawn, shapes being erased or moved), it takes
back just that gesture.

#### 回傳

`void`
