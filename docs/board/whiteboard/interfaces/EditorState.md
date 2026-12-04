[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / EditorState

# Interface: EditorState

Defined in: [packages/board/src/whiteboard/editor/editor.ts:105](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L105)

What a toolbar needs to show.

## Properties

### canRedo

> **canRedo**: `boolean`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:113](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L113)

***

### canUndo

> **canUndo**: `boolean`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:112](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L112)

***

### editingText

> **editingText**: `boolean`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:115](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L115)

***

### empty

> **empty**: `boolean`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:114](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L114)

***

### eraserWidth

> **eraserWidth**: `number`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:117](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L117)

The eraser's diameter in screen pixels

***

### selection

> **selection**: readonly `string`[]

Defined in: [packages/board/src/whiteboard/editor/editor.ts:107](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L107)

***

### selectionStyle

> **selectionStyle**: `Partial`\<[`ShapeStyle`](ShapeStyle.md)\> \| `null`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:111](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L111)

The style values every selected shape shares, or null with nothing selected

***

### style

> **style**: [`ShapeStyle`](ShapeStyle.md)

Defined in: [packages/board/src/whiteboard/editor/editor.ts:109](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L109)

The style the next shape gets

***

### tool

> **tool**: `"rect"` \| `"ellipse"` \| `"arrow"` \| `"line"` \| `"pen"` \| `"text"` \| `"note"` \| `"hand"` \| `"select"` \| `"eraser"`

Defined in: [packages/board/src/whiteboard/editor/editor.ts:106](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/editor.ts#L106)
