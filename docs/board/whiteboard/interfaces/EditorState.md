[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / EditorState

# Interface: EditorState

Defined in: [packages/board/src/whiteboard/editor/editor.ts:109](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L109)

What a toolbar needs to show.

## Properties

### canRedo

> **canRedo**: `boolean`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:124](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L124)

***

### canUndo

> **canUndo**: `boolean`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:123](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L123)

***

### editingText

> **editingText**: `boolean`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:126](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L126)

***

### empty

> **empty**: `boolean`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:125](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L125)

***

### eraserWidth

> **eraserWidth**: `number`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:128](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L128)

The eraser's diameter in screen pixels

***

### penSmoothing?

> `optional` **penSmoothing**: [`PenSmoothing`](../type-aliases/PenSmoothing.md)

Defined in: [packages/board/src/whiteboard/editor/editor.ts:129](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L129)

***

### selection

> **selection**: readonly `string`[]

Defined in: [packages/board/src/whiteboard/editor/editor.ts:111](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L111)

***

### selectionStyle

> **selectionStyle**: `Partial`\<[`ShapeStyle`](ShapeStyle.md)\> \| `null`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:122](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L122)

The style values every selected shape shares, or null with nothing
selected. Its `width` is the stroke width they share, counting the
size's width for a shape that sets none (see `strokeWidth`).

***

### style

> **style**: [`ShapeStyle`](ShapeStyle.md)

Defined in: [packages/board/src/whiteboard/editor/editor.ts:116](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L116)

The style the next shape gets. Its `width`, when set, goes to new pen
strokes only; other new shapes draw at their size's width.

***

### tool

> **tool**: `"rect"` \| `"ellipse"` \| `"arrow"` \| `"line"` \| `"pen"` \| `"text"` \| `"note"` \| `"hand"` \| `"select"` \| `"eraser"`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:110](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L110)
