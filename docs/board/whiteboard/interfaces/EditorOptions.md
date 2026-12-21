[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / EditorOptions

# Interface: EditorOptions

Defined in: [packages/board/src/whiteboard/editor/editor.ts:78](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L78)

How to set up an [Editor](../classes/Editor.md).

## Properties

### background?

> `optional` **background**: [`EditorBackground`](EditorBackground.md)

Defined in: [packages/board/src/whiteboard/editor/editor.ts:93](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L93)

***

### board

> **board**: [`Board`](../../index/classes/Board.md)

Defined in: [packages/board/src/whiteboard/editor/editor.ts:80](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L80)

The board whose camera the editor draws through

***

### canvas?

> `optional` **canvas**: `HTMLCanvasElement`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:85](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L85)

The board's canvas. Pointer and key listeners attach to it and its
window; leave it out to feed [Editor.input](../classes/Editor.md#input) yourself.

***

### createPath()?

> `optional` **createPath**: () => `Path2D`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:97](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L97)

Makes an empty path; `new Path2D()` by default (for hosts without Path2D)

#### Returns

`Path2D`

***

### document?

> `optional` **document**: [`WhiteboardDocument`](../classes/WhiteboardDocument.md)

Defined in: [packages/board/src/whiteboard/editor/editor.ts:87](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L87)

The document to edit; a new empty one by default

***

### eraserWidth?

> `optional` **eraserWidth**: `number`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:99](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L99)

The eraser's diameter in screen pixels; [DEFAULT\_ERASER\_WIDTH](../variables/DEFAULT_ERASER_WIDTH.md) by default

***

### initialTool?

> `optional` **initialTool**: `"rect"` \| `"ellipse"` \| `"arrow"` \| `"line"` \| `"pen"` \| `"text"` \| `"note"` \| `"hand"` \| `"select"` \| `"eraser"`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:95](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L95)

The tool picked at the start; `'hand'` by default

***

### overlayParent?

> `optional` **overlayParent**: `HTMLElement`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:91](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L91)

Holds the text-editing overlay; the canvas's parent by default

***

### penSmoothing?

> `optional` **penSmoothing**: [`PenSmoothing`](../type-aliases/PenSmoothing.md)

Defined in: [packages/board/src/whiteboard/editor/editor.ts:101](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L101)

Round joins with this filter. Omit to preserve sharp corners.

***

### textInput?

> `optional` **textInput**: [`TextInput`](TextInput.md)

Defined in: [packages/board/src/whiteboard/editor/editor.ts:89](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L89)

Where typing happens while text is edited (see `DomTextInput`)

***

### theme?

> `optional` **theme**: `Partial`\<[`WhiteboardTheme`](WhiteboardTheme.md)\>

Defined in: [packages/board/src/whiteboard/editor/editor.ts:92](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/editor/editor.ts#L92)
